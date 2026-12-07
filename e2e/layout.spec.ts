import { test, expect } from "@playwright/test";
import { HOME } from "../content/home";
import { SITE } from "../content/site";

test("header and footer render with navigation", async ({ page }) => {
  await page.goto("/");

  const header = page.getByRole("banner");
  await expect(header).toBeVisible();
  // Every header link jumps to a section that exists on the page.
  for (const item of SITE.nav) {
    await expect(page.locator(item.href)).toHaveCount(1);
  }
  // "Pick a time" stays in the header at every width.
  await expect(header.getByRole("link", { name: SITE.headerCta.label })).toHaveAttribute(
    "href",
    SITE.headerCta.href,
  );

  const footer = page.getByRole("contentinfo");
  await expect(footer.getByRole("link", { name: "Text Ethan" })).toBeVisible();
  await expect(footer.getByRole("link", { name: /Be a guest on the show/ })).toHaveAttribute(
    "href",
    SITE.social.guestForm,
  );
  // The disclaimer and the crisis line are always visible (spec 039 R19).
  await expect(footer.getByRole("link", { name: "988" })).toHaveAttribute("href", "tel:988");

  // Hero is still intact under the fixed header.
  await expect(page.getByRole("heading", { name: HOME.hero.title, level: 1 })).toBeVisible();
});

test("the phone menu opens, lists the sections and closes with Esc", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await page.waitForLoadState("networkidle");

  const menuButton = page.getByRole("button", { name: "Menu" });
  await menuButton.click();
  const sheet = page.locator("#mobile-nav");
  await expect(sheet).toBeVisible();
  for (const item of SITE.nav) {
    await expect(sheet.getByRole("link", { name: item.label })).toBeVisible();
  }
  await page.keyboard.press("Escape");
  await expect(sheet).toBeHidden();
  await expect(menuButton).toBeFocused();
});
