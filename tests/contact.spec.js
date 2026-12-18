const { test, expect } = require("@playwright/test");

test("contact and footer close the page", async ({ page }) => {
  await page.goto("/");
  const contact = page.locator("#contact");
  await expect(contact.getByRole("heading", { level: 2 })).toHaveText(
    "Have a project, or a role to fill?",
  );
  const email = contact.getByRole("link", { name: "farizalwasi24@gmail.com" });
  await expect(email).toHaveAttribute("href", "mailto:farizalwasi24@gmail.com");

  for (const [label, href] of [
    ["GitHub", "https://github.com/Syazuke"],
    ["Instagram", "https://www.instagram.com/farizalwasz/"],
    ["LinkedIn", "https://www.linkedin.com/in/fariz-alwasi-2a89a5404"],
  ]) {
    const link = contact.getByRole("link", { name: label, exact: true });
    await expect(link).toHaveAttribute("href", href);
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  }

  const footer = page.locator("footer");
  await expect(footer).toContainText("© 2026 Fariz Alwasi");
  await expect(footer).toContainText("Built with Next.js and Tailwind CSS");
});
