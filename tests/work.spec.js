const { test, expect } = require("@playwright/test");

test("selected work presents both shipped projects", async ({ page }) => {
  await page.goto("/");
  const work = page.locator("#work");
  await expect(work.getByRole("heading", { level: 2, name: "Selected work" })).toBeVisible();
  await expect(work.getByText("Two products in production. Both built solo.")).toBeVisible();

  const dkm = page.locator("#work-dkm-ayatul-muthmainnah");
  await expect(
    dkm.getByRole("heading", { level: 3, name: "DKM Ayatul Muthmainnah" }),
  ).toBeVisible();
  await expect(dkm.getByText("Zakat, infaq, and school fee payments for a neighborhood mosque.")).toBeVisible();
  await expect(
    dkm.getByText("Solo build · Next.js, React, Tailwind CSS, MySQL · 2025"),
  ).toBeVisible();
  const dkmLink = dkm.getByRole("link", { name: "Visit site: DKM Ayatul Muthmainnah (opens in a new tab)" });
  await expect(dkmLink).toHaveAttribute("href", "https://ayatul-muthmainnah.vercel.app/");
  await expect(dkmLink).toHaveAttribute("target", "_blank");
  await expect(dkmLink).toHaveAttribute("rel", "noopener noreferrer");
  await expect(dkmLink).toHaveText("Visit site");

  const lb = page.locator("#work-little-blueming");
  await expect(lb.getByRole("heading", { level: 3, name: "Little Blueming" })).toBeVisible();
  await expect(lb.getByText("A florist's catalog that ends in WhatsApp.")).toBeVisible();
  await expect(lb.getByText("Solo build · Next.js, React, Tailwind CSS · 2025")).toBeVisible();
  const lbLink = lb.getByRole("link", { name: "Visit site: Little Blueming (opens in a new tab)" });
  await expect(lbLink).toHaveAttribute("href", "https://little-blueming.vercel.app/");
  await expect(lbLink).toHaveAttribute("target", "_blank");
  await expect(lbLink).toHaveAttribute("rel", "noopener noreferrer");

  const workImages = page.locator("#work img");
  await expect(workImages).toHaveCount(2);
  for (let i = 0; i < 2; i += 1) {
    await workImages.nth(i).scrollIntoViewIfNeeded();
  }
  await expect
    .poll(() =>
      workImages.evaluateAll(
        (imgs) => imgs.length === 2 && imgs.every((img) => img.complete && img.naturalWidth > 0),
      ),
    )
    .toBe(true);

  await expect(page.getByText(/coming soon/i)).toHaveCount(0);
  await expect(page.getByText(/things i/i)).toHaveCount(0);
});

test.describe("mobile case studies", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("case-study text spans the column instead of one grid track", async ({ page }) => {
    await page.goto("/");
    const dkm = page.locator("#work-dkm-ayatul-muthmainnah");
    const body = dkm.getByText(/The mosque needed one portal/);
    const box = await body.boundingBox();
    expect(box.width).toBeGreaterThan(280);
  });
});

test.describe("reduced motion case studies", () => {
  test.use({ reducedMotion: "reduce" });

  test("case-study screenshot does not zoom on hover", async ({ page }) => {
    await page.goto("/");
    const article = page.locator("#work-dkm-ayatul-muthmainnah");
    await article.scrollIntoViewIfNeeded();
    await article.hover();
    await page.waitForTimeout(450);
    const scaled = await article.locator("figure").evaluate((figure) =>
      [...figure.querySelectorAll("*")].filter((node) => {
        const scale = getComputedStyle(node).scale;
        return scale !== "none" && scale !== "1";
      }).length,
    );
    expect(scaled).toBe(0);
  });
});
