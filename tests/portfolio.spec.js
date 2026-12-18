const { test, expect } = require("@playwright/test");

test("every in-page anchor resolves to one target", async ({ page }) => {
  await page.goto("/");
  const hrefs = await page
    .locator('a[href^="#"]')
    .evaluateAll((links) => [...new Set(links.map((a) => a.getAttribute("href")))]);
  expect(hrefs.length).toBeGreaterThan(5);
  for (const href of hrefs) {
    await expect(page.locator(href)).toHaveCount(1);
  }
});

for (const width of [1440, 1024, 390, 320]) {
  test(`no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test("landmarks, heading, alt text, and skip link", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.getByRole("main")).toHaveAttribute("id", "main");
  const withoutAlt = await page
    .locator("img")
    .evaluateAll((imgs) => imgs.filter((img) => !img.hasAttribute("alt")).length);
  expect(withoutAlt).toBe(0);

  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeVisible();
  await expect(skip).toHaveAttribute("href", "#main");
});

test("legacy claims and placeholder copy are gone", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByText(/senior software engineer|100\+|coming soon|create next app|my portofolio|things i/i),
  ).toHaveCount(0);
});
