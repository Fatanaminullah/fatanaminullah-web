// Every fact on the site lives here and comes from Fatan's CV
// (FATAN.HQ/Personal/career/CV) or the project's own repo / handover note.
// Do not add a number or claim that cannot be traced to one of those.

export const person = {
  name: "Fatan Aminullah",
  role: "Senior Fullstack Developer",
  city: "Jakarta, Indonesia",
  availability: "Open to selected projects",
  email: "fatan.aminullah.j@gmail.com",
  cv: "/cv-fatan-aminullah.pdf",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/fatan-aminullah/" },
    { label: "GitHub", href: "https://github.com/fatanaminullah" },
  ],
  summary:
    "Seven years of shipping web and mobile products end to end, from database schema and APIs to polished interfaces and production releases.",
  now: "Currently building SaaS and community products for clients in France and Indonesia, and consulting part-time on loyalty, e-commerce and logistics.",
};

export type Project = {
  slug: string;
  name: string;
  context: string;
  kind: string;
  status?: string;
  summary: string;
  built: string;
  /** Left out where the client does not want how it was built on the site. */
  stack?: string[];
  link?: { href: string; label: string };
  /** What the reel shows: a desktop screenshot in a browser frame, or phone
   *  screens for products that only exist on mobile. Files in public/previews.
   *  Greenland's screens come from the app's own mock mode, never real data. */
  media:
    | { kind: "browser"; src: string }
    | { kind: "phones"; srcs: [string, string, string] }
    | { kind: "placeholder"; label: string };
  /** Chapter colours, sampled from the product's own live site or brand scale. */
  color: { bg: string; ink: string; soft: string };
  /** Drafts are left out of the site (work reel and service pages) until
   *  their screens are ready. Set NEXT_PUBLIC_SHOW_DRAFTS=1 to preview them. */
  draft?: boolean;
};

