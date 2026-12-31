import { beforeEach, describe, expect, it } from "vitest";
import { POPUP_KEY, rememberClosed, rememberJoined, readPopupMemory, shouldShowPopup } from "./popupMemory";

const DAY = 24 * 60 * 60 * 1000;
const NOW = Date.UTC(2027, 0, 31);

describe("popup memory", () => {
  beforeEach(() => localStorage.clear());

  it("shows on a first visit, and when the stored value is nonsense", () => {
    expect(shouldShowPopup(null, NOW)).toBe(true);
    expect(shouldShowPopup("???", NOW)).toBe(true);
  });

  it("stays quiet for 30 days after a close", () => {
    expect(shouldShowPopup(String(NOW - 29 * DAY), NOW)).toBe(false);
    expect(shouldShowPopup(String(NOW - 30 * DAY), NOW)).toBe(true);
  });

  it("never comes back after a signup, even once the thank-you is closed", () => {
    rememberJoined();
    rememberClosed();
    expect(readPopupMemory()).toBe("joined");
    expect(shouldShowPopup(readPopupMemory(), NOW + 9999 * DAY)).toBe(false);
  });

  it("records a close", () => {
    rememberClosed();
    expect(Number(localStorage.getItem(POPUP_KEY))).toBeGreaterThan(0);
  });
});
