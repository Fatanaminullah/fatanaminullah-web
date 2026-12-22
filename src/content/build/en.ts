import type { BuildUi, Capability } from "./types";

/** Name and address of the "whatever you need" service, kept in one place:
 *  change it here and every card, breadcrumb, link and share image follows. */
export const CUSTOM_SERVICE = { name: "Anything else?", slug: "anything" } as const;

// English copy for the "What I build" pages. Audience: business owners who
// may hire Fatan's studio, not recruiters. No prices; timelines only.
// Client business numbers (orders, points, accounts, shipments, stock match,
// deploys) were taken off on Fatan's call (22 Dec 2026). Left: HICE's public
// product count and channel count, and Streamline's build time.
// Sushiro: what members see in the public app only, never how it was built.
// Do not add a number that cannot be traced to those notes or the CV.
// Writing rule: no em dashes.

export const ui: BuildUi = {
  section_title: "What I build",
  section_lede:
    "The problems I am asked to solve most. Each page has a working demo, what you get, and the real projects behind it.",
  card_cta: "See how it works",
  back: "All services",
  demo_title: "Try it",
  demo_note: "A working demo with a made-up brand and made-up data. Nothing you do here is saved.",
  get_title: "What you get",
  fit_title: "How it fits together",
  fit_people: "Who uses it",
  fit_core: "Your system",
  fit_connected: "Connected to",
  proof_title: "Built before",
  proof_lede: "Live products I built or led. Numbers are from the production systems.",
  proof_lede_plain: "Projects I built or led.",
  timeline_title: "How long it takes",
  faq_title: "Questions people ask",
  cta_title: "Let's talk about yours",
  cta_lede:
    "Tell me what is not working today and when you want it fixed. I reply with questions and a plan.",
  cta_button: "Email me",
  others_title: "Other things I build",
  visit: "Visit",
};

