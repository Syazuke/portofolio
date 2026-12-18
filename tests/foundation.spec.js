const { test, expect } = require("@playwright/test");

test("document metadata is honest and complete", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Fariz Alwasi, Web Developer");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    /calm, reliable websites/i,
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveCount(0);
});

test("paper canvas and Instrument Sans are applied", async ({ page }) => {
  await page.goto("/");
  const styles = await page.evaluate(() => {
    const body = getComputedStyle(document.body);
    return { bg: body.backgroundColor, font: body.fontFamily };
  });
  expect(styles.bg).toBe("rgb(243, 244, 239)");
  expect(styles.font).toContain("Instrument Sans");
});

test("site icon is served in every browser", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.locator('link[rel="icon"]')).not.toHaveCount(0);
  const favicon = await request.get("/favicon.ico");
  expect(favicon.status()).toBe(200);
  expect(favicon.headers()["content-type"]).toContain("icon");
  const svgIcon = await request.get("/icon.svg");
  expect(svgIcon.status()).toBe(200);
  expect(svgIcon.headers()["content-type"]).toContain("image/svg+xml");
});
