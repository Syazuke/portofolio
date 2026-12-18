import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";

const workShots = [
  { name: "dkm-ayatul-muthmainnah", url: "https://ayatul-muthmainnah.vercel.app/" },
  { name: "little-blueming", url: "https://little-blueming.vercel.app/" },
];

async function settle(page, url) {
  await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(2500);
}

const browser = await chromium.launch({ channel: "chrome", headless: true });
await mkdir("public/work", { recursive: true });

const workContext = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 2,
});
for (const shot of workShots) {
  const page = await workContext.newPage();
  await settle(page, shot.url);
  const file = `public/work/${shot.name}.png`;
  await page.screenshot({ path: file });
  await page.close();
  console.log(file);
}
await workContext.close();

const ogContext = await browser.newContext({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 1,
});
const ogPage = await ogContext.newPage();
await settle(ogPage, "https://ayatul-muthmainnah.vercel.app/");
await ogPage.screenshot({ path: "public/work/og.png" });
await ogPage.close();
await ogContext.close();
console.log("public/work/og.png");

await browser.close();
