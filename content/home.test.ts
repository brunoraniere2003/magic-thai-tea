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
const { book, bookingPolicy } = HOME;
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
  book.executive.writeLink,
  book.bespoke.name,
  book.bespoke.meta,
  book.bespoke.price,
  book.virtual.name,
  bookingPolicy.title,
  HOME.testimonialsHeading,
  HOME.tales,
  HOME.silkAndJade,
  HOME.tasteFirst.title,
  HOME.tasteFirst.links,
  HOME.starterKits,
  HOME.contact,
  HOME.teaList,
]);

const CAL = /^https:\/\/cal\.com\/redflyingdragon\/[\w-]+/;

describe("HOME content", () => {
  it("sends the hero to the booking section and teams to the 15-min call", () => {
    expect(HOME.hero.cta).toEqual({ label: "Book a session", href: "#book" });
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

  it("sends bespoke events to the 15-min call, with a starting price", () => {
    expect(book.bespoke.cta.href).toBe(SITE.cal.introCall);
    expect(book.bespoke.price).toContain("$1,500");
  });

  it("states the 48-hour policy, and the old 72-hour refund nowhere", () => {
    expect(bookingPolicy.groups.map((group) => group.items.length)).toEqual([
      5, 5, 2,
    ]);
    expect(book.privateResidences.reassurance).toContain("48 hours");
    expect(JSON.stringify(HOME)).not.toContain("72");
    // The only full refund is when Ethan is the one who cancels.
    const refunds = bookingPolicy.groups
      .flatMap((group) => group.items)
      .filter((item) => /full refund/i.test(item));
    expect(refunds).toHaveLength(2);
    for (const item of refunds) expect(item).toMatch(/^If I have to cancel/);
  });

  it("keeps virtual sessions out of the policy while they are hidden", () => {
    expect(book.virtual.enabled).toBe(false);
    expect(JSON.stringify(bookingPolicy)).not.toMatch(/virtual/i);
  });

  it("makes no health or cognitive claims", () => {
    expect(JSON.stringify(HOME)).not.toMatch(
      /cognit|sharper|brain|resilien|stress|\bfocus\b/i,
    );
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

  it("marks one pick and presets the team event type", () => {
    expect(
      book.privateResidences.tastings.filter((tasting) => tasting.pick),
    ).toHaveLength(1);
    expect(book.executive.writeLink.eventType).toBe("Team / corporate");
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
});
