# Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the dark cyan developer-template portfolio with a paper-white studio dossier led by two real case studies.

**Architecture:** Server-first Next.js App Router page. All copy lives in `src/lib/content.js`. Only `Navbar` (menu, scroll hairline) and `WorkShelf` (active project) are client components. Tailwind v4 holds the design tokens in `globals.css`; no WebGL, no typewriter, no icon font.

**Tech Stack:** Next.js 16.2.7, React 19.2, Tailwind CSS v4, Motion (client shelf only), lucide-react, Playwright (E2E, system Chrome). JavaScript only.

**Spec:** `docs/superpowers/specs/2026-12-18-portfolio-redesign-design.md`

## Global Constraints

- Tokens, exact: paper `#f3f4ef`, paper-raised `#fafaf6`, ink `#151810`, ink-soft `#5b6156`, rule `#d9dcd2`, forest `#1c5c42`, iris `#2f3aa8`.
- Fonts: Instrument Serif (display, weight 400) and Instrument Sans (UI/body) via `next/font/google`.
- Copy is English throughout. Both projects are solo builds from 2025.
- No claim of "senior", "8 years", star counts, commit counts, or stats.
- No "Coming soon" cards. No gradient washes, glows, all-caps eyebrows, or numbered section markers.
- No WebGL, typewriter, holographic tilt, or Font Awesome CDN.
- Motion is one hero load sequence plus state changes; `prefers-reduced-motion: reduce` removes all transforms and animations.
- Read the relevant guides in `node_modules/next/dist/docs/` before writing code (Next 16: `Image` uses `loading="eager"`/`fetchPriority`; `priority` is deprecated).
- Package manager: npm. Node 24. `next/image` with explicit `fill` or `width`/`height` and `sizes` everywhere.
- Commit after every task, staging only that task's files.

## Review Focus

1. **320px phones:** nothing overflows horizontally, including the email address and the two overlapping shelf frames.
2. **Keyboard-only mobile menu:** opens, `aria-expanded` flips, Escape closes it, choosing a link closes it and moves the hash.
3. **Reduced motion:** hero has no animation and the shelf does not translate on hover; dimming is instant only.
4. **External links:** every project/social link has `target="_blank"`, `rel="noopener noreferrer"`, and the real URL.
5. **In-page anchors:** every `href="#..."` (nav, wordmark, skip link, shelf, hero CTA) resolves to exactly one element.

---

### Task 1: Test harness and production screenshots

**Files:**
- Modify: `package.json`, `package-lock.json` (add `@playwright/test` devDependency, `test:e2e` script)
- Create: `playwright.config.js`, `scripts/capture-work.mjs`
- Create: `public/work/dkm-ayatul-muthmainnah.png`, `public/work/little-blueming.png`, `public/work/og.png`

**Interfaces:**
- Produces: `/work/dkm-ayatul-muthmainnah.png` (2880x1800), `/work/little-blueming.png` (2880x1800), `/work/og.png` (1200x630); `npm run test:e2e`; `scripts/capture-work.mjs` regenerates all three.

- [ ] **Step 1: Install the test runner**

Run: `npm install -D @playwright/test`
Use `channel: "chrome"` everywhere; do not download Playwright browsers.

- [ ] **Step 2: Add the Playwright config**

`playwright.config.js` (CommonJS):

```js
const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
  testDir: "./tests",
  timeout: 30000,
  fullyParallel: true,
  reporter: "list",
  use: {
    baseURL: "http://localhost:3100",
    channel: "chrome",
    viewport: { width: 1440, height: 900 },
    trace: "retain-on-failure",
  },
  webServer: {
    command: "npm run start -- -p 3100",
    url: "http://localhost:3100",
    reuseExistingServer: !process.env.CI,
    timeout: 120000,
  },
});
```

Add to `package.json` scripts: `"test:e2e": "playwright test"`. Playwright needs a production build first: run `npm run build` before `npm run test:e2e`.

- [ ] **Step 3: Write the capture script**

`scripts/capture-work.mjs` imports `{ chromium }` from `@playwright/test` and `mkdir` from `node:fs/promises`:

- Launch `chromium.launch({ channel: "chrome", headless: true })`.
- `mkdir("public/work", { recursive: true })`.
- Context A: viewport 1440x900, `deviceScaleFactor: 2`. For each target — `{ name: "dkm-ayatul-muthmainnah", url: "https://ayatul-muthmainnah.vercel.app/" }` and `{ name: "little-blueming", url: "https://little-blueming.vercel.app/" }` — open a page, `goto` with `waitUntil: "networkidle"` (60s timeout), `waitForTimeout(2500)`, screenshot to `public/work/<name>.png` (not fullPage), close page.
- Context B: viewport 1200x630, `deviceScaleFactor: 1`, open `https://ayatul-muthmainnah.vercel.app/`, same waits, screenshot to `public/work/og.png`.
- Print one line per file and close the browser.

