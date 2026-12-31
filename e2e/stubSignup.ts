import type { Page } from "@playwright/test";
import { SITE } from "../content/site";

/** Answers the signup address (MailerLite, or Netlify until then) in the browser. Returns the bodies sent. */
export async function stubSignup(page: Page, { fails = false } = {}): Promise<() => string[]> {
  const sent: string[] = [];
  await page.route(SITE.newsletter.mailerlite || SITE.newsletter.url, (route) => {
    sent.push(route.request().postData() ?? "");
    return fails
      ? route.abort()
      : route.fulfill({
          json: { success: true },
          headers: { "access-control-allow-origin": "*" },
        });
  });
  return () => sent;
}
