import { test, expect, type Page } from "@playwright/test";
import { HOME } from "../content/home";
import { stubSignup } from "./stubSignup";

// The 10% popup, through ?popup=preview so these run while it is switched off.
const copy = HOME.teaPopup;
const PREVIEW = "/?popup=preview";

test.use({ storageState: { cookies: [], origins: [] } });
test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
});

const popup = (page: Page) => page.getByRole("dialog", { name: /10% off/ });

async function open(page: Page) {
  await page.goto(PREVIEW);
  await expect(popup(page)).toBeVisible();
}

test("follows its on/off switch", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await expect(popup(page)).toBeVisible({ visible: copy.enabled });
});

test("never opens on the privacy page", async ({ page }) => {
  await page.goto("/privacy?popup=preview");
  await page.waitForLoadState("networkidle");
  await expect(page.locator(".tea-popup")).toHaveCount(0);
});

for (const [how, close] of Object.entries({
  "the X": (page: Page) => page.getByRole("button", { name: "Close", exact: true }).click(),
  "No thanks": (page: Page) => page.getByRole("button", { name: copy.declineLabel }).click(),
  Escape: (page: Page) => page.keyboard.press("Escape"),
  "a click outside": (page: Page) => page.mouse.click(5, 5),
})) {
  test(`closes with ${how}, then stays away`, async ({ page }) => {
    await open(page);
    await close(page);
    await expect(popup(page)).toBeHidden();
    await page.reload();
    await page.waitForLoadState("networkidle");
    await expect(popup(page)).toBeHidden();
  });
}

test("keyboard focus stays off the page behind it", async ({ page }) => {
  await open(page);
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press("Tab");
    const behind = await page.evaluate(() => {
      const el = document.activeElement;
      return el !== null && el !== document.body && !el.closest(".tea-popup");
    });
    expect(behind).toBe(false);
  }
});

test("a signup is confirmed, and it never comes back", async ({ page }) => {
  const sent = await stubSignup(page);
  await open(page);
  await popup(page).getByLabel(copy.nameLabel).fill("Jane");
  await popup(page).getByLabel(copy.emailLabel).fill("jane@example.com");
  await popup(page).getByRole("button", { name: copy.buttonLabel }).click();

  await expect(page.getByRole("heading", { name: copy.successMessage })).toBeVisible();
  expect(decodeURIComponent(sent()[0])).toContain("jane@example.com");

  await page.keyboard.press("Escape");
  await page.reload();
  await page.waitForLoadState("networkidle");
  await expect(popup(page)).toBeHidden();
  expect(await page.evaluate(() => localStorage.getItem("tea-popup"))).toBe("joined");
});

test("a bad email or a failed signup says so, and claims nothing", async ({ page }) => {
  await stubSignup(page, { fails: true });
  await open(page);
  const send = popup(page).getByRole("button", { name: copy.buttonLabel });

  await popup(page).getByLabel(copy.emailLabel).fill("nope");
  await send.click();
  await expect(popup(page).getByText("Please enter a valid email.")).toBeVisible();

  await popup(page).getByLabel(copy.emailLabel).fill("jane@example.com");
  await send.click();
  await expect(popup(page).getByText(copy.errorMessage)).toBeVisible();
  await expect(page.getByText(copy.successMessage)).toHaveCount(0);
});

test("on a phone it is a bottom sheet with the page still in view", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page);
  const sheet = async () => (await page.locator(".tea-popup").boundingBox())!;
  // It slides up into place.
  await expect.poll(async () => Math.round((await sheet()).y + (await sheet()).height)).toBe(844);
  const box = await sheet();
  expect(box.width).toBe(390);
  expect(box.y).toBeGreaterThan(844 * 0.25);
});

test("the page behind doesn't scroll, and does again once closed", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" }); // smooth scroll on
  await open(page);
  await page.waitForLoadState("networkidle");
  const wheel = async () => {
    await page.mouse.move(20, 300);
    await page.mouse.wheel(0, 600);
    await page.waitForTimeout(600);
    return page.evaluate(() => window.scrollY);
  };
  expect(await wheel()).toBe(0);
  await page.keyboard.press("Escape");
  await expect(popup(page)).toBeHidden();
  expect(await wheel()).toBeGreaterThan(0);
});
