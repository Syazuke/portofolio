const { test, expect } = require("@playwright/test");

test("about introduces Fariz and lists what he works with", async ({ page }) => {
  await page.goto("/");
  const about = page.locator("#about");
  await expect(about.getByRole("heading", { level: 2, name: "About" })).toBeVisible();
  await expect(about.getByText(/I'm Fariz Alwasi, a web developer in Indonesia/)).toBeVisible();
  await expect(about.getByText(/I work solo from the first sketch to deployment/)).toBeVisible();

  const portrait = about.getByRole("img", { name: "Fariz Alwasi" });
  await expect(portrait).toBeVisible();
  await portrait.scrollIntoViewIfNeeded();
  await expect
    .poll(() => portrait.evaluate((img) => img.complete && img.naturalWidth > 0))
    .toBe(true);

  for (const [label, items] of [
    ["Frontend", "React, Next.js, Tailwind CSS"],
    ["Data", "MySQL, API routes"],
    ["Delivery", "Git, Vercel"],
  ]) {
    await expect(about.getByText(label, { exact: true })).toBeVisible();
    await expect(about.getByText(items, { exact: true })).toBeVisible();
  }
});
