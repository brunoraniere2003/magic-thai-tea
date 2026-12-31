/**
 * What the 10% popup remembers about a visitor, in their own browser only:
 * closed it (ask again in 30 days) or joined (never ask again).
 */
export const POPUP_KEY = "tea-popup";
const QUIET_DAYS = 30;

type Store = Pick<Storage, "getItem" | "setItem">;

function store(): Store | null {
  try {
    return window.localStorage;
  } catch {
    return null; // storage blocked: the popup just can't remember
  }
}

/** `value` is "joined", the time it was closed (ms), or null on a first visit. */
export function shouldShowPopup(value: string | null, now: number): boolean {
  if (value === "joined") return false;
  const closedAt = Number(value);
  if (!closedAt) return true;
  return now - closedAt >= QUIET_DAYS * 24 * 60 * 60 * 1000;
}

export function readPopupMemory(): string | null {
  return store()?.getItem(POPUP_KEY) ?? null;
}

function remember(value: string): void {
  try {
    store()?.setItem(POPUP_KEY, value);
  } catch {
    /* storage full or blocked */
  }
}

export const rememberJoined = () => remember("joined");
/** Closing the thank-you message must not turn "joined" back into "ask later". */
export const rememberClosed = () => {
  if (readPopupMemory() !== "joined") remember(String(Date.now()));
};
