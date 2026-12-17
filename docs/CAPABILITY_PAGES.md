# Capability pages ("What I build") — parked for later

Status: planned 18 Dec 2026, not started. Fatan asked to save it for future development.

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

## Open questions for Fatan (unanswered)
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
