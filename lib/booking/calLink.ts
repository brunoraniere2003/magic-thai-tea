/**
 * Cal.com booking popup (spec 039, ADR 0021): "Pick a time" opens the event in
 * a Cal.com modal on the page. Nothing from Cal.com loads until the first
 * click, so the page's LCP and CLS are untouched.
 */

const EMBED_SRC = "https://app.cal.com/embed/embed.js";

/** "https://cal.com/user/event?x=1" -> "user/event?x=1"; anything else -> undefined. */
export function toCalLink(href: string): string | undefined {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return undefined;
  }
  if (url.hostname !== "cal.com") return undefined;
  const path = url.pathname.replace(/^\/|\/$/g, "");
  if (!path.includes("/")) return undefined;
  return path + url.search;
}

type CalApi = ((...args: unknown[]) => void) & { loaded?: boolean; q?: unknown[]; ns?: object };

declare global {
  interface Window {
    Cal?: CalApi;
  }
}

/** Fired on window after a booking that needs no payment (the free team call). */
export const BOOKED_EVENT = "cal:booked";

/**
 * Celebrate only a booking that is already complete. Paid sessions announce
 * the booking before the guest pays, and Cal.com sends no "paid" signal, so
 * those stay with Cal.com's own confirmation.
 */
export function isCompleteBooking(data: unknown): boolean {
  return (data as { paymentRequired?: unknown } | null)?.paymentRequired === false;
}

const WAIT_TEXT = "Opening Ethan's calendar…";

/** The quiet line under Cal.com's spinner while the booking page loads. */
function showWaiting(show: boolean) {
  document.querySelector(".cal-wait")?.remove();
  if (!show) return;
  const line = document.createElement("p");
  line.className = "cal-wait label";
  line.setAttribute("role", "status");
  line.textContent = WAIT_TEXT;
  document.body.appendChild(line);
  // The top layer, so it sits over Cal.com's overlay whatever its z-index.
  line.popover = "manual";
  try {
    line.showPopover();
  } catch {
    /* Older browsers: the z-index in .cal-wait does the job. */
  }
  // Never left behind, whatever Cal.com does or doesn't report.
  setTimeout(() => line.remove(), 12000);
}

/** The link the guest last tapped: where to send them if Cal.com can't load. */
let openedHref = "";
let failed = false;

/** Sets up Cal.com once: its loader stub, the brass theme and the listeners. */
function ensureCal(): NonNullable<Window["Cal"]> {
  if (window.Cal) return window.Cal;
  // Cal.com's own loader stub: queues calls until embed.js arrives.
  const queue = (api: CalApi, args: unknown) => api.q!.push(args);
  const cal: CalApi = function (...args: unknown[]) {
    if (!cal.loaded) {
      cal.ns = {};
      cal.q = cal.q || [];
      const script = document.createElement("script");
      script.src = EMBED_SRC;
      script.async = true;
      script.onerror = () => {
        failed = true;
        showWaiting(false);
        if (openedHref) window.open(openedHref, "_blank", "noopener");
      };
      document.head.appendChild(script);
      cal.loaded = true;
    }
    queue(cal, args);
  };
  window.Cal = cal;
  cal("init", { origin: "https://cal.com" });
  cal("ui", {
    theme: "dark",
    // The site's brass on Cal.com's buttons, with the dark tea-ink label.
    cssVarsPerTheme: {
      dark: { "cal-brand": "#d9a253", "cal-brand-emphasis": "#d9a253", "cal-brand-text": "#1f150e" },
      light: { "cal-brand": "#d9a253", "cal-brand-emphasis": "#d9a253", "cal-brand-text": "#1f150e" },
    },
    hideEventTypeDetails: false,
  });
  for (const action of ["linkReady", "linkFailed", "bookerViewed", "bookerReopened", "__closeIframe"]) {
    cal("on", { action, callback: () => showWaiting(false) });
  }
  cal("on", {
    action: "bookingSuccessfulV2",
    callback: (event: { detail?: { data?: unknown } }) => {
      if (isCompleteBooking(event.detail?.data)) window.dispatchEvent(new Event(BOOKED_EVENT));
    },
  });
  return cal;
}

let preloaded = false;

/**
 * Warms Cal.com before the first tap (its script and the booking page's
 * files), so the popup opens fast on a phone. Called once, when the tastings
 * come near the screen, never with the page itself.
 */
export function preloadCal(href: string): void {
  const calLink = toCalLink(href);
  if (preloaded || !calLink) return;
  preloaded = true;
  ensureCal()("preload", { calLink });
}

/**
 * Opens the Cal.com popup for `href`. Returns false when it can't (not a
 * Cal.com link), so the caller lets the browser follow the link. If the embed
 * script fails to load, the link opens in a new tab instead.
 */
export function openCalPopup(href: string): boolean {
  const calLink = toCalLink(href);
  if (!calLink || failed) return false;
  openedHref = href;
  showWaiting(true);
  ensureCal()("modal", { calLink, config: { theme: "dark" } });
  return true;
}
