import { test, expect } from "@playwright/test";
import { HOME } from "../content/home";
import { SITE } from "../content/site";

// Under reduced motion every section is at its final (visible) state, so this
// verifies the page's content and booking path independent of animation.
test("the hero leads to the booking section and teams to a 15-min call", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  const hero = page.locator("#top");
  await expect(hero.getByRole("link", { name: HOME.hero.cta.label, exact: true })).toHaveAttribute(
    "href",
    "#book",
  );
  await expect(hero.getByRole("link", { name: /Book a 15-min call/ })).toHaveAttribute(
    "href",
    SITE.cal.introCall,
  );

  // Conversion: contact form + the always-present text option.
  await expect(page.getByRole("button", { name: /send message/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /text ethan/i }).first()).toBeVisible();
});

test("every Pick a time in the booking section books on Cal.com", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  const picks = page
    .locator("#book")
    .getByRole("link", { name: /^Pick a time/ });
  // The three tastings; virtual sessions are hidden for now.
  await expect(picks).toHaveCount(3);
  for (const link of await picks.all()) {
    await expect(link).toHaveAttribute("href", /^https:\/\/cal\.com\/redflyingdragon\//);
  }
  await expect(page.locator("#book")).toContainText(`$${SITE.gathering.perGuest}`);
});

test('"Or send me the details" opens the contact form with the event type chosen', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  // The preset is set by React; wait until the page is live.
  await page.waitForLoadState("networkidle");

  await page
    .locator("#book")
    .getByRole("link", { name: HOME.book.executive.writeLink.label })
    .click();
  await expect(page.locator("#contact").getByLabel("Event type")).toHaveValue(
    HOME.book.executive.writeLink.eventType,
  );
});

test("the reviews slider moves with its arrows and the keyboard", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.waitForLoadState("networkidle");

  const section = page.locator("#reviews");
  const track = section.getByRole("list", { name: /Reviews/ });
  await expect(track.getByRole("listitem")).toHaveCount(HOME.testimonials.length);
  const scrollLeft = () => track.evaluate((el) => el.scrollLeft);

  // Desktop shows the arrows beside the heading, phones under the cards.
  const previous = section.getByRole("button", { name: "Previous review" }).locator("visible=true");
  const next = section.getByRole("button", { name: "Next review" }).locator("visible=true");
  await expect(previous).toBeDisabled();
  await next.click();
  await expect.poll(scrollLeft).toBeGreaterThan(0);
  await expect(previous).toBeEnabled();

  await previous.click();
  await expect.poll(scrollLeft).toBe(0);
  await track.focus();
  await page.keyboard.press("ArrowRight");
  await expect.poll(scrollLeft).toBeGreaterThan(0);
});

for (const id of ["book", "teams", "events", "reviews", "testimonials"]) {
  test(`the /#${id} link for emails lands on its section`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    // A page that finished loading late used to send reduced-motion visitors
    // back to the top, so hold the images until the page has scrolled.
    await page.route("**/_next/image**", async (route) => {
      await new Promise((done) => setTimeout(done, 1500));
      await route.continue();
    });
    await page.goto(`/#${id}`);
    await page.waitForLoadState("networkidle");
    const top = () =>
      page.locator(`#${id}`).evaluate((el) => el.getBoundingClientRect().top);
    await expect.poll(top).toBeLessThan(140);
    expect(await top()).toBeGreaterThan(-5);
  });
}

test("/book goes to the booking section", async ({ page }) => {
  await page.goto("/book");
  await expect(page).toHaveURL(/\/#book$/);
});

test("each gallery photo is on the page once until the viewer opens", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.waitForLoadState("networkidle");

  const photo = HOME.tales.photos[2];
  const copies = page.locator("#tales").getByAltText(photo.alt);
  await expect(copies).toHaveCount(1);
  await page
    .locator("#tales")
    .getByRole("button", { name: `View larger: ${photo.caption}` })
    .click();
  await expect(
    page.locator("#tales dialog").getByAltText(photo.alt),
  ).toBeInViewport();
});
