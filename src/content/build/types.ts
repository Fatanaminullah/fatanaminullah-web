// Shape of the "What I build" service pages. One file per language
// (en.ts today); every string a visitor reads lives there, so an
// Indonesian file (id.ts) can be added later without touching components.

export const locales = ["en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export type DemoKind = "loyalty" | "ecommerce" | "ecommerce-loyalty" | "company-profile" | "custom";

export type Proof = {
  /** Slug of a project in content/site.ts; its name, kind and link come from there. */
  project: string;
  /** For a client named only here, not in the work reel: name only, no link,
   *  no logo, no details beyond the story line. */
  name?: string;
  /** What this project shows for this service, in one or two sentences. */
  story: string;
  /** Real numbers only, aggregates, no revenue. Leave empty when there are none. */
  facts: { value: string; label: string }[];
  /** Optional source note shown under the facts. */
  note?: string;
};

export type Capability = {
  slug: string;
  demo: DemoKind;
  /** Card on the home page. */
  card: { title: string; line: string };
  seo: { title: string; description: string };
  /** Short name used in breadcrumbs and the diagram. */
  name: string;
  /** The visitor's problem in their words: the page's h1. */
  problem: string;
  /** The answer to that problem, one line under the h1. */
  promise: string;
  intro: string;
  demo_caption: string;
  get: { title: string; items: string[] }[];
  /** How the parts connect. Left out on pages that should stay short. */
  fit?: {
    text: string;
    people: string[];
    core: string[];
    connected: string[];
  };
  proof: Proof[];
  timeline: { from: string; steps: { when: string; what: string; detail: string }[] };
  faq: { q: string; a: string }[];
  /** Subject line for the "let's talk" email. */
  subject: string;
};

export type BuildUi = {
  section_title: string;
  section_lede: string;
  card_cta: string;
  back: string;
  demo_title: string;
  demo_note: string;
  get_title: string;
  fit_title: string;
  fit_people: string;
  fit_core: string;
  fit_connected: string;
  proof_title: string;
  proof_lede: string;
  /** Used instead of proof_lede when a page shows no numbers. */
  proof_lede_plain: string;
  timeline_title: string;
  faq_title: string;
  cta_title: string;
  cta_lede: string;
  cta_button: string;
  others_title: string;
  visit: string;
};
