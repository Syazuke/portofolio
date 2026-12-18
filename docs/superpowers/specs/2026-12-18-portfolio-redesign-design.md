# Portfolio redesign: studio dossier

Date: 2026-12-18
Status: approved in conversation, pending written-doc review

## Intent and why

The portfolio currently reads as a generic dark developer template: near-black
canvas, cyan accent, gradient glass cards, a tilting holographic profile card,
and a WebGL light-ray background. The content underneath it is thin and in
places contradictory. Fariz wants a professional, premium, engaging portfolio
that makes a hiring manager or a paying client take him seriously.

The redesign treats the page as a studio dossier rather than a landing page.
The two real products are the strongest evidence he has, so the design puts
them at the centre and removes everything that competes with them.

## Who it is for

A mixed audience: a hiring manager deciding whether to interview, and a client
deciding whether to pay for a small web build. Both need the same three things
quickly: who this person is, what he has actually shipped, and how to reach him.
The page is ordered for that.

## Goals

- Make the two shipped products impossible to miss and easy to evaluate.
- Establish a distinct visual identity that does not read as a template.
- Replace unverifiable claims with specific, honest copy.
- Improve performance, accessibility, and mobile behaviour by removing the
  WebGL layer and the effect stack that supports it.
- Keep the existing stack: Next.js 16 App Router, React 19, Tailwind v4, Motion,
  JavaScript (no TypeScript).

## Non-goals

- Multi-page routing, a CMS, or a blog.
- A contact form with a backend. Email and social links are enough.
- Dark mode. One deliberate light theme is the design.
- New project content beyond the two real products. Placeholder cards are
  removed, not restyled.
- Internationalisation. The site copy is English throughout, including project
  descriptions, to match the existing UI language and read cleanly to an
  international audience.
- 3D, WebGL, particles, or ambient animation.

## Anti-goals

These would make the result a failure even if it technically works:

- Another dark page with a cyan or acid-green accent.
- Fabricated seniority, years of experience, star counts, or commit counts.
- Decorative motion that ignores `prefers-reduced-motion`.
- A grid of identical rounded cards for every kind of content.
- All-caps eyebrow labels, numbered section markers, or gradient washes used as
  decoration.

## Approaches considered

**A. Refine the current dark/cyan look.** Keep the WebGL rays and holographic
card, tighten type and copy. Cheapest, but it preserves the template identity
and keeps a heavy render loop for decoration. Rejected.

**B. Studio dossier on paper white, led by the work.** Light canvas, editorial
serif statements, real screenshots as case studies, two accents borrowed from
the products themselves. Distinct, credible, fast, accessible. Chosen.

**C. Terminal or IDE metaphor.** Dark, monospace, file-tree navigation.
Memorable to developers, but it narrows the audience to engineers, works against
client conversion, and is itself a well-worn portfolio cliché. Rejected.

Chosen because the audience is mixed, the products are the best evidence, and
the direction can be executed with the existing stack and assets.

## Design plan

### Tokens

Colour:

| Token | Value | Use |
|---|---|---|
| `--paper` | `#F3F4EF` | page canvas, cool porcelain with a faint green cast |
| `--paper-raised` | `#FAFAF6` | screenshot frames, inset surfaces |
| `--ink` | `#151810` | headings and body |
| `--ink-soft` | `#5B6156` | secondary text, meta |
| `--rule` | `#D9DCD2` | hairlines, frame borders |
| `--forest` | `#1C5C42` | primary accent, from DKM Ayatul Muthmainnah |
| `--iris` | `#2F3AA8` | secondary accent, from Little Blueming |

Forest and iris are not decorative. They are the two products' own colours, used
to tag their case studies and to colour links and focus states. The page stays
almost monochrome; colour marks the work.

Type:

- Display: Instrument Serif, regular and italic. Used only for the hero
  statement and section headings. Tight leading, slight negative tracking.
- Text and UI: Instrument Sans, 400/500/600. Body, navigation, meta, buttons.
- Scale (rem): 0.75 meta, 0.8125 small, 1.0625 body (17px, line-height 1.65),
  1.125 card heading, 2.25 section heading, and a fluid display size
  `clamp(2.75rem, 6vw, 6rem)` with line-height 0.95.
- No all-caps labels. Meta text is sentence case with normal tracking.
- Body measure capped at 68 characters.

