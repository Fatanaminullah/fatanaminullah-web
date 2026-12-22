import type { BuildUi, Capability } from "./types";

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
      title: "Company profile website",
      line: "A site that explains what you do, which your team can update.",
    },
    seo: {
      title: "Company profile website development in Jakarta | Fatan Aminullah",
      description:
        "A company profile website for businesses in Indonesia: a clear design, fast on phones, found on Google, with a simple admin so your team updates text and images. From 3 weeks.",
    },
    name: "Company profile",
    problem: "People look you up before they call, and what they find is out of date.",
    promise: "A company website that explains what you do and brings in enquiries.",
    intro:
      "An old site, or only a social media page, makes it hard to trust you. A fast, clear site tells visitors what you offer, why to trust you and how to reach you, in English, Indonesian or both. Your team edits text, photos and news from a simple admin, so the site stays current after launch. When you need more, such as shipment tracking, a cost calculator or a customer portal, it grows from the same base.",
    demo_caption: "Edit the home page in the admin, upload a photo and publish. Then send a quote request from the site and find it in the admin's inbox.",
    get: [
      {
        title: "Website",
        items: [
          "Home, about, services, projects and contact pages",
          "Designed for your brand and fast on phones",
          "Enquiry form and WhatsApp button that reach the right person",
          "English, Indonesian or both",
          "Search engine basics: titles, descriptions, sitemap and share images",
        ],
      },
      {
        title: "Admin",
        items: [
          "Edit text, photos, services and news without a developer",
          "Preview changes before they go live",
          "Enquiries collected in one inbox",
        ],
      },
      {
        title: "Extras when you need them",
        items: [
          "Tools for your customers, such as a cost calculator or shipment tracking",
          "A customer portal and staff dashboards",
          "Scroll animation and 3D for a brand launch",
        ],
      },
    ],
    fit: {
      text:
        "Pages are built ahead of time and served from a global network, so they open fast on any phone and rank well. When your team saves a change in the admin, only that page is rebuilt and the update is live within seconds.",
      people: ["Visitors and prospects", "Your team editing content"],
      core: ["Website", "Content admin", "Content database"],
      connected: ["Email for enquiries", "WhatsApp", "Google Search and Analytics"],
    },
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
      from: "From 3 weeks",
      steps: [
        {
          when: "Week 1",
          what: "Content and design",
          detail: "We collect your text and photos, agree on the pages, and design the home page first.",
        },
        {
          when: "Week 2",
          what: "Build",
          detail: "Every page, the admin and the enquiry form, on a staging link you can share with your team.",
        },
        {
          when: "Week 3",
          what: "Review and launch",
          detail: "Your changes, a check on phones and on Google, then the site goes live on your domain.",
        },
        {
          when: "After launch",
          what: "Support",
          detail: "Small changes and new pages when you need them.",
        },
      ],
    },
    faq: [
      {
        q: "I do not have the text and photos ready. Is that a problem?",
        a: "No. We start from what you have, I suggest a structure and placeholder text, and you replace it in the admin when it is ready.",
      },
      {
        q: "Will it show up on Google?",
        a: "Every page gets its own title, description and share image, and the sitemap is submitted to Google Search Console. Ranking also depends on your content, so I explain what helps.",
      },
      {
        q: "Can it grow into a customer portal later?",
        a: "Yes. Streamline Cargo's public site, its shipment tracking and the dashboards for five kinds of user all run on one platform.",
      },
    ],
    subject: "Company profile website",
  },
  {
    slug: "team-workflow",
    demo: "workflow",
    card: {
      title: "Fix how your team works",
      line: "One place to submit, approve and track work, instead of chats, spreadsheets and paper.",
    },
    seo: {
      title: "Custom approval and workflow systems for teams in Jakarta | Fatan Aminullah",
      description:
        "Move requests and approvals off Excel, WhatsApp and paper into one system built around how your team works: submit, approve and track, with the full history kept. From about 6 weeks.",
    },
    name: "Team workflow",
    problem: "Work runs on Excel, WhatsApp and paper, and requests get lost.",
    promise: "One place to submit, approve and track work, with every step on record.",
    intro:
      "A request starts in a chat, gets copied into a spreadsheet and signed on paper, and a week later nobody knows who approved what. I start by looking at how your team works today, agree with you on the simplest flow, build it to fit, and roll it out with your team. Fully custom, so the system follows your steps and not the other way round.",
    demo_caption:
      "Submit a purchase request as a staff member, then switch to the manager to send it back or approve it, and to finance to pay it. Every change lands in the history.",
    get: [
      {
        title: "For your team",
        items: [
          "Forms for the requests you handle today, with photos and files attached",
          "Works on the phones and laptops they already use",
          "A clear status on every request, so nobody has to ask",
          "A message on WhatsApp or email when it is their turn",
        ],
      },
      {
        title: "For managers",
        items: [
          "One list of everything waiting for them",
          "Approve, or send back with a note, in one tap",
          "Rules by amount, department or type of request",
          "The full history of each request: who did what, and when",
          "Reports and exports instead of chasing people",
        ],
      },
      {
        title: "Fitted to your company",
        items: [
          "Your steps, roles and forms, not a template",
          "Spreadsheets you use today imported before rollout",
          "Access per role, so each person sees what they need",
          "Connected to your accounting or HR tools when it helps",
        ],
      },
    ],
    fit: {
      text:
        "Every request moves through the steps you agreed on, and each step has one owner. Each change is saved with the person and the time, so the history cannot get lost in a chat or be edited later. Staff, managers and finance all look at the same record instead of their own copies.",
      people: ["Staff who submit", "Managers who approve", "Finance and admin"],
      core: ["Forms", "Approval rules", "History of every change", "Database"],
      connected: ["WhatsApp or email", "Your spreadsheets, imported", "Accounting or HR tools"],
    },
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
          "A cargo company moved off a legacy system onto one platform: customers, admins, warehouse staff and drivers each have their own dashboard, with barcode scanning at the warehouse and on delivery. I led it end to end.",
        facts: [],
      },
    ],
    timeline: {
      from: "From about 6 weeks",
      steps: [
        {
          when: "Week 1",
          what: "See how you work today",
          detail: "I talk to the people who do the work, collect the sheets, forms and chats you use, and find where requests get stuck.",
        },
        {
          when: "Week 2",
          what: "Agree on the simplest flow",
          detail: "We agree on the steps, the roles and the rules, and you see the screens before any code.",
        },
        {
          when: "Weeks 3 to 5",
          what: "Build it to fit",
          detail: "Built around that flow, with a staging link your team tries every week.",
        },
        {
          when: "Week 6",
          what: "Roll out",
          detail: "Your data imported, the team shown how it works, and the old sheets retired.",
        },
      ],
    },
    faq: [
      {
        q: "My team is used to Excel and WhatsApp. Will they use it?",
        a: "That is why the first week is spent with the people who do the work. The system keeps the steps they know and removes the chasing, and it runs on the phones they already have.",
      },
      {
        q: "Can it follow our own approval rules?",
        a: "Yes. Who approves, in what order, and what changes with the amount or the department are set to match your company, and you can change them later.",
      },
      {
        q: "What happens to the data in our spreadsheets?",
        a: "It is imported before rollout, so the history you already have sits in the same place as the new requests.",
      },
      {
        q: "Why not an off-the-shelf tool?",
        a: "If one fits how you work, use it, and I will tell you so. A custom system makes sense when the tools you tried make your team work around them.",
      },
      {
        q: "Who owns the system and the data?",
        a: "You do. The code and the database are yours, hosted on your own accounts.",
      },
    ],
    subject: "Team workflow",
  },
];
