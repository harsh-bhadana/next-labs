import { test, expect } from "@playwright/test";

const labRoutes = [
  "/",
  "/the-rendering",
  "/the-rendering/partial-prefetching",
  "/the-rendering/sse-stream",
  "/performance-lab",
  "/performance-lab/virtual-list",
  "/performance-lab/activity-tabs",
  "/routing-lab",
  "/routing-lab/root-params",
  "/interactive-ui-lab",
  "/interactive-ui-lab/offline-resilience",
  "/devx-lab",
  "/devx-lab/mcp-devtools",
  "/devx-lab/og-generator",
  "/devx-lab/error-boundaries",
];

test.describe("Next-Labs smoke tests", () => {
  for (const route of labRoutes) {
    test(`renders ${route} without server errors`, async ({ page }) => {
      const response = await page.goto(route);
      expect(response?.status()).toBeLessThan(400);
      await expect(page.locator("header")).toBeVisible();
    });
  }

  test("proxy.ts redirects /routing-lab/i18n to a locale segment", async ({ page }) => {
    await page.goto("/routing-lab/i18n");
    await expect(page).toHaveURL(/\/routing-lab\/i18n\/(en|es|fr)$/);
  });

  test("catchError widget recovers via retry()", async ({ page }) => {
    await page.goto("/devx-lab/error-boundaries");
    await page.getByRole("button", { name: "Crash Widget Only" }).click();
    await expect(page.getByText(/Caught by catchError/i)).toBeVisible();
    await page.getByRole("button", { name: "Retry with catchError" }).click();
    await expect(page.getByText(/Widget is healthy/i)).toBeVisible();
  });

  test("command palette opens with Ctrl+K", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Control+k");
    await expect(page.getByRole("dialog", { name: "Specimen command palette" })).toBeVisible();
  });
});
