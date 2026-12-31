import { defineConfig, devices } from "@playwright/test";

// Every test starts as someone who already joined the Tea List, so the 10% popup
// never covers the page. e2e/tea-popup.spec.ts starts fresh instead.
const alreadyJoined = {
  cookies: [],
  origins: ["http://localhost:3000", "http://localhost:3100"].map((origin) => ({
    origin,
    localStorage: [{ name: "tea-popup", value: "joined" }],
  })),
};

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: "list",
  use: {
    baseURL: "http://localhost:3000",
    trace: "on-first-retry",
    storageState: alreadyJoined,
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: "npm run dev",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
