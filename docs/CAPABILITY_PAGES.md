# Capability pages ("What I build")

Status: built 20 to 22 Dec 2026 on `feat/capability-pages`, PR to main for a preview. Not merged.

## Built (20 Dec 2026)
- Home: "What I build" section between Work and Experience (`components/services.tsx`), on the sand band.
- Pages: `/build/loyalty`, `/build/ecommerce`, `/build/ecommerce-loyalty`, `/build/company-profile`,
  `/build/anything` ("Anything else?", the whatever-you-need service, always last; replaced /build/team-workflow on 22 Dec)
  (`app/build/[slug]`), each with its own title, description, canonical, share image, Service and FAQ
  structured data, and an entry in sitemap.xml.
- Demos in `components/demos/` with made-up brands (Rindang Coffee, Kala Goods, Mantra Hobby, Teras Lembah,
  and for Anything else?: Rangka Furniture, Studio Gerak, Kala Goods, Rindang Coffee). Real stock photos in
  `public/demos/`, sources and licences in `docs/ASSETS.md`.
- `components/demos/stage.tsx` wraps every demo: on phones it fits the demo to the visible height, opens
  the step guide as a sheet and offers full screen.
- The whatever-you-need service is "Anything else?" (Fatan, 22 Dec), h1 "Tell me what you need. I'll build it."
  It stays last in `capabilities`. Name and slug live in one place: `CUSTOM_SERVICE` in `content/build/en.ts`.
- Each page opens with the visitor's problem (`problem`, the h1), then the answer (`promise`).
- Copy lives in `content/build/en.ts`. To add Indonesian: write `content/build/id.ts` with the same exports,
  add "id" to `locales` and to `dictionaries` in `content/build/index.ts`, then add an `/id` route.
  `buildPath()` already returns `/id/build/<slug>` for other locales; add `alternates.languages` then.
- Proof numbers: client business numbers were removed on Fatan's call (22 Dec). Only HICE's public
  product and channel counts and Streamline's build time remain. Sushiro: member-visible features only.
- Izzy: entry in `content/site.ts` with `draft: true` and placeholder phones. Hidden from the work reel and
  the loyalty page until screenshots arrive. Preview with `NEXT_PUBLIC_SHOW_DRAFTS=1 npm run dev`.

## Answers from Fatan (20 Dec 2026)
- No prices: timelines and a "let's talk" email only.
- English only for now, structured for Indonesian later.
- Timelines: from 6 weeks (loyalty, e-commerce, e-commerce + loyalty), from 3 weeks (company profile).
- Izzy screenshots: Fatan provides later.

## Goal
A section between Work and Experience with four cards. Each opens its own page that Fatan can send
to a prospect. Audience: **clients (Studio leads)**, not recruiters.

## Pages
| Page | URL | Demo (fictional brand, fictional data) | Proof projects |
|---|---|---|---|
| Loyalty system | /build/loyalty | Phone app: scan a receipt to earn points, tier bar fills, redeem a voucher with a QR code, PIN-gated point transfer | Sushiro, Izzy Social Club |
| E-commerce | /build/ecommerce | Product grid, filter, add to cart, checkout summary | Bodypack |
| E-commerce + loyalty | /build/ecommerce-loyalty | Cart with points slider for a discount, earn preview, an in-store purchase updating the same balance | HICE Gaming |
| Company profile | /build/company-profile | Small CMS panel: edit text and images, the site updates live; switch between a few looks | Streamline Cargo, Pocari Sweat |

Not Greenland (Fatan: leave it out of the loyalty page).

## Each page, top to bottom
1. One-line promise
2. Interactive demo
3. What you get: customer app, admin back office, integrations (payment, POS, WhatsApp)
4. How it fits together (simple diagram)
5. Real projects as proof
6. Typical timeline and steps
7. Contact call to action

## Open questions (answered 20 Dec 2026, see above)
- Prices: "starting from" or only timelines and "let's talk"?
- Language: English, Indonesian, or both with a toggle?
- Timelines per page. Default if not given: from 6 weeks (loyalty, e-commerce, e-commerce + loyalty),
  from 3 weeks (company profile). Streamline took about 7 weeks from kickoff to deploy.

## Also pending: Izzy Social Club in Selected Work
Fatan wants Izzy added to the work reel as a loyalty project. Facts from the vault
(Antikode/Projects/Project - Izzy Loyalty.md):
- Summary: mobile-first loyalty app for Izzy Social Club in Jakarta: OTP and PIN sign-in, member tiers,
  points history, a rewards marketplace with QR claims, seasonal campaigns with raffles.
- Built: original developer of the member app, first build 2024 through the OTP flow and rewards rework in 2026.
- Stack: Next.js, TypeScript, TanStack Query, Zustand, Sentry. Link: loyalty.izzysocialclub.com.
- Blocker: only the sign-up screen is public and the repo is not on this Mac. Needs 2-3 screenshots
  from Fatan's own member account (blur name and number). Show as phones, like Sushiro.

## Estimate (us)
About 6 to 8 hours for all four pages with demos.

## These pages are also the SEO plan (added 18 Dec 2026)
Fatan wants people searching for a service to find him. A home page with a meta description cannot
rank for service searches on its own; Google ranks pages whose content matches the query. So:
- One page per service (the four above), each with its own title, description and plenty of real text:
  what it does, features, process, timeline, proof projects.
- Indonesian versions, since local clients search in Indonesian, e.g. "jasa pembuatan aplikasi loyalty",
  "jasa pembuatan website toko online", "jasa pembuatan website company profile Jakarta".
- Optional: one page per project (/work/sushiro ...) as case studies, more pages for Google to index.
Outside the code (Fatan): Google Search Console (verify domain, submit sitemap.xml), Google Business
Profile, link the site from LinkedIn and GitHub, a "built by" credit link in client site footers
where clients allow it, and listings on freelance directories.