Layout:

- Container max width 1360px, horizontal padding `clamp(20px, 5vw, 72px)`.
- Twelve-column grid, gap `clamp(16px, 2vw, 32px)`. Content is left aligned
  throughout; nothing is centred except the short footer line.
- Section spacing `clamp(72px, 10vw, 160px)`, separated by 1px `--rule` lines.
- Hero: statement in columns 1–7, work shelf in columns 7–13, overlapping one
  column so the shelf sits slightly proud of the text.
- Case studies alternate: screenshot columns 1–7 with text 8–12, then text 1–5
  with screenshot 6–12. Open layouts, no card borders around whole rows.
- Mobile: single column; shelf becomes a stacked pair; navigation becomes an
  accessible disclosure menu.

```
┌──────────────────────────────────────────────────────────┐
│ Fariz Alwasi            Work  About  Contact   email ↗   │
├──────────────────────────────────────────────────────────┤
│                                                          │
│  Web developer, Indonesia                                │
│                                                          │
│  I build calm, reliable        ┌──────────────────┐      │
│  websites for small            │  DKM screenshot  │      │
│  organizations.                │                  │      │
│                                └──────────────────┘      │
│  Currently studying and          ┌─────────────────┐     │
│  taking on freelance work.       │ Little Blueming │     │
│                                  └─────────────────┘     │
│  See the work ↓                                          │
├──────────────────────────────────────────────────────────┤
│  Selected work                                           │
│                                                          │
│  ┌────────────────────────┐   DKM Ayatul Muthmainnah    │
│  │                        │   Zakat and school fees      │
│  │   large screenshot     │   for a neighborhood mosque  │
│  │                        │   Role · Stack · Year        │
│  └────────────────────────┘   Visit site ↗               │
│                                                          │
│  Little Blueming          ┌────────────────────────┐     │
│  A florist catalog...     │                        │     │
│  Visit site ↗             │   large screenshot     │     │
│                           └────────────────────────┘     │
├──────────────────────────────────────────────────────────┤
│  About                                                   │
│  Short bio + portrait     Capabilities (typographic)     │
├──────────────────────────────────────────────────────────┤
│  Have a project?                                         │
│  farizalwasi24@gmail.com                                 │
│  GitHub  Instagram  LinkedIn                             │
├──────────────────────────────────────────────────────────┤
│  © 2026 Fariz Alwasi        Built with Next.js           │
└──────────────────────────────────────────────────────────┘
```

### Principles

1. The work is the ornament. No gradients, glows, particles, or 3D.
2. Colour comes from the products, not from a generic accent.
3. Hierarchy comes from scale and space, not from boxes and borders.
4. Motion shows arrival or state change, never ambience.
5. Every claim is one we can defend.

## Page content

**Navigation.** Wordmark "Fariz Alwasi" links home. Links: Work, About, Contact.
A separate email link at the right. Sticky, paper background at 90% opacity with
a hairline that appears once the page scrolls.

**Hero.** Small line: "Web developer, Indonesia". Display statement: "I build
calm, reliable websites for small organizations." Support line: "I'm Fariz
Alwasi. I'm studying, and I take on freelance builds with Next.js, React, and
Tailwind." Primary link: "See the work". Secondary: email address as a link.

The work shelf shows the two real screenshots, one large and one smaller and
offset, each in a thin browser frame with a URL pill (no traffic-light dots).

**Selected work.** Two case studies, each with: project name, one-line summary,
a short paragraph covering the problem and the approach, a meta line
("Solo build · Next.js, React, Tailwind CSS · 2025"), a "Visit site" link, and
a large screenshot. No "Coming soon" cards.

- DKM Ayatul Muthmainnah. Zakat, infaq, and school fee payments for a
  neighborhood mosque. The work replaces paper records and manual SPP
  collection with a Next.js app: zakat calculator, payment records, and SPP
  billing. Solo build, 2025. Stack: Next.js, React, Tailwind CSS, MySQL.
- Little Blueming. A florist catalog that ends in WhatsApp. The work replaces
  ad-hoc DM ordering with a lightweight catalog and a custom bouquet request
  flow. Solo build, 2025. Stack: Next.js, React, Tailwind CSS.