export const projects: Project[] = [
  {
    slug: "plick",
    color: { bg: "#594ed2", ink: "#ffffff", soft: "#ebe9fb" },
    name: "Plick",
    context: "Weaver",
    kind: "B2B SaaS for sports clubs",
    status: "In client production since Nov 2026",
    summary:
      "Clubs plan weekly schedules, assign coaches by availability, skills and certifications, and track hours and costs in real time.",
    built: "Sole developer of app.tikliq.fr, from schema to screen: Postgres with row-level security per club, the assignment rules on availability, skills and certifications, and live hour counters.",
    stack: ["Next.js", "TypeScript", "Supabase", "Brevo"],
    link: { href: "https://tikliq.fr", label: "tikliq.fr" },
    media: { kind: "browser", src: "/previews/plick.jpg" },
  },
  {
    slug: "sushiro",
    color: { bg: "#ac2024", ink: "#ffffff", soft: "#f3d2d3" },
    name: "Sushiro Loyalty",
    context: "Independent",
    kind: "Loyalty platform for a restaurant chain",
    status: "In production since Sep 2026",
    summary:
      "The member app for Sushiro's restaurants in Indonesia: members scan their QR to earn points when they dine, find an outlet, and swap points for vouchers and Sushiro goods.",
    built: "Built the system behind the app and the admin the restaurant team uses to run the program.",
    link: { href: "https://sushiropoints.co.id", label: "sushiropoints.co.id" },
    media: { kind: "phones", srcs: ["/previews/sushiro-1.jpg", "/previews/sushiro-2.jpg", "/previews/sushiro-3.jpg"] },
  },
  {
    // DRAFT: waiting for 2 or 3 screenshots from Fatan's own member account
    // (name and number blurred). Then: put them in public/previews as
    // izzy-1.jpg..izzy-3.jpg, switch media to phones, sample the colour from
    // the app, and remove `draft`.
    slug: "izzy",
    draft: true,
    color: { bg: "#1c1c1c", ink: "#ffffff", soft: "#d6d6d6" },
    name: "Izzy Social Club",
    context: "Antikode",
    kind: "Loyalty app for a Jakarta social club",
    status: "In production",
    summary:
      "A mobile-first member app for Izzy Social Club in Jakarta: OTP and PIN sign-in, member tiers, points history, a rewards marketplace with QR claims and seasonal campaigns with raffles.",
    built: "Original developer of the member app, from the first build in 2024 through the OTP flow and the rewards rework in 2026.",
    stack: ["Next.js", "TypeScript", "TanStack Query", "Zustand", "Sentry"],
    link: { href: "https://loyalty.izzysocialclub.com", label: "loyalty.izzysocialclub.com" },
    media: { kind: "placeholder", label: "Member app screens coming soon" },
  },
  {
    slug: "streamline",
    color: { bg: "#025e99", ink: "#ffffff", soft: "#cfe3f0" },
    name: "Streamline Cargo",
    context: "Independent",
    kind: "Cargo operations system",
    status: "Live since Jun 2026",
    summary:
      "China-to-Indonesia cargo, moved off a legacy PHP system: a public site with shipment tracking, a shipping cost calculator and exchange rates, and dashboards for customers, admins, warehouse staff and drivers.",
    built: "Led it end to end, landing page included: the data model, access for five roles, barcode scanning for warehouse and drivers, and the migration of the old PHP database at go-live.",
    stack: ["Next.js", "Supabase", "PostgreSQL", "Google Maps"],
    link: { href: "https://www.streamlinecargo.id", label: "streamlinecargo.id" },
    media: { kind: "browser", src: "/previews/streamline.jpg" },
  },
  {
    slug: "greenland",
    color: { bg: "#9a3412", ink: "#ffffff", soft: "#f6d9c8" },
    name: "Greenland Society Club",
    context: "AiYO",
    kind: "Event ticketing inside a community app",
    status: "In production",
    summary:
      "Ticketing for Greenland, a white-label AiYO community app: a booking microsite embedded in the app, paid through AiYO's payment gateway.",
    built: "Built the microsite, the API and the admin back office: events, quotas, ticket codes, payments, sales reports with CSV export and staff roles.",
    stack: ["React 19", "Hono", "Bun", "Prisma", "PostgreSQL"],
    media: { kind: "phones", srcs: ["/previews/greenland-1.jpg", "/previews/greenland-2.jpg", "/previews/greenland-3.jpg"] },
  },
  {
    slug: "hice",
    color: { bg: "#1f2c52", ink: "#ffffff", soft: "#c9cfe0" },
    name: "HICE Gaming",
    context: "Independent",
    kind: "Headless e-commerce with loyalty",
    summary:
      "A headless Shopify store with its own loyalty engine: online and in-store points through Jubelio POS webhooks, and member barcodes.",
    built: "Led a three-person team from scope and estimates to release, and built the member barcodes and the in-store scanner.",
    stack: ["Shopify Hydrogen", "Jubelio POS", "Webhooks"],
    link: { href: "https://hicegaming.com", label: "hicegaming.com" },
    media: { kind: "browser", src: "/previews/hice.jpg" },
  },
  {
    slug: "bodypack",
    color: { bg: "#59070b", ink: "#ffffff", soft: "#e8c9ca" },
    name: "Bodypack",
    context: "Antikode",
    kind: "Headless storefront for a bags and apparel brand",
    summary:
      "Bodypack Indonesia's online store for bags and apparel: collections, search, member accounts and a store finder, in English and Indonesian.",
    built: "Main developer of the headless storefront, and integrated Braze for push notifications and customer analytics.",
    stack: ["Shopify Hydrogen", "Remix", "Tailwind CSS", "GSAP", "Braze"],
    link: { href: "https://www.bodypack.com", label: "bodypack.com" },
    media: { kind: "browser", src: "/previews/bodypack.jpg" },
  },
  {
    slug: "pocari",
    color: { bg: "#1ea3ea", ink: "#0d2e4d", soft: "#0d2e4d" },
    name: "Pocari Sweat",
    context: "Antikode",
    kind: "Brand website",
    summary: "The brand site for Pocari Sweat Indonesia, built around scroll-driven animation.",
    built: "Main frontend developer at Antikode, building the pages and their scroll sequences.",
    stack: ["Next.js", "GSAP", "Framer Motion", "Three.js", "Matter.js"],
    link: { href: "https://www.pocarisweat.id", label: "pocarisweat.id" },
    media: { kind: "browser", src: "/previews/pocari.jpg" },
  },
];