The wait matters: on the DKM home the heading and cards fade in; at 2.5s it is clean, with no Ramadan banner and no clipped text.

- [ ] **Step 4: Run the capture and verify dimensions**

Run: `node scripts/capture-work.mjs`

Then verify PNG headers:

```powershell
node -e "const fs=require('fs'); for (const f of ['dkm-ayatul-muthmainnah.png','little-blueming.png','og.png']) { const b=fs.readFileSync('public/work/'+f); console.log(f, b.readUInt32BE(16), b.readUInt32BE(20)); }"
```

Expected: `dkm-ayatul-muthmainnah.png 2880 1800`, `little-blueming.png 2880 1800`, `og.png 1200 630`.

- [ ] **Step 5: View each image**

Open all three with the image reader. DKM must show "Selamat Datang di Portal Layanan Terpadu" with the green Zakat and blue Sekolah cards, banner-free. Little Blueming must show the blue "Bikin harimu lebih berbunga." hero with the two price tags. If either looks wrong or cropped, adjust the viewport/wait and re-run.

- [ ] **Step 6: Commit**

```powershell
git add package.json package-lock.json playwright.config.js scripts/capture-work.mjs public/work
git commit -m "Add Playwright harness and recapture work screenshots"
```

### Task 2: Foundation — content, tokens, fonts, metadata

**Files:**
- Create: `src/lib/content.js`
- Rewrite: `src/app/globals.css`, `src/app/layout.js`
- Create: `tests/foundation.spec.js`

**Interfaces:**
- Produces: `site`, `navLinks`, `socials`, `capabilities`, `projects` from `@/lib/content`; CSS tokens and component classes `.shell`, `.section-pad`, `.display`, `.section-title`, `.link-underline`, `.rise`, `.rise-1`..`.rise-4`; layout with `<html lang="en">` carrying both font variables; metadata title/description.
- Note: the old page under `src/app/component/` still renders during this task. It will lose its old cyan accent styling and Font Awesome icons; that is expected until Task 7 deletes it. Do not uninstall old packages yet (old components still import `gsap`/`ogl`).

- [ ] **Step 1: Write the failing foundation tests**

`tests/foundation.spec.js`:

```js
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
```

- [ ] **Step 2: Run the tests to see them fail**