**About.** Two short paragraphs in first person: what he builds, how he works,
what he is learning. Small square portrait, 112px, treated with a subtle
forest duotone so the casual photo reads as intentional. Capabilities as a
typographic list, not icon cards: Frontend (React, Next.js, Tailwind), Data
(MySQL, API routes), Delivery (Git, Vercel).

**Contact.** Serif line: "Have a project, or a role to fill?" Email as the
primary action, then GitHub, Instagram, LinkedIn as text links.

**Footer.** "© 2026 Fariz Alwasi" and "Built with Next.js and Tailwind CSS".

Metadata: title "Fariz Alwasi, Web Developer"; a one-sentence description; a
social image only once a production URL exists, built from a project screenshot
at 1200×630.

## Motion

- One page-load sequence, 700ms, 80ms stagger: hero line, statement, support
  line, and shelf settle upward 12px while fading in. Runs once.
- Work shelf: hovering or focusing a project link raises that screenshot 8px
  and darkens its frame; the other dims to 70%. Pointer-fine only.
- Links: underline draws left to right, 200ms.
- Screenshots: scale to 1.02 on hover, 400ms.
- No section-by-section fade-ups, no ambient loops, no typewriter.
- `prefers-reduced-motion`: transforms removed, opacity changes instant.

## Technical decisions

- Install dependencies, then read the relevant guides in
  `node_modules/next/dist/docs/` before writing code, per `AGENTS.md`.
- Fonts via `next/font/google`: `Instrument_Serif` and `Instrument_Sans`,
  exposed as CSS variables and mapped in Tailwind v4 `@theme`.
- Rewrite `src/app/globals.css` around the token table above. Remove the
  dark-mode media query and the Arial body rule.
- Move components to `src/components/` (`sections/`, `ui/`) and content to
  `src/lib/content.js`, updating imports. The existing `moleculs`/`atoms`
  folders and their typo go away with the components they held.
- Delete `SideRays`, `TextType`, `ProfilCard`, and their CSS. Remove `ogl`,
  `gsap`, and `three` from dependencies once confirmed unused. Keep `motion`
  and `lucide-react`.
- Remove the Font Awesome CDN link from the layout; use lucide icons for the
  three or four icons the page needs, or none at all.
- Client components only where interaction requires them: the work shelf and
  the mobile navigation. Everything else stays a server component.
- Images via `next/image` with explicit `sizes`; screenshots keep their aspect
  ratio to avoid layout shift.
- Re-capture both project screenshots from the live sites before building, at
  2× the case-study slot, in a clean page state with no seasonal banners, at a
  full browser viewport. Crop the DKM capture so the benefits list is not cut.
  Save them under `public/work/`; the new files define the case-study aspect
  ratios.
- No production domain yet. Read `NEXT_PUBLIC_SITE_URL` for `metadataBase` with
  `http://localhost:3000` as the development fallback, and emit the social image
  only when the variable is set.
- Delete the unused stats data (`MyProject`), the `LogoInCard` list, and the
  placeholder project entries. Rebuild the content module around the real
  projects, navigation, and social links.
- Add a skip link, semantic landmarks, `focus-visible` rings in forest, and
  alt text that describes each screenshot.

## Success criteria

- At 1440px, 1024px, and 390px the page reads as a composed studio site with no
  overflow, no clipped type, and no placeholder content.
- `npm run build` succeeds; no console errors; images sized to avoid layout
  shift.
- Keyboard only: skip link works, focus is always visible, the mobile menu opens
  and closes, all links reachable.
- Reduced motion removes all movement.
- Screenshots are sharp at 2× and show no seasonal or clipped content.
- Every claim on the page is true and every link resolves.
- A first-time visitor can name both projects and find the email within ten
  seconds.

## What is left to the builder

Exact copy edits, spacing values, breakpoint choices, animation easing and
timing, the precise duotone treatment of the portrait, the browser-frame
chrome, and the decision to keep or drop the portrait if it does not sit well
at small size.

## Content facts

Both projects are solo builds shipped in 2025, confirmed by Fariz. The case
studies use that meta line.

The current hero claims eight years and seniority while the profile card says
"Mahasiswa Aktif". This design removes both claims and positions Fariz as a web
developer with two shipped products, which is defensible from the project
evidence. If the eight-year claim is real, the hero copy can be strengthened,
but it is not assumed.
