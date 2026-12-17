# Portfolio revamp plan (draft for Fatan's review)

Branch: `feat/revamp` (from `origin/development`). Nothing here is implemented yet.
Source of truth for content: `FATAN.HQ/Personal/career/CV/CV Fatan Aminullah.html`.

## 1. Positioning

**Fatan Aminullah, Senior Fullstack Developer, Jakarta.**
One line under the name, taken from the CV summary:
"7 years shipping web and mobile products end to end, from database schema and APIs to interfaces and production releases. Currently building for AiYO, Weaver and independent clients."

Every claim on the page must be traceable to the CV. No metric appears unless Fatan can point to its source.

## 2. What the review found (short)

The current site is a template look (parchment + Fraunces italics + mono labels + coordinates + grain) with real names dropped in, and the facts are wrong:
- Invented metrics: "LCP 3.8s to 1.1s", "bounce -34%", "Checkout conversion +18%", "99/100 Lighthouse a11y", "Awwwards Sites of the Day nomination", "40k+ stamps", "12-page relaunch in 6 weeks", "30+ projects / 4 devs" counters.
- Stale facts: Antikode shown as current, "Available Q2 '26", title "Frontend · Engineering · Analysis", "six years", "A SYSTEM ANALYST" in the rotating subtitle.
- Works section shows SVG icons, not the work; CTA prints a literal `&nearr;`.
- Mobile: page is 760px wide at a 390px viewport (horizontal pan), no nav under 900px, contact pills hide the handles.
- A11y: `cursor: none` on body, no focus styles, cards are clickable `<article>`s, dialog without role or focus trap, muted text at about 2.6:1 contrast, reduced motion ignored.
- Dead weight: tweaks panel is unreachable, `three`, `@react-three/*`, `gsap`, `@gsap/react`, `framer-motion`, `lenis` are installed but never imported.

## 3. Keep / cut / rebuild

**Keep**
- Next.js 16 app, CSS Modules, the token approach in `globals.css` (values will change).
- Portrait `public/profile.png`.
- The big-name hero idea (name at display size next to the portrait). It is the one part with presence.
- Real client names and live URLs.

**Cut**
- Custom cursor, tweaks panel, paper grain, vignette, coordinate ring/ticks/meridian, "Fig. 01" caption.
- Marquee ticker, colophon (stack/type/studio), "v2.0 Earth edition", "Crafted in Jakarta", all filler lines.
- Mono uppercase section labels "(About) / 02", "FILE No.", barcode, "Shipped" stamp, kicker numbers.
- Serif italic accent words, rotating shuffle subtitle.
- Scroll reveals (`reveal-init.tsx`, `.reveal-*`).
- Works folder/peek/dialog carousel and its keyboard hijack.
- Every invented metric. Read.cv link.
- Unused deps: `three`, `@react-three/fiber`, `@react-three/drei`, `gsap`, `@gsap/react`, `framer-motion`, `lenis`. JetBrains Mono, and Fraunces unless kept for the name only (see type).

**Rebuild**
- Content as one typed data file (`src/content/*.ts`) taken from the CV, so copy lives in one place.
- Nav, hero, selected work, experience, skills, contact.
- Metadata: title "Fatan Aminullah, Senior Fullstack Developer", description from the CV summary; port the OG/Twitter image from `main` (eb86fce) and the CV PDF (`public/cv-fatan-aminullah.pdf`, bb0b842).

## 4. Sections

