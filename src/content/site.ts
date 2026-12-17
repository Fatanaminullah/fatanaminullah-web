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
  now: "Right now I build for AiYO, a community app company in Jakarta, and for Weaver, a French product agency, alongside independent clients in loyalty, e-commerce and logistics.",
};

export type Project = {
  slug: string;
  name: string;
  context: string;
  kind: string;
  status?: string;
  summary: string;
  built: string;
  stack: string[];
  link?: { href: string; label: string };
};

export const projects: Project[] = [
  {
    slug: "plick",
    name: "Plick",
    context: "Weaver",
    kind: "B2B SaaS for sports clubs",
    status: "In client production since Nov 2026",
    summary:
      "Clubs plan weekly schedules, assign coaches by availability, skills and certifications, and track hours and costs in real time.",
    built: "Built from MVP through V3, from French specifications and client acceptance rounds.",
    stack: ["Next.js", "TypeScript", "Supabase", "Brevo"],
    link: { href: "https://tikliq.fr", label: "tikliq.fr" },
  },
  {
    slug: "sushiro",
    name: "Sushiro Loyalty",
    context: "Independent",
    kind: "Loyalty platform for a restaurant chain",
    status: "Live since Sep 2026",
    summary:
      "Points, tiers, vouchers, transfers and receipt QR earning for Sushiro's restaurants in Indonesia.",
    built: "Built the Go API with a locked point ledger, the Laravel admin CMS and the Mailjet CRM sync.",
    stack: ["Go", "Gin", "sqlc", "Redis", "Laravel 12", "Mailjet"],
    link: { href: "https://sushiropoints.co.id", label: "sushiropoints.co.id" },
  },
  {
    slug: "streamline",
    name: "Streamline Cargo",
    context: "Independent",
    kind: "Cargo operations system",
    status: "Live since Jun 2026",
    summary:
      "A legacy PHP cargo system rebuilt with multi-role dashboards, shipment tracking, barcode scanning and Google Maps.",
    built: "Rebuilt it, then kept it running under a maintenance contract, including the Next.js 16 and PostgreSQL 17 upgrades.",
    stack: ["Next.js", "Supabase", "PostgreSQL", "Google Maps"],
    link: { href: "https://www.streamlinecargo.id", label: "streamlinecargo.id" },
  },
  {
    slug: "greenland",
    name: "Greenland Society Club",
    context: "AiYO",
    kind: "Event ticketing inside a community app",
    status: "In production",
    summary:
      "Ticketing for Greenland, a white-label AiYO community app: a booking microsite embedded in the app, paid through AiYO's payment gateway.",
    built: "Built the microsite and the admin back office: events, quotas, ticket codes, payment methods, sales reports with CSV export and staff roles.",
    stack: ["React 19", "Hono", "Bun", "Prisma", "PostgreSQL"],
  },
  {
    slug: "hice",
    name: "HICE Gaming",
    context: "Independent",
    kind: "Headless e-commerce with loyalty",
    summary:
      "A headless Shopify store with its own loyalty engine: online and in-store points through Jubelio POS webhooks, and member barcodes.",
    built: "Led a three-person team through the build.",
    stack: ["Shopify Hydrogen", "Jubelio POS", "Webhooks"],
    link: { href: "https://hicegaming.com", label: "hicegaming.com" },
  },
  {
    slug: "bodypack",
    name: "Bodypack",
    context: "Antikode",
    kind: "Headless storefront for a bags and apparel brand",
    summary:
      "Bodypack Indonesia's Shopify Hydrogen storefront, deployed to Shopify Oxygen through GitHub Actions.",
    built: "Primary developer and project owner; delivered the Braze push notification and analytics integration before handing the project over.",
    stack: ["Shopify Hydrogen", "Remix", "Tailwind CSS", "GSAP", "Braze"],
    link: { href: "https://www.bodypack.com", label: "bodypack.com" },
  },
  {
    slug: "pocari",
    name: "Pocari Sweat",
    context: "Antikode",
    kind: "Brand website",
    summary: "A brand site built around heavy scroll animation and real-time physics.",
    built: "Frontend development during my time at Antikode.",
    stack: ["Next.js", "GSAP", "Three.js", "Matter.js"],
    link: { href: "https://www.pocarisweat.id", label: "pocarisweat.id" },
  },
];

export type Place = {
  name: string;
  what: string;
  role?: string;
  period?: string;
  highlight?: boolean;
  detail: string;
};

export const now: Place[] = [
  {
    name: "AiYO",
    what: "Community app company, Jakarta",
    detail:
      "Live products across AiYO's partner ecosystem: database migrations, APIs, back offices, mobile apps and production releases, deployed on Dokploy and Cloudflare Pages.",
  },
  {
    name: "Weaver",
    what: "French product agency, remote with a French team",
    highlight: true,
    detail:
      "Product work for French clients in Next.js and Supabase (Postgres, Auth, RLS, Realtime), from French specifications through client acceptance rounds and PR-based releases. Shipped Plick, a B2B SaaS now in client production, and built For'Expert, a training management platform with an LMS connector, automated quotes, agreements and certificates, and e-signature gating.",
  },
  {
    name: "Independent",
    what: "Since 2020",
    detail:
      "Client projects end to end: requirements, estimates, delivery and maintenance, bringing in freelance developers and designers when a project needs more hands.",
  },
];

export const before: Place[] = [
  {
    name: "Antikode",
    what: "Digital agency",
    role: "Senior Frontend Developer, then Frontend Developer",
    period: "2021 to 2026",
    detail:
      "Shared leadership of the frontend division and mentored four developers. Built sites across 30+ client projects, including Cinema XXI, Tokio Marine, Peruri and Karafuru.",
  },
  {
    name: "Emporia Digital",
    what: "Fintech products",
    role: "Frontend Developer",
    period: "2020 to 2021",
    detail:
      "Three React Native apps and an admin dashboard; set up GitLab CI/CD and the React template every new project started from.",
  },
  {
    name: "Anabatic Technologies",
    what: "Banking software",
    role: "Frontend Developer",
    period: "2019 to 2020",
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