Run: `npm run build; npm run test:e2e`
Expected: FAIL — title is "Create Next App", body background is white, and the font computes to Arial. (The old page's black wrapper is a child div, not the body.)

- [ ] **Step 3: Create `src/lib/content.js`**

Use these exact values (the strings are the page copy):

```js
export const site = {
  name: "Fariz Alwasi",
  role: "Web developer, Indonesia",
  email: "farizalwasi24@gmail.com",
  description:
    "I build calm, reliable websites for small organizations. Web developer in Indonesia, working with Next.js, React, and Tailwind CSS.",
};

export const navLinks = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const socials = [
  { label: "GitHub", href: "https://github.com/Syazuke" },
  { label: "Instagram", href: "https://www.instagram.com/farizalwasz/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/fariz-alwasi-2a89a5404" },
];

export const capabilities = [
  { label: "Frontend", items: "React, Next.js, Tailwind CSS" },
  { label: "Data", items: "MySQL, API routes" },
  { label: "Delivery", items: "Git, Vercel" },
];

export const projects = [
  {
    slug: "dkm-ayatul-muthmainnah",
    name: "DKM Ayatul Muthmainnah",
    summary: "Zakat, infaq, and school fee payments for a neighborhood mosque.",
    body: "The mosque needed one portal for zakat, infaq, and school fee payments. I built a Next.js app with a zakat calculator, payment records, and SPP billing parents can use from a phone.",
    meta: "Solo build · Next.js, React, Tailwind CSS, MySQL · 2025",
    href: "https://ayatul-muthmainnah.vercel.app/",
    domain: "ayatul-muthmainnah.vercel.app",
    image: "/work/dkm-ayatul-muthmainnah.png",
    alt: "DKM Ayatul Muthmainnah portal home with the Zakat and Sekolah service cards",
    accent: "forest",
  },
  {
    slug: "little-blueming",
    name: "Little Blueming",
    summary: "A florist's catalog that ends in WhatsApp.",
    body: "Customers order bouquets over WhatsApp, including custom requests. I built a lightweight catalog with ready-made bouquets and a custom bouquet request flow that hands off to WhatsApp.",
    meta: "Solo build · Next.js, React, Tailwind CSS · 2025",
    href: "https://little-blueming.vercel.app/",
    domain: "little-blueming.vercel.app",
    image: "/work/little-blueming.png",
    alt: "Little Blueming home page with a blue hero and floating bouquet price tags",
    accent: "iris",
  },
];
```

- [ ] **Step 4: Rewrite `src/app/globals.css`**

Remove the old `:root`, `@media (prefers-color-scheme: dark)`, and Arial rules. Use:

```css
@import "tailwindcss";

@theme {
  --color-paper: #f3f4ef;
  --color-paper-raised: #fafaf6;
  --color-ink: #151810;
  --color-ink-soft: #5b6156;
  --color-rule: #d9dcd2;
  --color-forest: #1c5c42;
  --color-iris: #2f3aa8;

  --font-sans: var(--font-instrument-sans), ui-sans-serif, system-ui, sans-serif;
  --font-serif: var(--font-instrument-serif), ui-serif, Georgia, serif;
}

@layer base {
  html {
    color-scheme: light;
    background-color: var(--color-paper);
  }
  @media (prefers-reduced-motion: no-preference) {
    html { scroll-behavior: smooth; }
  }
  body {
    background-color: var(--color-paper);
    color: var(--color-ink);
    font-family: var(--font-sans);
    font-size: 1.0625rem;
    line-height: 1.65;
    -webkit-font-smoothing: antialiased;
  }
  ::selection {
    background-color: var(--color-forest);
    color: var(--color-paper);
  }
  :focus-visible {
    outline: 2px solid var(--color-forest);
    outline-offset: 3px;
  }
}

@layer components {
  .shell {
    width: 100%;
    max-width: 1360px;
    margin-inline: auto;
    padding-inline: clamp(20px, 5vw, 72px);
  }
  .section-pad { padding-block: clamp(72px, 10vw, 160px); }
  .display {
    font-family: var(--font-serif);
    font-weight: 400;
    font-size: clamp(2.75rem, 6vw, 6rem);
    line-height: 0.95;
    letter-spacing: -0.02em;
  }
  .section-title {
    font-family: var(--font-serif);
    font-weight: 400;
    font-size: clamp(2rem, 3.6vw, 3.25rem);
    line-height: 1.05;
    letter-spacing: -0.015em;
  }
  .link-underline {
    padding-bottom: 2px;
    background-image: linear-gradient(currentColor, currentColor);
    background-repeat: no-repeat;
    background-position: 0 100%;
    background-size: 0% 1px;
    transition: background-size 200ms ease;
  }
  .link-underline:hover,
  .link-underline:focus-visible { background-size: 100% 1px; }
  .rise { animation: rise 700ms cubic-bezier(0.16, 1, 0.3, 1) both; }
  .rise-1 { animation-delay: 80ms; }
  .rise-2 { animation-delay: 160ms; }
  .rise-3 { animation-delay: 240ms; }
  .rise-4 { animation-delay: 320ms; }
}

@keyframes rise {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (prefers-reduced-motion: reduce) {
  .rise { animation: none; }
  .link-underline { transition: none; }
}
```

- [ ] **Step 5: Rewrite `src/app/layout.js`**

Drop the Geist imports, the Font Awesome `<head>`, and the dark body classes. Import `Instrument_Sans` and `Instrument_Serif` from `next/font/google`, plus `site` from `@/lib/content`:

```js
const sans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
});
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument-serif",
  display: "swap",
});
```

Metadata (exact):

```js
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const title = "Fariz Alwasi, Web Developer";
const description = site.description;

export const metadata = {
  metadataBase: new URL(siteUrl ?? "http://localhost:3000"),
  title,
  description,
  ...(siteUrl
    ? {
        openGraph: {
          title,
          description,
          url: siteUrl,
          siteName: "Fariz Alwasi",
          type: "website",
          images: [
            {
              url: "/work/og.png",
              width: 1200,
              height: 630,
              alt: "DKM Ayatul Muthmainnah portal home with the Zakat and Sekolah service cards",
            },
          ],
        },
      }
    : {}),
};
```

Layout body: `<html lang="en" className={`${sans.variable} ${serif.variable}`}>` and `<body>{children}</body>`. Import `./globals.css`.

- [ ] **Step 6: Run the foundation tests to see them pass**

Run: `npm run build; npm run test:e2e tests/foundation.spec.js`
Expected: 2 passed (build succeeds; no `og:image` because `NEXT_PUBLIC_SITE_URL` is unset).

- [ ] **Step 7: Commit**

```powershell
git add src/lib/content.js src/app/globals.css src/app/layout.js tests/foundation.spec.js
git commit -m "Lay down paper theme, fonts, metadata, and content module"
```

### Task 3: Navbar, hero, work shelf, page shell

**Files:**
- Create: `src/components/ui/BrowserFrame.jsx`, `src/components/ui/WorkShelf.jsx`
- Create: `src/components/layout/Navbar.jsx`, `src/components/sections/Hero.jsx`
- Modify: `src/app/page.js`
- Create: `tests/hero-nav.spec.js`

**Interfaces:**
- `BrowserFrame({ src, alt, domain, sizes, eager = false, active = false, className = "", imageClassName = "" })` — server component.
- `WorkShelf({ projects })` — client component; root `<nav aria-label="Work preview">`; each link is `<motion.a className="shelf-card ...">` with `href="#work-<slug>"`, `aria-label="See the <name> case study"`, and calls `setActive(index)` on mouse `pointerenter` and on focus. Clears active on pointer leave and when focus leaves the nav. `useReducedMotion()` forces `y: 0` and `{ duration: 0 }`; otherwise active link animates `y: -8` and non-active links dim to `opacity: 0.7`. Spring `{ stiffness: 260, damping: 26 }` for y, 0.25s for opacity.
- `Navbar()` and `Hero()` — default exports used by `page.js`.

- [ ] **Step 1: Write the failing hero and navigation tests**

`tests/hero-nav.spec.js`:

```js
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
```

- [ ] **Step 2: Run the tests to see them fail**

Run: `npm run build; npm run test:e2e tests/hero-nav.spec.js`
Expected: all three FAIL (old h1 text, no menu button, no `.rise` elements / shelf).

- [ ] **Step 3: Create `BrowserFrame.jsx`**

Server component, default export. Outer frame: `rounded-[10px] border bg-paper-raised p-1.5 shadow-[0_24px_50px_-32px_rgba(21,24,16,0.45)] transition-colors duration-200`, border colour `active ? "border-ink/35" : "border-rule"`, then `className`. Top bar: `flex items-center border-b border-rule px-2.5 pb-2 pt-1` containing a pill `truncate rounded-full bg-paper px-3 py-1 text-[11px] leading-none tracking-[0.01em] text-ink-soft` with `domain` (no traffic-light dots). Image area: `relative mt-1.5 aspect-[16/10] overflow-hidden rounded-[6px] bg-paper` + `imageClassName`, with `<Image src alt fill sizes loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} className="object-cover object-top" />`.

- [ ] **Step 4: Create `WorkShelf.jsx`**

`"use client"`. Use `useState(null)` for the active index, `motion` and `useReducedMotion` from `motion/react`. Root `<nav aria-label="Work preview" className="relative mx-auto w-full max-w-[540px] lg:max-w-none">`; attach `onPointerLeave` (clear) and `onBlur` (clear only when `relatedTarget` is outside the nav). For each project pass `href={`#work-${slug}`}`, `aria-label={`See the ${name} case study`}`, class `shelf-card block` plus layout: index 0 `relative z-10 w-[86%]`, index 1 `relative z-20 -mt-[13%] ml-auto w-[64%]`. Set active on `onPointerEnter` only when `event.pointerType === "mouse"`, and on `onFocus`. `animate={{ y: !reduce && active === i ? -8 : 0, opacity: active === null || active === i ? 1 : 0.7 }}`; transition as specified in Interfaces. Render `<BrowserFrame>` with `alt=""` (the link label names it), `sizes` index 0 `"(min-width: 1024px) 480px, (min-width: 640px) 420px, 86vw"`, index 1 `"(min-width: 1024px) 360px, (min-width: 640px) 320px, 64vw"`, `eager={i === 0}`, `active={active === i}`.

- [ ] **Step 5: Create `Navbar.jsx`**

`"use client"`. Imports `navLinks`, `site`; `ArrowUpRight`, `Menu`, `X` from lucide-react. State: `open`, `scrolled` (`window.scrollY > 8` via a passive scroll listener set on mount and cleaned up). When `open`, a keydown listener closes on `Escape`. Header: `sticky top-0 z-50 border-b transition-colors duration-200` with `scrolled ? "border-rule bg-paper/90 backdrop-blur-md" : "border-transparent bg-paper"`. Inner: `shell flex h-16 items-center justify-between gap-4 md:h-[76px]`.

- Wordmark `<a href="#top">Fariz Alwasi</a>`, class `font-serif text-[1.35rem] leading-none tracking-[-0.01em] text-ink`.
- Desktop `<nav aria-label="Primary" className="hidden items-center gap-8 md:flex">`: links class `link-underline text-[0.9375rem] text-ink-soft hover:text-ink`.
- Right cluster: `<a href={`mailto:${site.email}`} className="link-underline hidden items-center gap-1 text-[0.9375rem] text-ink md:inline-flex">Email <ArrowUpRight aria-hidden="true" size={15} /></a>` and a `md:hidden` button with `type="button"`, `aria-expanded={open}`, `aria-controls="mobile-menu"`, `aria-label={open ? "Close menu" : "Open menu"}`, class `inline-flex size-10 items-center justify-center rounded-full border border-rule text-ink`, showing `<X size={18} />` or `<Menu size={18} />`.
- Mobile panel only when open: `<div id="mobile-menu" className="border-t border-rule bg-paper md:hidden">` with a `shell flex flex-col gap-1 py-5`; each link has `onClick={() => setOpen(false)}`, class `py-2 font-serif text-2xl text-ink`, and an email link at the bottom, class `link-underline mt-3 w-fit text-[0.9375rem] text-ink-soft`.

- [ ] **Step 6: Create `Hero.jsx`**

Server component. Imports `projects`, `site`, `WorkShelf`, `ArrowDown`. Structure:

```jsx
<section id="top" aria-labelledby="hero-title" className="shell pb-[clamp(64px,9vw,128px)] pt-[clamp(48px,7vw,104px)]">
  <div className="grid grid-cols-12 items-start gap-x-6 gap-y-14 lg:gap-x-8">
    <div className="col-span-12 lg:col-span-7 lg:pr-10">
      <p className="rise text-[0.8125rem] font-medium text-ink-soft">{site.role}</p>
      <h1 id="hero-title" className="rise rise-1 display mt-6 max-w-[14ch] text-ink">
        I build calm, reliable websites for small organizations.
      </h1>
      <p className="rise rise-2 mt-8 max-w-[46ch] text-ink-soft">
        I&apos;m Fariz Alwasi. I&apos;m studying, and I take on freelance builds with Next.js, React, and Tailwind.
      </p>
      <div className="rise rise-3 mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
        <a href="#work" className="link-underline inline-flex items-center gap-2 text-[0.9375rem] font-medium text-ink">
          See the work <ArrowDown aria-hidden="true" size={16} className="text-forest" />
        </a>
        <a href={`mailto:${site.email}`} className="link-underline text-[0.9375rem] text-ink-soft">
          {site.email}
        </a>
      </div>
    </div>
    <div className="rise rise-4 col-span-12 lg:col-span-6 lg:col-start-7">
      <WorkShelf projects={projects} />
    </div>
  </div>
</section>
```

- [ ] **Step 7: Wire `src/app/page.js` (interim)**

Remove `SideRays`, old `Header`, and old `Navbar`. Render: skip link `<a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[3px] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">Skip to content</a>`, new `<Navbar />`, then `<main id="main">` containing `<Hero />`, the old `<Projects />`, old `<Contact />`, then old `<Footer />`. Old imports point at `src/app/component/moleculs/...` until Tasks 4 and 6 replace them. The nav links to `#work`/`#about` do not resolve yet; that is fixed by Tasks 4 and 5.

- [ ] **Step 8: Run the tests to see them pass**

Run: `npm run build; npm run test:e2e tests/hero-nav.spec.js tests/foundation.spec.js`
Expected: 5 passed.

- [ ] **Step 9: Commit**

```powershell
git add src/components/ui/BrowserFrame.jsx src/components/ui/WorkShelf.jsx src/components/layout/Navbar.jsx src/components/sections/Hero.jsx src/app/page.js tests/hero-nav.spec.js
git commit -m "Build paper-white navbar, hero, and interactive work shelf"
```

### Task 4: Selected work case studies

**Files:**
- Create: `src/components/ui/CaseStudy.jsx`, `src/components/sections/Work.jsx`
- Modify: `src/app/page.js`
- Create: `tests/work.spec.js`

**Interfaces:**
- `CaseStudy({ project, reverse = false })` — server component; renders `<article id={`work-${project.slug}`} aria-labelledby={`${project.slug}-title`} className="group grid scroll-mt-24 grid-cols-12 gap-x-6 gap-y-8 lg:gap-x-8">`. Text block comes first in the DOM (so mobile shows text, then screenshot); desktop places text `lg:row-start-1` and `reverse ? "lg:col-span-4 lg:col-start-1" : "lg:col-span-4 lg:col-start-9"`, figure `lg:row-start-1` and `reverse ? "lg:col-span-7 lg:col-start-6" : "lg:col-span-7 lg:col-start-1"`.
- `Work()` — default export; `<section id="work" aria-labelledby="work-title" className="scroll-mt-24 border-t border-rule">`; maps `projects` with `reverse={index % 2 === 1}`.

- [ ] **Step 1: Write the failing work tests**

`tests/work.spec.js`:

```js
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
  const dkmLink = dkm.getByRole("link", { name: "Visit DKM Ayatul Muthmainnah site (opens in a new tab)" });
  await expect(dkmLink).toHaveAttribute("href", "https://ayatul-muthmainnah.vercel.app/");
  await expect(dkmLink).toHaveAttribute("target", "_blank");
  await expect(dkmLink).toHaveAttribute("rel", "noopener noreferrer");
  await expect(dkmLink).toHaveText("Visit site");

  const lb = page.locator("#work-little-blueming");
  await expect(lb.getByRole("heading", { level: 3, name: "Little Blueming" })).toBeVisible();
  await expect(lb.getByText("A florist's catalog that ends in WhatsApp.")).toBeVisible();
  await expect(lb.getByText("Solo build · Next.js, React, Tailwind CSS · 2025")).toBeVisible();
  const lbLink = lb.getByRole("link", { name: "Visit Little Blueming site (opens in a new tab)" });
  await expect(lbLink).toHaveAttribute("href", "https://little-blueming.vercel.app/");
  await expect(lbLink).toHaveAttribute("target", "_blank");
  await expect(lbLink).toHaveAttribute("rel", "noopener noreferrer");

  await expect
    .poll(() =>
      page
        .locator("#work img")
        .evaluateAll((imgs) => imgs.length === 2 && imgs.every((i) => i.complete && i.naturalWidth > 0)),
    )
    .toBe(true);

  await expect(page.getByText(/coming soon/i)).toHaveCount(0);
  await expect(page.getByText(/things i/i)).toHaveCount(0);
});
```

- [ ] **Step 2: Run the test to see it fail**

Run: `npm run build; npm run test:e2e tests/work.spec.js`
Expected: FAIL — `#work` and both case studies do not exist yet.

- [ ] **Step 3: Create `CaseStudy.jsx`**

Imports `ArrowUpRight` from lucide-react and `BrowserFrame`. Accent mapping: `project.accent === "iris"` → dot `bg-iris`, link `text-iris`; otherwise dot `bg-forest`, link `text-forest`. Text block:

- `<h3 id={`${project.slug}-title`} className="flex items-start gap-3 font-serif text-[clamp(1.9rem,2.8vw,2.6rem)] leading-[1.05] tracking-[-0.015em] text-ink">` with `<span aria-hidden="true" className={`mt-[0.42em] block size-2 shrink-0 ${dotClass}`} />` and the project name in a `<span>`.
- Summary: `mt-4 font-medium leading-[1.5] text-ink`.
- Body: `mt-3 max-w-[42ch] text-ink-soft`.
- Meta: `mt-6 text-[0.8125rem] leading-[1.5] text-ink-soft`.
- Link: `<a href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${project.name} site (opens in a new tab)`} className={`link-underline mt-6 inline-flex items-center gap-1.5 text-[0.9375rem] font-medium ${linkClass}`}>Visit site <ArrowUpRight aria-hidden="true" size={16} /></a>`.

Figure block: `<figure>` wrapping `<BrowserFrame src={project.image} alt={project.alt} domain={project.domain} sizes="(min-width: 1024px) 700px, 100vw" imageClassName="transition-transform duration-[400ms] ease-out group-hover:scale-[1.02] group-focus-within:scale-[1.02] motion-reduce:transform-none" />`. The image zooms inside the frame; the frame itself does not move.

- [ ] **Step 4: Create `Work.jsx`**

Header row: `grid grid-cols-12 items-end gap-x-6 gap-y-4`; `<h2 id="work-title" className="section-title col-span-12 text-ink md:col-span-6">Selected work</h2>`; lede `col-span-12 text-ink-soft md:col-span-5 md:col-start-8` reading "Two products in production. Both built solo." List: `mt-[clamp(48px,6vw,80px)] flex flex-col gap-[clamp(72px,9vw,128px)]`.

- [ ] **Step 5: Swap old Projects for Work in `page.js`**

Replace the old `Projects` import with `Work` from `@/components/sections/Work` and render `<Work />` in `<main>` in its place.

- [ ] **Step 6: Run the tests to see them pass**

Run: `npm run build; npm run test:e2e tests/work.spec.js tests/hero-nav.spec.js tests/foundation.spec.js`
Expected: 6 passed.

- [ ] **Step 7: Commit**

```powershell
git add src/components/ui/CaseStudy.jsx src/components/sections/Work.jsx src/app/page.js tests/work.spec.js
git commit -m "Present both projects as alternating case studies"
```

### Task 5: About section

**Files:**
- Create: `src/components/sections/About.jsx`
- Modify: `src/app/page.js`
- Create: `tests/about.spec.js`

**Interfaces:**
- `About()` — default export; `<section id="about" aria-labelledby="about-title" className="scroll-mt-24 border-t border-rule">`.

- [ ] **Step 1: Write the failing About test**

`tests/about.spec.js`:

```js
const { test, expect } = require("@playwright/test");

