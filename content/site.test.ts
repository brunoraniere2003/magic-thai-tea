import { describe, it, expect } from "vitest";
import { HOME } from "@/content/home";
import { SITE } from "@/content/site";

describe("SITE content", () => {
  it("exposes the required top-level fields", () => {
    expect(SITE.name).toBeTruthy();
    expect(SITE.tagline).toBeTruthy();
    expect(SITE.contact.email).toMatch(/^\S+@\S+\.\S+$/);
    expect(SITE.contact.sms).toBeTruthy();
    expect(SITE.seo.title).toBeTruthy();
    expect(SITE.seo.description).toBeTruthy();
    expect(SITE.seo.url).toContain("theredflyingdragon.com");
  });

  it("has seven in-page links and a persistent Pick a time (spec 039 R22)", () => {
    expect(SITE.nav.map((item) => item.href)).toEqual([
      "#book",
      "#lineage",
      "#reviews",
      "#tales",
      "#silk-and-jade",
      "#about",
      "#contact",
    ]);
    expect(SITE.headerCta).toEqual({ label: "Pick a time", href: "#book" });
  });

  it("books everything on Cal.com", () => {
    for (const url of Object.values(SITE.cal)) {
      expect(url).toMatch(/^https:\/\/cal\.com\/redflyingdragon\/[\w-]+/);
    }
  });

  it("sends every Pick a time to its own paid event", () => {
    const { introCall, ...paid } = SITE.cal;
    const links = Object.values(paid);
    expect(new Set(links).size).toBe(links.length);
    expect(links).not.toContain(introCall);
  });

  it("keeps the team price the Tea Temple's check compares", () => {
    expect(SITE.gathering).toEqual({ perGuest: 125, minGuests: 6, hours: 2 });
  });

  it("posts the Tea List to the one Netlify form", () => {
    expect(SITE.newsletter.formName).toBe("tea-list");
  });

  it("never promises 10% off before MailerLite can send it", () => {
    expect(SITE.newsletter.mailerlite).toMatch(/^(https:\/\/assets\.mailerlite\.com\/jsonp\/\d+\/forms\/\d+\/subscribe)?$/);
    if (HOME.teaPopup.enabled) expect(SITE.newsletter.mailerlite).not.toBe("");
  });

  it("links every platform over https", () => {
    for (const url of Object.values(SITE.social)) expect(url).toMatch(/^https:\/\//);
  });
});
