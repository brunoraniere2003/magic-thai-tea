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

/**
 * Opens the Cal.com popup for `href`. Returns false when it can't (not a
 * Cal.com link), so the caller lets the browser follow the link. If the embed
 * script fails to load, the link opens in a new tab instead.
 */
export function openCalPopup(href: string): boolean {
  const calLink = toCalLink(href);
  if (!calLink) return false;

  if (!window.Cal) {
    // Cal.com's own loader stub: queues calls until embed.js arrives.
    const queue = (api: CalApi, args: unknown) => api.q!.push(args);
    const cal: CalApi = function (...args: unknown[]) {
      if (!cal.loaded) {
        cal.ns = {};
        cal.q = cal.q || [];
        const script = document.createElement("script");
        script.src = EMBED_SRC;
        script.async = true;
        script.onerror = () => window.open(href, "_blank", "noopener");
        document.head.appendChild(script);
        cal.loaded = true;
      }
      queue(cal, args);
    };
    window.Cal = cal;
    cal("init", { origin: "https://cal.com" });
    cal("ui", {
      theme: "dark",
      styles: { branding: { brandColor: "#d9a253" } },
      hideEventTypeDetails: false,
    });
  }

  window.Cal("modal", { calLink, config: { theme: "dark" } });
  return true;
}