const showDrafts = process.env.NEXT_PUBLIC_SHOW_DRAFTS === "1";

/** Projects visitors can see: drafts stay out unless previewing. */
export const publishedProjects = projects.filter((p) => showDrafts || !p.draft);

export function findProject(slug: string) {
  return publishedProjects.find((p) => p.slug === slug);
}

export type Place = {
  name: string;
  role: string;
  what: string;
  period?: string;
  highlight?: boolean;
  detail: string;
};

// Current work. No dates here on purpose: the site leads with projects,
// not a dated job timeline. Role wording matches the CV exactly.
export const now: Place[] = [
  {
    name: "AiYO",
    role: "Fullstack Developer",
    what: "Community management app company, Jakarta, remote",
    detail:
      "Own several live products in AiYO's partner ecosystem across the full stack: database migrations, APIs, back offices, mobile apps and production releases, deployed on Dokploy and Cloudflare Pages.",
  },
  {
    name: "Weaver",
    role: "Internal Developer, fixed-term contract",
    what: "French SaaS agency, remote with a French team",
    highlight: true,
    detail:
      "French client products in Next.js, TypeScript and Supabase (Postgres, Auth, RLS, Realtime), from French specifications through client acceptance rounds and PR-based releases. Shipped Plick, a B2B SaaS now in client production, and built For'Expert, a training management platform with an LMS connector, automated quotes, agreements and certificates, and e-signature gating.",
  },
  {
    name: "Independent consulting",
    role: "Fullstack Developer, freelance, part-time alongside employment",
    what: "Loyalty, e-commerce, logistics and document systems",
    detail:
      "Client projects end to end: requirements, estimates, delivery and maintenance, bringing in freelance developers and designers when a project needs more hands.",
  },
];

// Dates copied exactly from the CV. Keep them in step with LinkedIn.
export const before: Place[] = [
  {
    name: "Antikode",
    role: "Senior Frontend Developer (Jul 2024 \u2013 May 2026), Frontend Developer (Aug 2021 \u2013 Jul 2024)",
    what: "Digital agency, Tangerang Selatan",
    period: "Aug 2021 \u2013 May 2026",
    detail:
      "Shared leadership of the frontend division and mentored four frontend developers. Built websites across 30+ client projects, including Cinema XXI, Tokio Marine, Peruri and Karafuru.",
  },
  {
    name: "Emporia Digital",
    role: "Frontend Developer",
    what: "Tangerang Selatan",
    period: "Aug 2020 \u2013 Aug 2021",
    detail:
      "Three React Native apps and an admin dashboard; set up GitLab CI/CD and the React template every new project started from.",
  },
  {
    name: "Anabatic Technologies",
    role: "Frontend Developer",
    what: "Tangerang Selatan",
    period: "Jul 2019 \u2013 Aug 2020",
    detail: "Six projects in a year: mobile banking, mobile agent apps and admin dashboards in React Native and React.",
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Frontend and mobile",
    items: ["TypeScript", "Next.js", "React", "Remix", "Vue", "Nuxt", "Tailwind CSS", "TanStack Query", "GSAP", "Three.js", "React Native", "Capacitor", "Shopify Hydrogen"],
  },
  {
    group: "Backend and data",
    items: ["Node.js", "Express", "Hono", "Bun", "NestJS", "Laravel", "Go (Gin, sqlc)", "PostgreSQL", "Supabase", "MySQL", "Redis", "Drizzle", "Prisma"],
  },
  {
    group: "Infra and integrations",
    items: ["Docker", "Dokploy", "Vercel", "Cloudflare Pages", "GitHub Actions", "GitLab CI/CD", "Stripe", "Brevo", "Mailjet", "Shopify", "Payment gateways"],
  },
  {
    group: "How I work",
    items: ["Product ownership", "PRDs", "Code review", "Testing and CI", "Releases with migrations and rollback plans", "AI-assisted development", "Remote, async"],
  },
];