1. **Header** (sticky, visible on mobile): name left; Work, Experience, Contact, "CV (PDF)" right. Mobile: same links in one row or a simple menu, no hidden nav.
2. **Hero**: portrait + name + "Senior Fullstack Developer, Jakarta" + the one-line summary + availability line (wording from Fatan) + two actions: Email me, Download CV.
3. **Selected work** (6, real only, no Wings Marketing Tools):
   - Plick (tikliq), Weaver: B2B SaaS for sports clubs, scheduling, coach assignment, hours and cost tracking. MVP to V3, in client production since Nov 2026. Next.js, Supabase.
   - Sushiro Loyalty, independent: points, tiers, vouchers, receipt QR earning. Go API (Gin, sqlc, Redis, locked point ledger) + Laravel 12 admin. Live since Sep 2026. sushiropoints.co.id
   - Streamline Cargo, independent: legacy PHP cargo system rebuilt in Next.js + Supabase, shipment tracking, barcode scanning. Live since Jun 2026. streamlinecargo.id
   - Rumah Duka Boen Tek Bio, AiYO: funeral home operations in daily use; vendor rotation with row locking, moved to an Express API with 258 tests. React, Supabase.
   - HICE Gaming, independent: headless Shopify Hydrogen store with custom loyalty engine via Jubelio POS webhooks, led a 3-person team. hicegaming.com
   - Pocari Sweat, Antikode: brand site with heavy scroll animation and physics. Next.js, GSAP, Three.js, Matter.js.
   Each card: name, client/context, one line of what Fatan built, stack, year, live link when public, and a real screenshot (we capture public sites; back-office products need a sanitised screenshot or a text-only card). All facts visible without clicking.
   Alternates if any are off-limits: SoulMed, Greenland Society Club, Kaptrain, DCMS (Sunpride), BISMA 2.0, Cinema XXI, Peruri, Bodypack.
4. **Experience**: AiYO (Aug 2026 to now), Weaver (Jun 2026 to now), Independent (2020 to now), Antikode (Senior Frontend Jul 2024 to May 2026; Frontend Aug 2021 to Jul 2024), earlier roles (Emporia Digital, Anabatic) condensed to one line each. Two or three CV bullets per role, no more.
5. **Skills**: the four CV groups (frontend and mobile, backend and data, infra and integrations, practices) as plain lists.
6. **Contact**: email (fatan.aminullah.j@gmail.com), LinkedIn `in/fatan-aminullah` (the current link on development is wrong), GitHub, CV PDF. Footer: name and year only.

No About section of its own: the summary in the hero does that job.

## 5. Type, colour, motion

- **Type**: one sans family for everything (for example Schibsted Grotesk or Hanken Grotesk, self-hosted via `next/font`), two weights. Name set large and tight; body 17 to 18px; labels in normal case, not mono caps. Tabular figures for dates. Minimum 14px for any text.
- **Colour**: neutral off-white (not cream) and near-black ink, one accent used only for links and focus rings. All text at least 4.5:1. Dark mode from `prefers-color-scheme` only, no switcher.
- **Motion**: none on scroll. 150 to 200ms hover and focus transitions on links and cards; nothing else. Respect `prefers-reduced-motion`.
- **Layout**: one content column with a wider grid for the work cards; no horizontal overflow at 360px; real `:focus-visible` styles; semantic headings h1 then h2 then h3.

## 6. Time estimate

Real (us), elapsed:
- Content file from CV + metadata/OG/CV PDF port: 30 min
- New tokens, type, header, hero: 60 to 90 min
- Selected work incl. capturing screenshots of public sites: 60 to 90 min
- Experience, skills, contact, footer: 45 min
- Remove deps and dead code, a11y and mobile pass, one browser screenshot round, build: 45 to 60 min
- **Total: about 4 to 5.5 hours**, plus waiting time on the open questions below and on any screenshots of private back offices.

## 7. Open questions for Fatan

1. **Weaver on a public page**: the CV lists Weaver, but the job-hunt cover story says "fulltime freelancer since May 2026" and not to mention Weaver to recruiters. Show Weaver by name, describe it as "French SaaS product agency", or leave it off?
2. **Client names and screenshots**: OK to name and show Plick (tikliq), Boen Tek Bio, Sushiro, Streamline Cargo, HICE? Any under NDA? For back offices, sanitised screenshots or text-only cards?
3. **Availability line**: what should it say (open to roles, freelance projects, both, from when)?
4. **Sans family**: pick one, or should I propose two options rendered side by side?
5. **Release**: once approved and built, merge `feat/revamp` into `main` (replacing the coming-soon page) or into `development` first?
