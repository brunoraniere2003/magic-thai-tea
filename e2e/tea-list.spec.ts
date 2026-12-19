import { test, expect } from "@playwright/test";
import { HOME } from "../content/home";
import { SITE } from "../content/site";

// The tea list is the second conversion path (spec 033 / R7) → money-flow E2E.
test("tea list accepts a signup and confirms it", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });

  // Stub The Tea Temple's list so the test is hermetic (no real signup), and
  // check what would have been sent.
  let sent = "";
  await page.route(SITE.newsletter.url, (route) => {
    sent = route.request().postData() ?? "";
    return route.fulfill({ status: 200, body: "" });
  });

  await page.goto("/");
  // Typing before React hydrates is lost; wait until the page is live.
  await page.waitForLoadState("networkidle");

  const form = page.locator("#tea-list");
  await form.getByLabel(HOME.teaList.nameLabel).fill("Jane");
  await form.getByLabel(HOME.teaList.emailLabel).fill("jane@example.com");
  await form.getByLabel(HOME.teaList.gatheringsLabel).check();
  await form.getByRole("button", { name: HOME.teaList.buttonLabel }).click();

  await expect(page.getByText(HOME.teaList.successMessage)).toBeVisible();
  expect(new URLSearchParams(sent).get("form-name")).toBe("tea-list");
  expect(new URLSearchParams(sent).get("email")).toBe("jane@example.com");
  expect(new URLSearchParams(sent).get("name")).toBe("Jane");
  expect(new URLSearchParams(sent).get("gatherings")).toBe("yes");
});

test("tea list refuses a malformed email and asks again", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  // Typing before React hydrates is lost; wait until the page is live.
  await page.waitForLoadState("networkidle");

  const form = page.locator("#tea-list");
  await form.getByLabel(HOME.teaList.emailLabel).fill("not-an-email");
  await form.getByRole("button", { name: HOME.teaList.buttonLabel }).click();

  await expect(page.getByText("Please enter a valid email.")).toBeVisible();
});

test("the page carries the sections in the brief's order", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  const ids = await page.$$eval("main > section[id]", (sections) =>
    sections.map((section) => section.id),
  );

  // Spec 039 R1, plus the gallery and Silk & Jade after the reviews. The starter kits ("kits") stay hidden until Ethan fills them in.
  expect(ids).toEqual([
    "top",
    "lineage",
    "book",
    "reviews",
    "tales",
    "silk-and-jade",
    "free",
    "about",
    "contact",
    "tea-list",
  ]);
});

test("prices sit only in the booking section and the footer's booking policy", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  await expect(page.locator("main")).not.toContainText(/magic/i);
  const pricesElsewhere = await page.evaluate(() =>
    [...document.querySelectorAll("header, footer, main > section, dialog")]
      .filter((el) => el.id !== "book")
      .map((el) => {
        const copy = el.cloneNode(true) as Element;
        copy.querySelector("#booking-policy")?.remove();
        return copy.textContent ?? "";
      })
      .filter((text) => /\$\s?\d/.test(text)),
  );
  expect(pricesElsewhere).toEqual([]);
});

test("nothing links to the Tea Temple or its shop", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('a[href*="entertheteatemple"]')).toHaveCount(0);
  await expect(page.getByRole("link", { name: /^shop$/i })).toHaveCount(0);
});

test("the booking policy is readable on a phone", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");

  // The policy sits in the footer, always open.
  const policy = page.locator("#booking-policy").getByText(HOME.bookingPolicy.groups[0].items[0]);
  await policy.scrollIntoViewIfNeeded();
  await expect(policy).toBeVisible();

  // Nothing may push the page sideways.
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(1);
});