export const capabilities: Capability[] = [
  {
    slug: "loyalty",
    demo: "loyalty",
    card: {
      title: "Loyalty program",
      line: "Points, tiers and vouchers in an app your members actually open.",
    },
    seo: {
      title: "Loyalty program app development in Jakarta | Fatan Aminullah",
      description:
        "A custom loyalty app and back office for restaurants, cafes and retail in Indonesia: points from receipts, member tiers, vouchers with QR codes and point transfers. From 6 weeks.",
    },
    name: "Loyalty program",
    problem: "Customers come once, and you have no way to bring them back.",
    promise: "A loyalty program your members use every visit.",
    intro:
      "You do not know who your regulars are, and a paper stamp card tells you nothing. With your own program, members earn points from their receipt, move up tiers and redeem vouchers at the counter with a QR code. Your team runs the rules, rewards and campaigns from a back office, without asking a developer. It is your own app and your own data, not a rented template, so the program can follow how your business actually works.",
    demo_caption:
      "Join with a phone number, earn points by scanning a receipt, then redeem a reward and let the cashier scan it. Every step works, including the errors.",
    get: [
      {
        title: "Member app",
        items: [
          "Sign up and sign in with a phone number and OTP, then a PIN",
          "Points balance, tier progress and full points history",
          "Earn by scanning the QR code on a receipt",
          "Rewards catalogue with vouchers claimed by QR at the counter",
          "Point transfers between members, protected by a PIN",
          "Works in the browser on any phone, installable to the home screen",
        ],
      },
      {
        title: "Back office",
        items: [
          "Members, tiers and point rules you can change yourself",
          "Rewards, voucher stock and expiry dates",
          "Campaigns: double points, birthday rewards, seasonal raffles",
          "Manual point adjustments with a reason, kept in an audit log",
          "Reports and CSV export for your marketing team",
          "Staff roles, so a cashier cannot do what a manager can",
        ],
      },
      {
        title: "Integrations",
        items: [
          "Your POS or receipt system, so purchases turn into points",
          "Email and CRM sync for newsletters and segments",
          "WhatsApp or SMS for OTP and notifications",
          "Payment gateway if members can buy vouchers or top up",
        ],
      },
    ],
    fit: {
      text:
        "Every point lives in one ledger that only moves inside a database transaction, so the same receipt cannot be claimed twice and a transfer cannot spend points that are already gone. The member app and the back office read the same ledger, which means what the cashier sees and what the member sees always agree.",
      people: ["Members on their phone", "Cashiers at the counter", "Your marketing team"],
      core: ["Member app", "API with a locked points ledger", "Back office", "Database"],
      connected: ["POS or receipts", "Email and CRM", "WhatsApp or SMS", "Payment gateway"],
    },
    proof: [
      {
        project: "sushiro",
        story:
          "Sushiro's member app in Indonesia: members scan their QR to earn points when they dine, find an outlet, and swap points for vouchers and Sushiro goods. I built the system behind the app and the admin the restaurant team runs the program from.",
        facts: [],
      },
      {
        project: "izzy",
        story:
          "Member app for Izzy Social Club in Jakarta: OTP and PIN sign-in, member tiers, points history, a rewards marketplace with QR claims and seasonal campaigns with raffles. I am the original developer, from the first build in 2024 to the rewards rework in 2026.",
        facts: [],
      },
      {
        project: "hice",
        story:
          "A loyalty program built into an online store, where purchases in the physical store earn points automatically through the POS.",
        facts: [],
      },
    ],
    timeline: {
      from: "From 6 weeks",
      steps: [
        {
          when: "Week 1",
          what: "Rules and screens",
          detail: "We write down how points, tiers and rewards work, and sketch every screen before any code.",
        },
        {
          when: "Weeks 2 to 5",
          what: "Build",
          detail: "Member app, back office and integrations, with a staging link you can try every week.",
        },
        {
          when: "Week 6",
          what: "Test and launch",
          detail: "Your staff tests at the counter, existing members are imported, and the app goes live.",
        },
        {
          when: "After launch",
          what: "Support",
          detail: "Fixes, new campaigns and new rewards, on a monthly plan if you want one.",
        },
      ],
    },
    faq: [
      {
        q: "Do my members need to download an app from the store?",
        a: "No. The app runs in the browser and can be added to the home screen, so members can join at the table by scanning a QR code. A store app can come later if you need push notifications from the stores.",
      },
      {
        q: "Can it work with the POS I already use?",
        a: "Usually yes. If your POS can send webhooks or print a QR code on the receipt, purchases can turn into points. I check this in the first week, before you commit to the full build.",
      },
      {
        q: "We already have members in another system. Can we move them?",
        a: "Yes. Members and their balances are imported before launch, and they sign in with the phone number they already use.",
      },
      {
        q: "Who owns the app and the data?",
        a: "You do. The code and the database are yours, hosted on your own accounts.",
      },
    ],
    subject: "Loyalty program",
  },
  {
    slug: "ecommerce",
    demo: "ecommerce",
    card: {
      title: "E-commerce store",
      line: "A fast online store that looks like your brand, not like a template.",
    },
    seo: {
      title: "E-commerce website development in Jakarta | Fatan Aminullah",
      description:
        "A custom online store for brands in Indonesia: headless Shopify or a fully custom build, local payments, stock synced with marketplaces and an admin your team can run. From 6 weeks.",
    },
    name: "E-commerce store",
    problem: "On the marketplaces, your brand looks like every other shop.",
    promise: "An online store that looks like your brand and sells like a marketplace.",
    intro:
      "Shoppers compare you on price next to a hundred other listings, and stock goes out of step between channels. Your own store puts the brand first: a storefront designed around your products, with search, filters, member accounts and checkout with local payment methods. Stock stays in step with Shopee, Tokopedia and your physical store, so you never sell what you do not have. Built headless on Shopify when you want its checkout and admin, or fully custom when your products need it.",
    demo_caption: "Search and filter, open a product, pick a colour and size, then check out with virtual account, QRIS or GoPay. Try the promo code HEMAT10.",
    get: [
      {
        title: "Storefront",
        items: [
          "Collections, search and filters that stay fast with hundreds of products",
          "Product pages with variants, size guides and stock per variant",
          "Cart and checkout with local payments: transfer, e-wallets and cards",
          "Member accounts with order history and saved addresses",
          "Store finder and pages for campaigns and lookbooks",
          "English and Indonesian when your customers need both",
        ],
      },
      {
        title: "Admin",
        items: [
          "Products, prices, discounts and stock in one place",
          "Orders, shipping labels and refunds",
          "Content pages your team edits without a developer",
          "Sales reports and customer exports",
        ],
      },
      {
        title: "Integrations",
        items: [
          "Marketplace and POS stock sync, for example through Jubelio",
          "Payment gateway and shipping rates",
          "Push notifications, email and customer analytics, for example Braze",
          "Search engine basics: clean URLs, product data and a sitemap",
        ],
      },
    ],
    fit: {
      text:
        "The storefront is a separate site that reads your catalogue from the shop system and sends customers to a trusted checkout. Stock comes from one source and flows out to every channel, so an item sold on Shopee also stops being for sale on the website.",
      people: ["Shoppers on phone and desktop", "Your store team", "Your warehouse"],
      core: ["Storefront", "Shop system and checkout", "Admin", "Stock sync"],
      connected: ["Payment gateway", "Shipping", "Marketplaces and POS", "Email and analytics"],
    },
    proof: [
      {
        project: "bodypack",
        story:
          "Bodypack Indonesia's store for bags and apparel: collections, search, member accounts and a store finder, in English and Indonesian. I was the main developer of the headless storefront and integrated Braze for push notifications and customer analytics.",
        facts: [],
      },
      {
        project: "hice",
        story:
          "A headless Shopify store for a trading card and hobby shop in Jakarta, with stock shared across the website, the physical store and three marketplaces.",
        facts: [
          { value: "197", label: "products in the catalogue" },
          { value: "5", label: "sales channels on one stock" },
        ],
      },
    ],
    timeline: {
      from: "From 6 weeks",
      steps: [
        {
          when: "Week 1",
          what: "Catalogue and design",
          detail: "We map your products, variants and channels, and agree on the design of the key pages.",
        },
        {
          when: "Weeks 2 to 5",
          what: "Build",
          detail: "Storefront, checkout, payments and stock sync, with a staging store you can order from.",
        },
        {
          when: "Week 6",
          what: "Test and launch",
          detail: "Test orders on every payment method, product data checked, then the store goes live.",
        },
        {
          when: "After launch",
          what: "Support",
          detail: "Campaign pages, new features and monitoring, on a monthly plan if you want one.",
        },
      ],
    },
    faq: [
      {
        q: "Shopify, or fully custom?",
        a: "Headless Shopify suits most brands: you get a design of your own on top of Shopify's checkout and admin. Fully custom makes sense when your products, pricing or checkout do not fit Shopify. I recommend one after the first conversation.",
      },
      {
        q: "Can the website share stock with Shopee and Tokopedia?",
        a: "Yes, through an inventory tool such as Jubelio that already connects to the marketplaces. The website reads the same stock, so every channel sells from one number.",
      },
      {
        q: "Can I move from my current store without losing customers?",
        a: "Yes. Products, customers and order history can be imported, and old links are redirected so search engines keep sending people to the right pages.",
      },
    ],
    subject: "E-commerce store",
  },
  {
    slug: "ecommerce-loyalty",
    demo: "ecommerce-loyalty",
    card: {
      title: "E-commerce with loyalty",
      line: "One points balance for online orders and in-store purchases.",
    },
    seo: {
      title: "E-commerce with a loyalty program, online and in store | Fatan Aminullah",
      description:
        "An online store with a loyalty program built in: members earn and spend the same points online and in your physical store, synced with your POS. Built in Jakarta, from 6 weeks.",
    },
    name: "E-commerce with loyalty",
    problem: "Your website and your store each treat the same customer as a stranger.",
    promise: "One points balance, whether they buy online or in your store.",
    intro:
      "The website does not know what they bought at the counter, and the counter does not know their orders. With one program, your customers earn points on every order, online or at the counter, and spend them as a discount at checkout. Purchases from your POS land in the same balance automatically, so members see one number everywhere. It turns one-off buyers into regulars and gives you one view of each customer across every channel.",
    demo_caption:
      "Spend points at the online checkout, ring up a sale at the store POS, and watch the member's phone get both. Take the POS offline to see the catch-up.",
    get: [
      {
        title: "Store and member account",
        items: [
          "Everything in the e-commerce store",
          "Points balance and history in the member account",
          "Spend points as a discount at checkout, with a live earn preview",
          "Member barcode to scan at the counter",
          "Welcome points for new accounts",
        ],
      },
      {
        title: "Loyalty back office",
        items: [
          "Point rules per channel and per product",
          "Vouchers and gift vouchers",
          "Staff adjustments with a reason, kept in an audit log",
          "Points reversed automatically on cancellations and refunds",
          "Member barcode scanner for the store team",
        ],
      },
      {
        title: "Integrations",
        items: [
          "POS webhooks, so in-store sales earn points without staff typing anything",
          "Marketplace and stock sync",
          "Scheduled catch-up jobs, so a missed webhook is never a missed point",
          "Payment gateway and email",
        ],
      },
    ],
    fit: {
      text:
        "The store and the POS both report sales to one loyalty service, which keeps a single ledger per member. A nightly catch-up job compares the two systems, so a sale that failed to arrive in real time still earns its points. Cancellations and refunds take the points back on their own.",
      people: ["Shoppers online", "Customers at the counter", "Your store team"],
      core: ["Storefront", "Loyalty service with one ledger", "Back office", "Catch-up job"],
      connected: ["Shop checkout", "POS", "Marketplaces", "Email"],
    },
    proof: [
      {
        project: "hice",
        story:
          "HICE Gaming's headless Shopify store with its own loyalty engine: points for online orders and for in-store purchases through Jubelio POS webhooks, member barcodes and a scanner for the store team.",
        facts: [],
      },
      {
        project: "sushiro",
        story:
          "A restaurant loyalty program: members earn points when they dine and swap them for vouchers and goods in the app.",
        facts: [],
      },
    ],
    timeline: {
      from: "From 6 weeks",
      steps: [
        {
          when: "Week 1",
          what: "Rules and channels",
          detail: "Point rules per channel, how the POS reports sales, and the screens for store and member account.",
        },
        {
          when: "Weeks 2 to 5",
          what: "Build",
          detail: "Store, loyalty service, POS sync and back office, with a staging store and a test POS flow.",
        },
        {
          when: "Week 6",
          what: "Test and launch",
          detail: "Orders and in-store purchases tested end to end, then launch. In-store points can go live first.",
        },
        {
          when: "After launch",
          what: "Support",
          detail: "Monitoring of the sync, new campaigns and fixes, on a monthly plan if you want one.",
        },
      ],
    },
    faq: [
      {
        q: "Do I need both a store and a loyalty program on day one?",
        a: "No. HICE Gaming launched in-store points a month before the website. The loyalty service is built to take a second channel later.",
      },
      {
        q: "What if the POS sync stops for a while?",
        a: "A scheduled job catches up on missed sales and gives the points afterwards, so members never lose points because of a network problem.",
      },
      {
        q: "Can members pay part of an order with points?",
        a: "Yes. They choose how many points to use at checkout and see the discount and the points they will earn before paying.",
      },
    ],
    subject: "E-commerce with loyalty",
  },
  {
    slug: "company-profile",
    demo: "company-profile",
    card: {
      title: "Brand and company website",
      line: "A site people remember, that makes your brand look as good as it is.",
    },
    seo: {
      title: "Brand and company profile website design in Jakarta | Fatan Aminullah",
      description:
        "A company profile website built around your brand: art direction, real photography, motion and the small details people remember, and still fast on an ordinary phone. From 4 weeks.",
    },
    name: "Brand website",
    problem: "People look you up before they call, and your website does not show how good you are.",
    promise: "A website people remember, so they trust you before the first call.",
    intro:
      "Your website is often the first place someone meets your brand. A good one feels like walking into your place: the photos, the type, how the pages move and answer a tap. I design and build sites like that, and they stay quick on an ordinary phone. Before going independent I was a frontend developer at Antikode, working on sites for brands such as Cinema XXI, Tokio Marine, Peruri and Karafuru.",
    demo_caption:
      "A made-up hillside retreat, built as a finished site. Watch the opening, scroll through a day there, open a room and send a booking request.",
    get: [
      {
        title: "Brand and experience",
        items: [
          "Art direction: layout, type, colour and photography that fit your brand",
          "An opening and scroll-driven sections that tell your story in order",
          "Page transitions and hover and touch details that feel finished",
          "A calmer version for visitors who turn motion off on their phone",
        ],
      },
      {
        title: "Still a working website",
        items: [
          "Fast on mid-range phones and found on Google",
          "Enquiry, booking or WhatsApp buttons that reach the right person",
          "English, Indonesian or both",
          "Your team updates text and photos themselves after launch",
        ],
      },
    ],
    proof: [
      {
        project: "streamline",
        story:
          "The public site for a China to Indonesia cargo company, with shipment tracking, a shipping cost calculator and exchange rates, and the operations system behind it for customers, admins, warehouse staff and drivers. I led it end to end.",
        facts: [
          { value: "About 7 weeks", label: "from first commit to go-live" },
        ],
      },
      {
        project: "pocari",
        story:
          "The brand site for Pocari Sweat Indonesia, built around scroll-driven animation. I was the main frontend developer at Antikode.",
        facts: [],
      },
    ],
    timeline: {
      from: "From 4 weeks",
      steps: [
        {
          when: "Week 1",
          what: "Brand and direction",
          detail: "We look at your brand, your photos and the sites you like, and agree on the look and the story the home page tells.",
        },
        {
          when: "Week 2",
          what: "Design",
          detail: "The home page designed in full, motion included, so you see how it feels before the rest is built.",
        },
        {
          when: "Weeks 3 to 4",
          what: "Build and launch",
          detail: "Every page on a staging link, tested on real phones, then live on your domain.",
        },
      ],
    },
    faq: [
      {
        q: "We do not have good photos. Is that a problem?",
        a: "No. I can work with what you have, plan a short photo shoot with you, or start with licensed stock photos and replace them later.",
      },
      {
        q: "Will all the motion make the site slow?",
        a: "No. Motion is planned from the start and tested on mid-range phones, and visitors who turn motion off get a calmer version.",
      },
      {
        q: "Can my team change the content later?",
        a: "Yes. Text, photos and news are edited from a simple admin, without a developer.",
      },
    ],
    subject: "Brand website",
  },
  {
    slug: CUSTOM_SERVICE.slug,
    demo: "custom",
    card: {
      title: CUSTOM_SERVICE.name,
      line: "Something slow or annoying in your business? Tell me, and I build the simplest fix.",
    },
    seo: {
      title: "Custom software, apps and tools for your business in Jakarta | Fatan Aminullah",
      description:
        "Tell me what is slow or annoying in your business today: approvals, bookings, stock counts, reports or anything else. I suggest the simplest fix and build it to fit how you work.",
    },
    name: CUSTOM_SERVICE.name,
    problem: "Tell me what you need. I'll build it.",
    promise: "Approvals, bookings, stock, reports, or something only your business does.",
    intro:
      "Tell me what is slow or annoying today, in plain words. I look at how your team does it now, suggest the simplest fix, and build it. Sometimes that is a small tool, sometimes a whole system. If a ready-made app already does the job, I tell you that instead.",
    demo_caption: "Four small examples. Pick one and finish it in a few taps.",
    get: [
      {
        title: "How it works",
        items: [
          "You tell me the problem, not the solution",
          "I suggest the simplest fix and a price",
          "You try it on your phone every week while I build",
          "You own the code and the data",
        ],
      },
    ],
    proof: [
      {
        project: "sunpride",
        name: "Sunpride",
        story: "Internal systems built around how their team works.",
        facts: [],
      },
      {
        project: "streamline",
        story:
          "A cargo company moved off a legacy system onto one platform: customers, admins, warehouse staff and drivers each have their own dashboard. I led it end to end.",
        facts: [],
      },
    ],
    timeline: {
      from: "Small tools in 1 to 2 weeks",
      steps: [
        {
          when: "First call",
          what: "Tell me what is wrong",
          detail: "Half an hour, in your words. I ask how it is done today.",
        },
        {
          when: "A few days later",
          what: "A plan and a price",
          detail: "The simplest fix, what it costs and when you can use it.",
        },
        {
          when: "Then",
          what: "Built and in use",
          detail: "A link your team tries every week, then live.",
        },
      ],
    },
    faq: [
      {
        q: "I am not technical. Can I still explain what I need?",
        a: "Yes. Describe what annoys you or takes too long. Working out how to fix it is my job.",
      },
      {
        q: "What if my idea is very small?",
        a: "Small is fine. Many useful tools take a week or two.",
      },
      {
        q: "Who owns it?",
        a: "You do. The code and the data are yours, on your own accounts.",
      },
    ],
    subject: CUSTOM_SERVICE.name,
  },
];
