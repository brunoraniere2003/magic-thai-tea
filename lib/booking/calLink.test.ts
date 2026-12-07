import { describe, it, expect } from "vitest";
import { toCalLink } from "./calLink";

describe("toCalLink", () => {
  it("turns a cal.com URL into the user/event path the popup wants", () => {
    expect(toCalLink("https://cal.com/redflyingdragon/quiet-cup")).toBe(
      "redflyingdragon/quiet-cup",
    );
    expect(toCalLink("https://cal.com/redflyingdragon/intro-call?duration=15")).toBe(
      "redflyingdragon/intro-call?duration=15",
    );
  });

  it("refuses anything that is not cal.com, so the link opens normally", () => {
    expect(toCalLink("https://buy.stripe.com/abc")).toBeUndefined();
    expect(toCalLink("#contact")).toBeUndefined();
    expect(toCalLink("https://cal.com/")).toBeUndefined();
    expect(toCalLink("https://evil.example/cal.com/x/y")).toBeUndefined();
  });
});
