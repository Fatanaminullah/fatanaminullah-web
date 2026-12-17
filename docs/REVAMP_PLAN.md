# Portfolio revamp plan (revision 2, after Fatan's feedback 17 Dec 2026)

Branch: `feat/revamp` (from `origin/development`). Local only, not pushed or deployed. Merge target decided later.
Content source: `FATAN.HQ/Personal/career/CV/CV Fatan Aminullah.html`, the Greenland Society Club repo, and the vault's Bodypack handover. All copy lives in `src/content/site.ts`.

## Direction

An animated, scroll-driven site with a strong look, on a performance budget (mobile LCP under 2.5s, reduced-motion fallback). Readable and quick to scan for a recruiter: name, role, what he builds and how to reach him in the first screen; every project fact visible without clicking.

Cut as gimmicks: Ask AI panel, terminal, theme tweaks panel, custom cursor, fake coordinates, paper grain and vignette, marquee, colophon, mono labels, invented metrics.

## Decisions in force (updated 17 Dec 2026, 23:09, after the CV review)

- Consistent with the updated CV (23:07): AiYO named as the current role (Fullstack Developer); Weaver as "Internal Developer, fixed-term contract" with Weaver, a French SaaS agency, shown as the international client highlight (Plick shipped and in client production, For'Expert built); independent consulting as "Fullstack Developer, freelance, part-time alongside employment".
- Projects lead. Current roles carry no dates, so there is no dated timeline of current jobs. The only dates are past roles and project status lines, copied exactly from the CV.
- Rumah Duka stays out. Greenland Society Club and Bodypack are in.
- No relocation, Singapore or job-hunting line anywhere. Availability reads "Open to selected projects".
- Text cards and public live links only; no screenshots of private back offices.
- One typeface: Schibsted Grotesk.

## Structure as built

1. Header: name, Work, Experience (hidden under 560px), Contact, CV download. Turns dark over dark sections; tucks away while reading down, returns on scroll up.
2. Hero: big name, "Senior Fullstack Developer, Jakarta", CV summary line, current clients line, Email me and Download CV, availability, portrait.
3. Selected work (dark section): Plick, Sushiro Loyalty, Streamline Cargo, Greenland Society Club, HICE Gaming, Bodypack, Pocari Sweat. Rumah Duka removed. Desktop has a sticky project index that marks the project in view and jumps on click.
4. Where I work: AiYO, Weaver (highlight), independent consulting; Before: Antikode, Emporia Digital, Anabatic with CV dates; Tools in the CV's four groups.
5. Contact (dark): big email link, LinkedIn, GitHub, CV PDF.

## Type, colour, motion

- Schibsted Grotesk, weights 400 to 800, `display: optional` (protects LCP; on a slow first visit the fallback font stays for that page view).
- Paper #f2f1ed / ink #121211, night #121211 / moon #edece8, one accent (#c2311a on light, #ff7158 on dark). All text pairs pass 4.5:1.
- Motion thesis: the page changes room as you reach the work. Load: name lines rise from a mask, portrait unveils (CSS only, transform and clip-path, no opacity so LCP is not delayed). Scroll (GSAP ScrollTrigger, loaded lazily after hydration): hero exit parallax, work section opens from an inset rounded card to full bleed, each project draws its rule and lifts its header, index tracks the active project. Reduced motion: all scrubbed and entrance motion off, header no longer hides; state changes stay.

## Verified (production build, local)

- Lighthouse mobile (simulated throttling): performance 97 to 98, LCP 2.4 to 2.5s, TBT 50 to 90ms, CLS 0. Devtools-throttled run: LCP 1.6s. Accessibility, best practices and SEO 100 (first run).
- No horizontal overflow at 390px; no console errors; impeccable detector clean; eslint clean.

## Still open

- Merge target (`main` replaces the coming-soon page, or `development` first).
- Year labels on projects were left out where the CV has no year (HICE, Bodypack, Pocari).
- The CV PDF in `public/` is the 17 Dec 2026 (23:07) vault version and includes his phone number.
- Dates match the CV; LinkedIn could not be checked from here (login wall), so Fatan should confirm the LinkedIn dates match.
- OG image is generated (`src/app/opengraph-image.tsx`); the old "Coming soon" OG image was not carried over.