test("about introduces Fariz and lists what he works with", async ({ page }) => {
  await page.goto("/");
  const about = page.locator("#about");
  await expect(about.getByRole("heading", { level: 2, name: "About" })).toBeVisible();
  await expect(about.getByText(/I'm Fariz Alwasi, a web developer in Indonesia/)).toBeVisible();
  await expect(about.getByText(/I work solo from the first sketch to deployment/)).toBeVisible();

  const portrait = about.getByRole("img", { name: "Fariz Alwasi" });
  await expect(portrait).toBeVisible();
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
```

- [ ] **Step 2: Run the test to see it fail**

Run: `npm run build; npm run test:e2e tests/about.spec.js`
Expected: FAIL — `#about` does not exist yet.

- [ ] **Step 3: Create `About.jsx`**

Structure: `section` → `div.shell.section-pad` → `grid grid-cols-12 gap-x-6 gap-y-10 lg:gap-x-8`.

- Heading: `<h2 id="about-title" className="section-title col-span-12 text-ink lg:col-span-3">About</h2>`.
- Bio block `col-span-12 lg:col-span-5 lg:col-start-5`: a `flex items-start gap-5` row containing the portrait and paragraph one, then paragraph two below.
  - Portrait: `<div className="relative isolate size-28 shrink-0 overflow-hidden rounded-[4px] bg-forest">` wrapping `<Image src="/riz.jpeg" alt="Fariz Alwasi" width={112} height={112} sizes="112px" className="size-full object-cover object-[50%_32%] opacity-95 mix-blend-luminosity" />`.
  - Paragraph one (`text-ink`): "I'm Fariz Alwasi, a web developer in Indonesia. I'm studying, and I take on freelance builds for small organizations that need a website to do a real job."
  - Paragraph two (`mt-5 text-ink-soft`): "I work solo from the first sketch to deployment. I care about pages that load quickly, typography you can read on a phone, and flows that don't make people think."
- Capabilities `col-span-12 lg:col-span-3 lg:col-start-10`: `<dl className="border-t border-rule">` mapping `capabilities`; each row `border-b border-rule py-3.5`, `<dt>` `text-[0.9375rem] font-medium text-ink`, `<dd>` `mt-0.5 text-[0.9375rem] leading-[1.55] text-ink-soft`.

- [ ] **Step 4: Add `<About />` to `page.js`**

Import from `@/components/sections/About`; render after `<Work />`, before the old `<Contact />`.

- [ ] **Step 5: Run the test to see it pass**

Run: `npm run build; npm run test:e2e tests/about.spec.js tests/work.spec.js`
Expected: 2 passed.

- [ ] **Step 6: Commit**

```powershell
git add src/components/sections/About.jsx src/app/page.js tests/about.spec.js
git commit -m "Add about section with duotone portrait and capabilities"
```

### Task 6: Contact section and footer

**Files:**
- Create: `src/components/sections/Contact.jsx`, `src/components/layout/Footer.jsx`
- Modify: `src/app/page.js`
- Create: `tests/contact.spec.js`

**Interfaces:**
- `Contact()` — `<section id="contact" aria-labelledby="contact-title" className="scroll-mt-24 border-t border-rule">`.
- `Footer()` — `<footer className="border-t border-rule">`.

- [ ] **Step 1: Write the failing contact test**

`tests/contact.spec.js`:

```js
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
```

- [ ] **Step 2: Run the test to see it fail**

Run: `npm run build; npm run test:e2e tests/contact.spec.js`
Expected: FAIL — the old Contact markup has a different heading and the old footer has no rule.

- [ ] **Step 3: Create `Contact.jsx`**

Imports `site`, `socials`, `ArrowUpRight`. Markup: `div.shell.section-pad`; heading `id="contact-title"` class `max-w-[16ch] font-serif text-[clamp(2.25rem,5vw,4.5rem)] font-normal leading-[1] tracking-[-0.02em] text-ink` reading "Have a project, or a role to fill?"; then `mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between` holding the email link and socials:

- Email: `<a href={`mailto:${site.email}`} className="link-underline inline-flex w-fit items-center gap-2 text-[clamp(1.125rem,2vw,1.5rem)] font-medium text-forest">` with the address and `<ArrowUpRight aria-hidden="true" size={20} />`.
- Socials: `<ul aria-label="Social links" className="flex flex-wrap gap-x-7 gap-y-2">`; each `<li>` has `<a href={social.href} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex items-center gap-1 text-[0.9375rem] font-medium text-ink">` with the label and `<ArrowUpRight aria-hidden="true" size={14} />`.

- [ ] **Step 4: Create `Footer.jsx`**

`<footer className="border-t border-rule">` → `<div className="shell flex flex-col gap-1 py-8 text-[0.8125rem] text-ink-soft sm:flex-row sm:items-center sm:justify-between">` with `<p>© 2026 Fariz Alwasi</p>` and `<p>Built with Next.js and Tailwind CSS</p>`.

- [ ] **Step 5: Swap old Contact and Footer in `page.js`**

Remove both `@/app/component/moleculs/...` imports; import `Contact` from `@/components/sections/Contact` and `Footer` from `@/components/layout/Footer`. Final page tree: skip link, `<Navbar />`, `<main id="main"><Hero /><Work /><About /><Contact /></main>`, `<Footer />`.

- [ ] **Step 6: Run the test to see it pass**

Run: `npm run build; npm run test:e2e tests/contact.spec.js tests/about.spec.js tests/work.spec.js tests/hero-nav.spec.js tests/foundation.spec.js`
Expected: 8 passed.

- [ ] **Step 7: Commit**

```powershell
git add src/components/sections/Contact.jsx src/components/layout/Footer.jsx src/app/page.js tests/contact.spec.js
git commit -m "Replace contact section and footer with dossier closing"
```

### Task 7: Remove legacy code and run final QA

**Files:**
- Delete: `src/app/component/` (whole tree), `src/app/libs/AllArrayData.js`, `public/ayatulMuthmainnah.png`, `public/littleBlueming.png`, `public/coming soon.jpg`
- Modify: `package.json`, `package-lock.json` (remove unused dependencies)
- Create: `tests/portfolio.spec.js`

**Interfaces:**
- Produces: final dependency set `lucide-react`, `motion`, `next`, `react`, `react-dom`; devDependencies `@playwright/test`, `@tailwindcss/postcss`, `tailwindcss`. `public/` keeps `riz.jpeg` and `work/`.

- [ ] **Step 1: Write the cross-cutting tests**

`tests/portfolio.spec.js`:

```js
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
```

- [ ] **Step 2: Run them to see any real defects**

Run: `npm run build; npm run test:e2e tests/portfolio.spec.js`
Expected: pass. If overflow or anchors fail, fix the actual component (do not hide with `overflow-hidden`).

- [ ] **Step 3: Delete legacy files and dependencies**

```powershell
Remove-Item -Recurse -Force src/app/component, src/app/libs
Remove-Item -Force "public/ayatulMuthmainnah.png", "public/littleBlueming.png", "public/coming soon.jpg"
npm uninstall gsap ogl three class-variance-authority clsx radix-ui shadcn tailwind-merge tw-animate-css
```

Confirm no stale references: search `src` for `app/component`, `AllArrayData`, `SideRays`, `TextType`, `ProfilCard`, `fa-brands` — expect zero matches. Confirm `public/` contains only `riz.jpeg` and `work/` (plus nothing else needed).

- [ ] **Step 4: Run the complete suite on a fresh build**

Run: `npm run build; npm run test:e2e`
Expected: all specs pass (foundation, hero-nav, work, about, contact, portfolio).

- [ ] **Step 5: Visual QA at three widths**

Start the production server in the background on port 3100. Create a throwaway `qa-shots.cjs` at the project root (not committed):

```js
const { chromium } = require("@playwright/test");
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  const out = "C:/Users/User/AppData/Local/Temp/opencode";
  for (const [w, h] of [[1440, 900], [1024, 768], [390, 844]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    await page.goto("http://localhost:3100/", { waitUntil: "networkidle" });
    await page.waitForTimeout(900);
    await page.screenshot({ path: `${out}/qa-${w}.png`, fullPage: true });
    await page.close();
  }
  await browser.close();
})();
```

Run `node qa-shots.cjs`, view `qa-1440.png`, `qa-1024.png`, `qa-390.png` with the image reader, then delete `qa-shots.cjs` and stop the server. Check: hero fits without colliding with the shelf; case studies alternate cleanly; no clipped text; shelf overlap and portrait duotone look intentional; contact heading does not break awkwardly. Fix anything that looks off and re-run the full suite.

- [ ] **Step 6: Commit**

```powershell
git add -A
git commit -m "Remove legacy template code and unused dependencies"
```

## Self-review notes

- Spec coverage: assets (Task 1), tokens/fonts/metadata/content (Task 2), navbar/hero/shelf/motion/skip link (Task 3), case studies (Task 4), about/portrait/capabilities (Task 5), contact/footer (Task 6), cleanup and success criteria (Task 7).
- Deliberate deviation from the spec wording: the shelf is client-side via Motion as specified, but the hero load sequence is CSS keyframes rather than Motion so `Hero` and `Work` stay server components. Portrait keeps or drops? Kept, small, forest duotone; revisit in visual QA if it looks wrong.
- Font italics are not loaded; nothing in the approved design uses italic display type.

