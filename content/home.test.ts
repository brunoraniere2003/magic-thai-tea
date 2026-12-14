import { describe, it, expect } from "vitest";
import { HOME } from "@/content/home";
import { SITE } from "@/content/site";
import { isReady } from "@/components/sections/home/StarterKits";

/**
 * What these tests guard is structure, safety and the house rules, not wording:
 * Ethan edits his own copy (spec 036). Lines marked "verbatim" in content/home.ts
 * are his, from the brief (spec 039), and keep his punctuation (ADR 0014).
 *
 * Copy we wrote ourselves around his: no em dashes, no negatives (brief §2).
 */
const { book, howItWorks } = HOME;
const AUTHORED = JSON.stringify([
  HOME.hero.eyebrow,
  HOME.hero.cta,
  HOME.hero.teamLink,
  HOME.lineage.eyebrow,
  HOME.lineage.title,
  HOME.lineage.caption,
  book.eyebrow,
  book.title,
  book.privateResidences.name,
  book.privateResidences.meta,
  book.privateResidences.tastings.map((tasting) => [tasting.name, tasting.length, tasting.poured]),
  book.privateResidences.note,
  book.privateResidences.reassurance,
  book.privateResidences.tastings.map((tasting) => tasting.pick ?? ""),
  book.executive.name,
  book.executive.meta,
  book.executive.after,
  book.executive.writeLink,
  book.bespoke.name,
  book.bespoke.meta,
  book.bespoke.price,
  book.virtual.name,
  howItWorks.eyebrow,
  howItWorks.title,
  howItWorks.policyTitle,
  HOME.testimonialsHeading,
  HOME.tales,
  HOME.silkAndJade,
  HOME.tasteFirst.title,
  HOME.tasteFirst.links,
  HOME.starterKits,
  HOME.classesCalendar,
  HOME.contact,
  HOME.teaList,
]);

const CAL = /^https:\/\/cal\.com\/redflyingdragon\/[\w-]+/;

describe("HOME content", () => {
  it("sends the hero to the booking section and teams to the 15-min call", () => {
    expect(HOME.hero.cta).toEqual({ label: "Pick a time", href: "#book" });
    expect(SITE.nav.map((item) => item.href)).toContain(HOME.hero.cta.href);
    expect(HOME.hero.teamLink.href).toBe(SITE.cal.introCall);
  });

  it("books every tasting and the virtual session on Cal.com", () => {
    for (const tasting of book.privateResidences.tastings) {
      expect(SITE.cal[tasting.cal]).toMatch(CAL);
    }
    expect(SITE.cal[book.virtual.cta.cal]).toMatch(CAL);
    expect(book.executive.cta.href).toBe(SITE.cal.introCall);
  });

  it("prices the three tastings and the virtual session as the brief sets them", () => {
    expect(book.privateResidences.tastings.map((tasting) => [tasting.name, tasting.price])).toEqual([
      ["Quiet Cup", 130],
      ["Settle In", 220],
      ["The Full Temple", 320],
    ]);
    expect(book.virtual.body).toContain("$210");
  });

  it("sends bespoke events to the contact form with their event type preset", () => {
    expect(book.bespoke.cta.href).toBe("#contact");
    expect(book.bespoke.eventType).toBe("Bespoke Event / Wedding");
  });

  it("explains booking in three steps and keeps the five policy lines", () => {
    expect(howItWorks.steps).toHaveLength(3);
    expect(howItWorks.policy).toHaveLength(5);
  });

  it("keeps our own copy free of em dashes and negatives", () => {
    expect(AUTHORED).not.toContain("—");
    expect(AUTHORED).not.toMatch(/\b(no|not|don't|never|nothing|can't|won't|if you want)\b/i);
  });

  it("carries no magic", () => {
    expect(JSON.stringify(HOME)).not.toMatch(/magic|sleight|magician/i);
  });

  it("links nothing to The Tea Temple or a private checkout", () => {
    // The Temple now redirects here; only the Tea List still posts to it.
    const { newsletter, ...rest } = SITE;
    expect(newsletter.url).toMatch(/^https:\/\/entertheteatemple\.com\//);
    const all = JSON.stringify([HOME, rest]);
    expect(all).not.toContain("entertheteatemple");
    // book.stripe.com links are sent by Ethan after a conversation.
    expect(all).not.toContain("book.stripe.com");
  });

  it("shows a starter kit only once it has a price and a Stripe link", () => {
    expect(HOME.starterKits.kits).toHaveLength(3);
    const kit = HOME.starterKits.kits[0];
    expect(isReady({ ...kit, price: "", stripeUrl: "" })).toBe(false);
    expect(isReady({ ...kit, price: "$1", stripeUrl: "" })).toBe(false);
    expect(isReady({ ...kit, price: "$1", stripeUrl: "https://buy.stripe.com/x" })).toBe(true);
  });

  it("quotes only real reviews beside the ways to book, and marks one pick", () => {
    const names = HOME.testimonials.map((review) => review.name);
    expect(names).toContain(book.privateResidences.review);
    expect(names).toContain(book.executive.review);
    expect(book.privateResidences.tastings.filter((tasting) => tasting.pick)).toHaveLength(1);
    expect(book.executive.writeLink.eventType).toBe("Executive Retreat");
  });

  it("credits every testimonial", () => {
    expect(HOME.testimonials.length).toBeGreaterThan(0);
    for (const review of HOME.testimonials) {
      expect(review.quote.trim()).toBeTruthy();
      expect(review.name).toBeTruthy();
    }
  });

  it("lists four credentials and tells Ethan's story in five paragraphs", () => {
    expect(HOME.lineage.items).toHaveLength(4);
    expect(HOME.about.paragraphs).toHaveLength(5);
    for (const image of [HOME.hero.image, HOME.lineage.image, HOME.about.image]) {
      expect(image.src).toMatch(/^\/images\//);
      expect(image.alt).toBeTruthy();
    }
  });

  it("keeps the heading the deploy health check looks for", () => {
    expect(HOME.teaList.title).toBe("Join the Tea List");
    expect(HOME.teaList.buttonLabel).toBeTruthy();
    expect(HOME.teaList.emailLabel).toBeTruthy();
  });

  it("names the class calendar", () => {
    expect(HOME.classesCalendar.title).toBeTruthy();
    expect(HOME.classesCalendar.joinCta.href).toMatch(/^https:\/\//);
  });
});
