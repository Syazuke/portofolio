const { test, expect } = require("@playwright/test");

test.describe("hero and desktop navigation", () => {
  test("hero states who Fariz is and points to the work", async ({ page }) => {
    await page.goto("/");
    const hero = page.locator("#top");
    await expect(hero.getByRole("heading", { level: 1 })).toHaveText(
      "I build calm, reliable websites for small organizations.",
    );
    await expect(hero.getByText("Web developer, Indonesia")).toBeVisible();
    await expect(hero.getByRole("link", { name: "See the work" })).toHaveAttribute("href", "#work");
    await expect(hero.getByRole("link", { name: "farizalwasi24@gmail.com" })).toHaveAttribute(
      "href",
      "mailto:farizalwasi24@gmail.com",
    );
    await expect(page.getByRole("link", { name: "Fariz Alwasi" })).toHaveAttribute("href", "#top");
    const primary = page.getByRole("navigation", { name: "Primary" });
    for (const label of ["Work", "About", "Contact"]) {
      await expect(primary.getByRole("link", { name: label, exact: true })).toBeVisible();
    }
    const shelf = page.getByRole("navigation", { name: "Work preview" });
    await expect(
      shelf.getByRole("link", { name: "See the DKM Ayatul Muthmainnah case study" }),
    ).toHaveAttribute("href", "#work-dkm-ayatul-muthmainnah");
    await expect(
      shelf.getByRole("link", { name: "See the Little Blueming case study" }),
    ).toHaveAttribute("href", "#work-little-blueming");
    await expect
      .poll(() =>
        shelf.locator("img").evaluateAll(
          (imgs) => imgs.length === 2 && imgs.every((i) => i.complete && i.naturalWidth > 0),
        ),
      )
      .toBe(true);
  });
});

test.describe("mobile navigation", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("keyboard closes the menu back to the toggle and focuses the chosen section", async ({ page }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Open menu" });
    await toggle.focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("button", { name: "Close menu" })).toBeFocused();

    await page.keyboard.press("Tab");
    await expect(
      page.locator("#mobile-menu").getByRole("link", { name: "Work", exact: true }),
    ).toBeFocused();

    await page.keyboard.press("Escape");
    await expect(page.locator("#mobile-menu")).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();

    await page.keyboard.press("Enter");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#work$/);
    await expect(page.locator("#work")).toBeFocused();
  });

  test("menu opens, closes on Escape, and closes after choosing a link", async ({ page }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Open menu" });
    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator("#mobile-menu")).toHaveCount(0);

    await toggle.click();
    await expect(page.getByRole("button", { name: "Close menu" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    const menu = page.locator("#mobile-menu");
    await expect(menu).toBeVisible();
    await expect(menu.getByRole("link", { name: "Work", exact: true })).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(page.locator("#mobile-menu")).toHaveCount(0);

    await page.getByRole("button", { name: "Open menu" }).click();
    await page.locator("#mobile-menu").getByRole("link", { name: "Work", exact: true }).click();
    await expect(page.locator("#mobile-menu")).toHaveCount(0);
    await expect(page).toHaveURL(/#work$/);
  });
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("hero does not animate and the shelf does not move", async ({ page }) => {
    await page.goto("/");
    const names = await page
      .locator(".rise")
      .evaluateAll((els) => els.map((el) => getComputedStyle(el).animationName));
    expect(names.length).toBeGreaterThan(0);
    expect(names.every((name) => name === "none")).toBe(true);

    const shelf = page.getByRole("navigation", { name: "Work preview" });
    await shelf.getByRole("link", { name: "See the DKM Ayatul Muthmainnah case study" }).hover();
    await page.waitForTimeout(350);
    const translateY = await page.locator(".shelf-card").first().evaluate((el) => {
      const transform = getComputedStyle(el).transform;
      return transform === "none" ? 0 : new DOMMatrixReadOnly(transform).m42;
    });
    expect(translateY).toBe(0);
  });
});
