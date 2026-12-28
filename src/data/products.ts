import type { SoftwareProduct } from "@/types/product";

export const products: SoftwareProduct[] = [
  {
    id: "prod-bipsms",
    name: "BipSMS",
    slug: "bipsms",
    tagline: "Every Customer Conversation, on Every Channel.",
    shortDescription:
      "Omnichannel messaging platform connecting SMS/MMS (Android SIM & SMPP providers), WABA, WhatsApp, Telegram, Facebook, Instagram, Threads, X, TikTok, Google Business, Email, and Website Widget—with a shared inbox, visual flows, AI assistant, and MCP.",
    fullDescription:
      "BipSMS unifies customer conversations, outbound broadcasts, automation flows, and AI assistance inside one multi-tenant workspace. Connect Android SIM devices (App v5.0.2) or external SMPP/SMS carriers, bring your own WABA access token or WhatsApp account, manage social DMs and Google Business reviews in a shared team inbox, and keep full control over your numbers, API keys, and exportable workspace data.",
    problemsSolved: [
      "Customer conversations fragmented across SMS, WABA, WhatsApp, Telegram, Facebook, Instagram, X, Threads, TikTok, Google Business, Email, and Website Widgets",
      "Slow team response times without conversation ownership, private notes, SLA priorities, or automated keyword/drip flows",
      "Platform lock-in over messaging phone numbers, API tokens, and customer conversation records",
    ],
    category: "Communication Platforms",
    tags: ["Omnichannel", "SMS & WABA", "WhatsApp", "Visual Flows", "AI & MCP", "REST API"],
    logo: "/logos/uddokta-soft-compact.png",
    thumbnail: "/products/bipsms.png",
    heroImage: "/products/bipsms.png",
    screenshots: [
      {
        id: "bipsms-dash",
        title: "BipSMS Omnichannel Command Workspace",
        caption:
          "Shared inbox, multi-channel message volume, delivery telemetry, visual flows, and channel connections in one unified workspace.",
        category: "Dashboard",
        image: "/products/bipsms.png",
      },
    ],
    features: [
      {
        icon: "MessageSquare",
        title: "Unified Shared Team Inbox",
        description:
          "Assign conversations to teammates, hand off across teams, collaborate with private notes and mentions, and monitor SLAs across every channel in one thread.",
      },
      {
        icon: "GitBranch",
        title: "Visual Flows, Drips & A/B Campaigns",
        description:
          "Build automated flows on a visual canvas with keyword triggers, branches, wait steps, drip sequences, scheduled/local-time broadcasts, and A/B campaign testing.",
      },
      {
        icon: "Sparkles",
        title: "Built-In AI Teammate & MCP",
        description:
          "Draft one-click replies, summarize long conversation threads, translate both ways, generate flows from a sentence, and connect Claude or ChatGPT via MCP.",
      },
      {
        icon: "Smartphone",
        title: "SMS/MMS via Android & SMPP Providers",
        description:
          "Send SMS and MMS via SIM cards in your Android devices (BipSMS Android App v5.0.2) or route traffic through custom SMS providers, sender IDs, and SMPP carriers.",
      },
      {
        icon: "Send",
        title: "WABA, WhatsApp & Social Channels",
        description:
          "Bring your own official WABA access token for templates alongside paired WhatsApp, Telegram, Facebook, Instagram, X, Threads, TikTok, Google Business, Email, and Web Widget.",
      },
      {
        icon: "Lock",
        title: "Own Your Numbers, Keys & Data",
        description:
          "Private isolated workspaces with custom role permissions, scoped REST API tokens, signed webhooks, link tracking, and export-anytime data portability.",
      },
    ],
    modules: [
      {
        name: "Omnichannel Messaging Gateways",
        summary: "Connect every customer touchpoint—SMS, WABA, social, Email, and web chat—into a single routing layer.",
        capabilities: [
          "SMS/MMS via Android SIMs & SMPP providers",
          "Official WABA templates & paired WhatsApp",
          "Facebook, Instagram, Telegram, X, Threads, TikTok & Google Business",
          "Own Email mailboxes & Embeddable Website Widget",
        ],
      },
      {
        name: "Shared Inbox & Team Collaboration",
        summary: "Purpose-built workspace for sales, onboarding, and multi-agent support teams.",
        capabilities: [
          "Conversation assignment & team handoffs",
          "Private internal notes & @mentions",
          "SLAs, priority queues & multi-channel thread history",
        ],
      },
      {
        name: "Automation Flows, Campaigns & AI",
        summary: "Turn inbound conversations and broadcasts into structured, intelligent workflows.",
        capabilities: [
          "Visual flow builder with triggers, branches & waits",
          "Drip sequences, scheduled sends & local-time campaigns",
          "AI reply drafts, thread summaries, translation & flow generation",
          "A/B campaign testing & link tracking analytics",
        ],
      },
      {
        name: "Platform Connectors, API & MCP",
        summary: "Connect e-commerce, CRM, billing portals, and AI clients directly to BipSMS.",
        capabilities: [
          "WordPress, WooCommerce & Shopify connectors",
          "WHMCS, Perfex CRM & EmDash integrations",
          "Scoped REST API keys & signed webhooks",
          "MCP server support for Claude & ChatGPT",
        ],
      },
    ],
    benefits: [
      {
        metricLabel: "13+ Live Channels",
        title: "Meet Customers Where They Already Are",
        description:
          "Unify SMS, WABA, WhatsApp, social messages, Google reviews, Email, and live website widget chats inside one shared inbox.",
      },
      {
        metricLabel: "62+ Features",
        title: "Complete Automation & AI Suite Across 6 Areas",
        description:
          "Automate busywork with visual canvas flows, drip sequences, AI drafts, two-way translation, and Claude/ChatGPT MCP integration.",
      },
      {
        metricLabel: "100% Ownership",
        title: "Your Numbers, Your Keys, Your Data",
        description:
          "Operate private isolated workspaces using your own messaging connections and download your contacts and threads anytime.",
      },
    ],
    howItWorks: [
      {
        step: "01",
        title: "Connect Channels & Gateways",
        description:
          "Pair an Android SIM phone or SMS/SMPP provider, connect your WABA token or WhatsApp number, and authorize social, Email, or Website Widget channels.",
      },
      {
        step: "02",
        title: "Organize Teams, Segments & Flows",
        description:
          "Invite team members with role permissions, organize contacts with tags and groups, and build visual reply flows or AI-assisted templates.",
      },
      {
        step: "03",
        title: "Launch Campaigns, Inbox & API Automation",
        description:
          "Resolve shared inbox threads against SLAs, run A/B-tested broadcasts, and automate transactional events via REST API and signed webhooks.",
      },
    ],
    securityHighlights: [
      "Private workspaces isolated per tenant—deleting a workspace cleanly removes its data",
      "Bring-your-own WABA access tokens, SMS providers, mailboxes, and API credentials",
      "Scoped REST API keys, signed webhook events, custom team roles, and export-anytime portability",
    ],
    technologies: [
      "Laravel",
      "React / Inertia.js",
      "PostgreSQL / MySQL",
      "Redis",
      "Android App (v5.0.2)",
      "REST API & MCP",
    ],
    integrations: [
      {
        name: "WordPress, WooCommerce & Shopify",
        category: "Commerce & CMS",
        description: "Trigger order alerts, customer notifications, and storefront widgets seamlessly.",
      },
      {
        name: "WHMCS, Perfex CRM & EmDash",
        category: "Billing & CRM",
        description: "Automate invoice reminders, support ticket updates, and CRM client messaging.",
      },
      {
        name: "Meta, Telegram, X, Threads, TikTok & Google",
        category: "Social & WABA",
        description: "Official WABA templates plus social messages, comments, and Google Business reviews.",
      },
      {
        name: "REST API, Signed Webhooks & MCP",
        category: "Developer & AI",
        description: "Scoped backend API tokens, webhook events, and MCP tools for Claude and ChatGPT.",
      },
    ],
    targetAudience: [
      "E-Commerce & Retail Support Teams",
      "SaaS, Hosting & Agency Operators",
      "Healthcare, Education & Service Helpdesks",
      "Marketing, Growth & Developer Teams",
    ],
    pricing: [
      {
        name: "Free",
        description: "Try the basics at no cost.",
        priceMonthly: "$0",
        features: [
          "10 Contacts & 10 Channels",
          "Owner-only workspace access",
          "50 Outbound SMS / month",
          "5 Monthly Credits included",
          "AI Assist (bring your own key)",
        ],
        ctaLabel: "Start Free Plan",
      },
      {
        name: "Starter",
        description: "For small teams sending real volume.",
        priceMonthly: "$5",
        features: [
          "5,000 Contacts & All Channels",
          "2 Team Members included",
          "5,000 Outbound SMS / month",
          "100 Monthly Credits included",
          "AI Assist (bring your own key)",
        ],
        ctaLabel: "Choose Starter",
      },
      {
        name: "Pro",
        description: "Everything a growing support team needs.",
        priceMonthly: "$10",
        highlighted: true,
        features: [
          "20,000 Contacts & All Channels",
          "10 Team Members included",
          "20,000 Outbound SMS / month",
          "500 Monthly Credits included",
          "AI Assist (bring your own key)",
        ],
        ctaLabel: "Get Pro Plan",
      },
      {
        name: "Enterprise",
        description: "Unlimited scale and long-term audit retention.",
        priceMonthly: "$30",
        features: [
          "Unlimited Contacts & All Channels",
          "Unlimited Team Members",
          "Unlimited Outbound SMS / month",
          "2,000 Monthly Credits included",
          "AI Assist (bring your own key)",
        ],
        ctaLabel: "Go Enterprise",
      },
    ],
    faqs: [
      {
        question: "Which channels can I use?",
        answer:
          "Connect SMS, WABA, WhatsApp, Facebook, Instagram, Telegram, Email, and Website Widget—plus supported social channels including X, Threads, TikTok, and Google Business—inside your workspace.",
      },
      {
        question: "Do I need a phone?",
        answer:
          "An Android phone is only needed if you want to send SMS/MMS through your own SIM cards using the BipSMS Android App. You can also connect your own SMS providers or SMPP carriers directly.",
      },
      {
        question: "How does billing work?",
        answer:
          "You pick a monthly plan (Free, Starter, Pro, or Enterprise), and messaging actions use included credits with transparent monthly channel and contact limits.",
      },
      {
        question: "Can my team share the inbox?",
        answer:
          "Yes. Messenger is a shared inbox where you invite teammates, give them roles, add private notes and mentions, and assign, reply to, and resolve conversations together.",
      },
      {
        question: "Can I bring my own WABA account?",
        answer:
          "Yes. Connect your WABA account with its access token, then manage approved templates and send from the same unified inbox.",
      },
      {
        question: "Is there an API?",
        answer:
          "Yes. A REST API with scoped keys lets you send messages from your backend, signed webhooks notify you of events, and MCP connects your workspace to Claude and ChatGPT.",
      },
    ],
    demoUrl: "/contact?product=bipsms&intent=demo",
    websiteUrl: "https://my.bipsms.com",
    status: "Live",
    featured: true,
    popular: true,
    accentColor: "#B3E719",
    seoTitle: "BipSMS — Every Customer Conversation, on Every Channel | Uddokta Soft",
    seoDescription:
      "BipSMS is an omnichannel messaging platform connecting SMS/MMS, WABA, WhatsApp, Telegram, Facebook, Instagram, Email, Website Widget, visual flows, AI, MCP, and REST API.",
    ogImage: "/products/bipsms.png",
  },

  {
    id: "prod-ecommerce",
    name: "E-Commerce",
    slug: "ecommerce",
    tagline: "Faster Modern E-Commerce Website.",
    shortDescription:
      "High-speed modern e-commerce storefront featuring category browsing, live search, promotional campaigns, wishlist & cart flows, order tracking, and light/dark themes.",
    fullDescription:
      "Uddokta Soft E-Commerce delivers a fast, conversion-focused online shopping experience built for modern retail brands. Customers can browse structured categories, discover trending brands, apply campaign offers, save wishlist items, and track orders effortlessly across desktop and mobile.",
    problemsSolved: [
      "Slow, bloated storefronts that hurt mobile conversion and search discovery",
      "Cluttered category navigation making large electronics or retail catalogs hard to browse",
      "Missing real-time order tracking, wishlist, and direct WhatsApp customer support hooks",
    ],
    category: "SaaS Applications",
    tags: ["E-Commerce", "Storefront", "Campaigns", "Order Tracking"],
    logo: "/logos/uddokta-soft-compact.png",
    thumbnail: "/products/e-commerce.png",
    heroImage: "/products/e-commerce.png",
    screenshots: [
      {
        id: "ecommerce-storefront",
        title: "Modern High-Speed E-Commerce Storefront",
        caption:
          "Structured category tree, predictive search bar, hero campaign slider, brand filters, and instant cart/wishlist access.",
        category: "Interface",
        image: "/products/e-commerce.png",
      },
    ],
    features: [
      {
        icon: "ShoppingBag",
        title: "Category Tree & Brand Discovery",
        description:
          "Clean multi-level category navigation and popular category carousels help shoppers reach products in seconds.",
      },
      {
        icon: "Search",
        title: "Instant Catalog Search & AI Finder",
        description:
          "Responsive search bar and smart product discovery filters minimize zero-result searches.",
      },
      {
        icon: "Tag",
        title: "Campaigns & Flash Offers",
        description:
          "Built-in announcement strips, promotional banners, and dedicated campaign sections highlight seasonal deals.",
      },
      {
        icon: "Truck",
        title: "Live Order Tracking & Account Portal",
        description:
          "Customers can track order fulfillment status, manage saved addresses, and revisit wishlist items.",
      },
      {
        icon: "Headphones",
        title: "WhatsApp & Hotline Integration",
        description:
          "One-click WhatsApp support and live chat widget hooks let shoppers confirm product specs before buying.",
      },
      {
        icon: "SunMoon",
        title: "Responsive Light & Dark Mode",
        description:
          "Polished mobile-first storefront layout with seamless light/dark switching and currency display.",
      },
    ],
    modules: [
      {
        name: "Storefront & Merchandising",
        summary: "Visual catalog presentation built for speed and conversion.",
        capabilities: [
          "All-categories sidebar & popular category icons",
          "Hero campaign carousel & trending badges",
          "Brand directory & attribute filtering",
        ],
      },
      {
        name: "Cart, Wishlist & Checkout",
        summary: "Frictionless shopping cart and account checkout experience.",
        capabilities: [
          "Persistent wishlist & mini-cart drawer",
          "Promo notices & multi-currency display",
          "Customer account & order history",
        ],
      },
      {
        name: "Support & Fulfillment",
        summary: "Post-purchase visibility and pre-sale customer assistance.",
        capabilities: [
          "Self-service order tracking page",
          "WhatsApp & live chat support integration",
          "SEO-ready product URLs and metadata",
        ],
      },
    ],
    benefits: [
      {
        metricLabel: "Speed First",
        title: "Snappy Browsing on Every Device",
        description:
          "Optimized storefront rendering keeps product pages fast on mobile networks.",
      },
      {
        metricLabel: "Catalog Clarity",
        title: "Structured Search & Category Navigation",
        description:
          "Shoppers locate accessories, gadgets, and home appliances without endless scrolling.",
      },
      {
        metricLabel: "Built-In Trust",
        title: "Transparent Tracking & Live Support",
        description:
          "Order tracking and direct WhatsApp assistance reduce pre-purchase hesitation.",
      },
    ],
    howItWorks: [
      {
        step: "01",
        title: "Import Catalog & Categories",
        description:
          "Structure product categories, brands, pricing, and rich media galleries.",
      },
      {
        step: "02",
        title: "Configure Campaigns & Payments",
        description:
          "Publish hero sliders, seasonal offers, currency rules, and checkout gateways.",
      },
      {
        step: "03",
        title: "Launch & Fulfill Orders",
        description:
          "Accept orders with automated order tracking and direct customer support.",
      },
    ],
    securityHighlights: [
      "HTTPS transport and hardened HTTP security headers",
      "Validated checkout payloads and role-separated admin controls",
      "Protected customer order lookups and account sessions",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    integrations: [
      {
        name: "WhatsApp Support",
        category: "Customer Care",
        description: "Direct pre-sales and order inquiry routing.",
      },
      {
        name: "Payment & Courier Hooks",
        category: "Fulfillment",
        description: "Adaptable checkout gateway and parcel tracking connectors.",
      },
    ],
    targetAudience: [
      "Consumer Electronics & Gadget Retailers",
      "Multi-Category Online Stores",
      "Direct-to-Consumer Brands",
      "Wholesale & Distribution Storefronts",
    ],
    faqs: [
      {
        question: "Does the E-Commerce platform support mobile devices and dark mode?",
        answer:
          "Yes. The storefront is built mobile-first with responsive category drawers, touch-friendly product cards, and built-in light/dark mode.",
      },
      {
        question: "Can it integrate with our existing ERP or messaging tools?",
        answer:
          "Yes. It can connect cleanly with inventory pipelines, WhatsApp support, and omnichannel tools like BipSMS.",
      },
    ],
    demoUrl: "/contact?product=ecommerce&intent=demo",
    status: "Live",
    featured: true,
    popular: true,
    accentColor: "#1B4C40",
    seoTitle: "E-Commerce — Faster Modern E-Commerce Website | Uddokta Soft",
    seoDescription:
      "Faster modern e-commerce storefront with category browsing, smart search, campaign banners, order tracking, and mobile responsiveness.",
    ogImage: "/products/e-commerce.png",
  },

  {
    id: "prod-imadrasha",
    name: "iMadrasha",
    slug: "imadrasha",
    tagline: "Modern Madrasha Management Software.",
    shortDescription:
      "Bilingual Bangla & English Madrasha ERP covering Talimat & Nesab, Sabak/Tamrin, Hifzul Quran tracking, Imtihan exams, Shahriyah & Khoraki fees, and Donations.",
    fullDescription:
      "iMadrasha is purpose-built around the real academic, residential, and financial workflows of Qawmi and Alia madrashas. From Talimat & Nesab planning, daily Sabak/Tamrin/Mutalaa logs, and Hifzul Quran supervision to Shahriyah/Khoraki fee collection and Sadakah/Lillah donation accounts, every department operates in Bangla or English.",
    problemsSolved: [
      "Generic school ERPs lacking Hifzul Quran para tracking, Sabak/Tamrin, and Khoraki workflows",
      "Manual paper ledgers for Shahriyah fees, boarding meals, and Lillah/donation funds",
      "Lack of bilingual Bangla-first interfaces for teachers, nazims, and guardians",
    ],
    category: "Education Management Software",
    tags: ["Bilingual BN/EN", "Hifz & Talimat", "Shahriyah & Khoraki", "PWA App"],
    logo: "/logos/uddokta-soft-compact.png",
    thumbnail: "/products/imadrasha.png",
    heroImage: "/products/imadrasha.png",
    screenshots: [
      {
        id: "imadrasha-dash",
        title: "iMadrasha Bilingual Admin Dashboard",
        caption:
          "Bangla & English administrative overview covering fees pending, staff & student attendance, financial charts, and Talimat modules.",
        category: "Dashboard",
        image: "/products/imadrasha.png",
      },
    ],
    features: [
      {
        icon: "BookOpen",
        title: "Talimat, Nesab & Lesson Plans",
        description:
          "Manage Marhala/Jamats, curriculum schedules, kitab allocations, and structured academic sessions.",
      },
      {
        icon: "ScrollText",
        title: "Sabak, Tamrin & Hifzul Quran",
        description:
          "Track daily Sabak, Sabaki, Amukhta, Hifz milestones, and student revision evaluations cleanly.",
      },
      {
        icon: "Wallet",
        title: "Shahriyah, Khoraki & Donation Accounts",
        description:
          "Separate general fees, boarding Khoraki charges, and general/Lillah income-expense ledgers accurately.",
      },
      {
        icon: "Award",
        title: "Imtihan & Online Question Bank",
        description:
          "Handle written exam schedules, mark entry, merit positions, and online assessment banks.",
      },
      {
        icon: "CalendarCheck",
        title: "Student & Teacher Attendance",
        description:
          "Monitor daily presence, approved leave requests, and residential hall rosters in real time.",
      },
      {
        icon: "Smartphone",
        title: "Bilingual & Installable PWA App",
        description:
          "Switch seamlessly between Bangla and English and install as a fast standalone desktop/mobile app.",
      },
    ],
    modules: [
      {
        name: "Talimat & Hifzul Quran",
        summary: "Dedicated academic supervision tools tailored for madrasha education.",
        capabilities: [
          "Marhala & Nesab academic planning",
          "Daily Sabak, Tamrin & Mutalaa tracking",
          "Hifzul Quran memorization & revision logs",
        ],
      },
      {
        name: "Imtihan & Question Bank",
        summary: "End-to-end examination workflows and automated results.",
        capabilities: [
          "Term exam scheduling & admit cards",
          "Subject marks & automated grade tabulation",
          "Online exam & question bank module",
        ],
      },
      {
        name: "Shahriyah, Khoraki & Baitul Mal",
        summary: "Transparent accounting for institutional fees and charitable funds.",
        capabilities: [
          "Monthly Shahriyah & Khoraki billing",
          "Donor/Iyanat & Lillah fund receipts",
          "Monthly collection vs expense analytics",
        ],
      },
    ],
    benefits: [
      {
        metricLabel: "Native Terminology",
        title: "Built Around Madrasha Workflows",
        description:
          "Teachers and clerks work directly with familiar Talimat, Sabak, Khoraki, and Imtihan concepts.",
      },
      {
        metricLabel: "Fund Clarity",
        title: "Audit-Ready Fee & Donation Ledgers",
        description:
          "Every receipt, monthly fee, and welfare disbursement stays organized for committee review.",
      },
      {
        metricLabel: "BN / EN Switch",
        title: "Full Bangla & English Support",
        description:
          "Administrators can operate comfortably in Bangla or switch to English at any time.",
      },
    ],
    howItWorks: [
      {
        step: "01",
        title: "Configure Jamats & Fee Heads",
        description:
          "Set up academic sessions, departments, Shahriyah/Khoraki rules, and fund ledgers.",
      },
      {
        step: "02",
        title: "Onboard Students & Ustads",
        description:
          "Import student records, residential details, and teacher assignments.",
      },
      {
        step: "03",
        title: "Manage Daily Talimat & Accounts",
        description:
          "Track attendance, Sabak/Hifz progress, receipts, and Imtihan results from one dashboard.",
      },
    ],
    securityHighlights: [
      "Role-isolated access for Muhtamim, Nazim-e-Talimat, and Accountants",
      "Immutable financial receipt numbering and audit history",
      "Daily encrypted database backups",
    ],
    technologies: ["Next.js", "TypeScript", "Laravel", "MySQL", "Tailwind CSS"],
    integrations: [
      {
        name: "SMS & Guardian Notifications",
        category: "Messaging",
        description: "Send absence alerts, fee receipts, and exam notices to parents.",
      },
    ],
    targetAudience: [
      "Qawmi & Alia Madrashas",
      "Hifzul Quran & Residential Institutes",
      "Darul Uloom & Education Boards",
    ],
    faqs: [
      {
        question: "Does iMadrasha support full Bangla interface and reports?",
        answer:
          "Yes. iMadrasha supports both Bangla (BN) and English (EN) across navigation, dashboards, fee receipts, and academic reports.",
      },
      {
        question: "Can we track Lillah / Iyanat funds separately from student fees?",
        answer:
          "Yes. General tuition/Khoraki fees and Lillah/donation income-expense ledgers are tracked cleanly.",
      },
    ],
    demoUrl: "/contact?product=imadrasha&intent=demo",
    status: "Live",
    featured: true,
    popular: false,
    accentColor: "#1B4C40",
    seoTitle: "iMadrasha — Modern Madrasha Management Software | Uddokta Soft",
    seoDescription:
      "Modern Madrasha Management Software in Bangla & English with Talimat, Hifzul Quran, Sabak/Tamrin, Imtihan, and Shahriyah/Khoraki accounts.",
    ogImage: "/products/imadrasha.png",
  },

  {
    id: "prod-ischool",
    name: "iSchool",
    slug: "ischool",
    tagline: "Modern School Management Software.",
    shortDescription:
      "Complete school ERP unifying Front Office, Student Information, Academics, Lesson Plans, Attendance, Online Exams, Homework, Fees Collection, HR, and Finance.",
    fullDescription:
      "iSchool streamlines everyday academic and administrative operations for modern primary schools, high schools, and colleges. Staff get instant visibility into fees awaiting payment, daily student and staff attendance, converted admission leads, online examinations, homework assignments, and monthly income vs expense distribution.",
    problemsSolved: [
      "Disconnected registers across admissions, attendance, homework, exams, and accounts",
      "Time-consuming fee receipt reconciliation and overdue tuition follow-ups",
      "Lack of real-time administrative KPIs for principals and school trust boards",
    ],
    category: "Education Management Software",
    tags: ["School ERP", "Fees & Finance", "Online Exams", "HR & Attendance"],
    logo: "/logos/uddokta-soft-compact.png",
    thumbnail: "/products/ischool.png",
    heroImage: "/products/ischool.png",
    screenshots: [
      {
        id: "ischool-dash",
        title: "iSchool Executive & Academic Dashboard",
        caption:
          "Real-time KPI cards for awaiting fees, approved leaves, attendance, converted admission leads, and monthly finance distribution.",
        category: "Dashboard",
        image: "/products/ischool.png",
      },
    ],
    features: [
      {
        icon: "GraduationCap",
        title: "Student Information & Front Office",
        description:
          "Manage admission inquiries, converted leads, student profiles, class sections, and session promotions.",
      },
      {
        icon: "BookOpen",
        title: "Academics, Lesson Plans & Homework",
        description:
          "Organize class timetables, subject syllabi, teacher lesson plans, and daily homework tracking.",
      },
      {
        icon: "ClipboardCheck",
        title: "Examinations & Online Tests",
        description:
          "Conduct offline term exams and online examinations with automated result calculation.",
      },
      {
        icon: "Wallet",
        title: "Fees Collection, Income & Expenses",
        description:
          "Track fees awaiting payment, generate instant receipts, and monitor monthly finance distribution.",
      },
      {
        icon: "Users",
        title: "Human Resource & Leave Approvals",
        description:
          "Track daily staff presence, approve staff and student leaves, and manage school payroll.",
      },
      {
        icon: "Smartphone",
        title: "Installable iSchool PWA App",
        description:
          "Supports multi-language switching and one-click app installation for fast desktop and mobile access.",
      },
    ],
    modules: [
      {
        name: "Admissions & Student Core",
        summary: "From front-office enquiry capture to alumni records.",
        capabilities: [
          "Front office inquiry & lead conversion",
          "Student profiles, guardians & IDs",
          "Session promotion & transfer certificates",
        ],
      },
      {
        name: "Classroom, Homework & Exams",
        summary: "Structured tools for teachers and academic coordinators.",
        capabilities: [
          "Lesson plan & syllabus tracking",
          "Daily attendance & leave workflows",
          "Offline & online examination portals",
        ],
      },
      {
        name: "Finance & Human Resource",
        summary: "Clean institutional bookkeeping and staff administration.",
        capabilities: [
          "Fee categories, invoices & due tracking",
          "Income & expense ledger categorization",
          "Staff directory, attendance & leave approvals",
        ],
      },
    ],
    benefits: [
      {
        metricLabel: "Full Visibility",
        title: "Instant Daily Campus Snapshot",
        description:
          "Principals see attendance, pending fees, and leave approvals within seconds of opening iSchool.",
      },
      {
        metricLabel: "Financial Control",
        title: "Accurate Fee & Expense Tracking",
        description:
          "Visual finance charts eliminate guesswork on monthly collections versus operating expenses.",
      },
      {
        metricLabel: "Zero Friction",
        title: "Multi-Language & Installable App",
        description:
          "Switch languages effortlessly and install iSchool directly onto staff devices.",
      },
    ],
    howItWorks: [
      {
        step: "01",
        title: "Set Academic Session & Classes",
        description:
          "Define classes, sections, subjects, and fee schedules for the current academic year.",
      },
      {
        step: "02",
        title: "Import Students & Teachers",
        description:
          "Upload existing student and HR rosters and assign role-based permissions.",
      },
      {
        step: "03",
        title: "Run Daily Operations Seamlessly",
        description:
          "Record attendance, publish lesson plans, collect fees, and generate exam reports.",
      },
    ],
    securityHighlights: [
      "Role-scoped dashboards for Admin, Teachers, Accountants, and Front Office",
      "Encrypted transport and session controls",
      "Automated backups and audit trails on fee edits",
    ],
    technologies: ["Next.js", "TypeScript", "Laravel", "MySQL", "Tailwind CSS"],
    integrations: [
      {
        name: "SMS & Email Alerts",
        category: "Communication",
        description: "Send attendance, fee reminder, and exam notifications to parents.",
      },
      {
        name: "Payment Gateways",
        category: "Finance",
        description: "Optional online tuition collection and receipt verification.",
      },
    ],
    targetAudience: [
      "Primary & Secondary Schools",
      "Colleges & Kindergarten Academies",
      "Multi-Campus Educational Trusts",
    ],
    faqs: [
      {
        question: "Can we migrate student lists from spreadsheets into iSchool?",
        answer:
          "Yes. iSchool supports structured spreadsheet imports so you can onboard students, staff, and fee balances cleanly.",
      },
      {
        question: "Does iSchool support both offline and online exams?",
        answer:
          "Yes. Both traditional mark-based Examinations and Online Examinations modules are included.",
      },
    ],
    demoUrl: "/contact?product=ischool&intent=demo",
    status: "Live",
    featured: true,
    popular: true,
    accentColor: "#B3E719",
    seoTitle: "iSchool — Modern School Management Software | Uddokta Soft",
    seoDescription:
      "Modern School Management Software covering Admissions, Academics, Lesson Plans, Attendance, Exams, Homework, Fees Collection, and HR.",
    ogImage: "/products/ischool.png",
  },

  {
    id: "prod-indenting",
    name: "Indenting Software",
    slug: "indenting-software",
    tagline: "Indent Management Software with Payroll Mobile App.",
    shortDescription:
      "Complete Indenting & L/C Management System for import-export houses, bundled with T/T & L/C trackers, shipments, commissions, inventory, and a companion HR/Payroll mobile app.",
    fullDescription:
      "Indenting Software is engineered for indenting firms, international trading agencies, and industrial machinery distributors. Track total L/Cs opened, USD L/C values, upcoming and latest shipments, deferred payment milestones, quotations, supplier commissions, and warranties in the web portal—paired with a native-feel mobile app for employee check-in/out, leave, and payroll.",
    problemsSolved: [
      "Tracking L/C expiry dates, deferred payments, and shipments across dozens of spreadsheets",
      "Manual calculation of supplier commissions, proforma invoices (PIs), and beneficiary brand values",
      "Disconnected field/office HR attendance and payroll processing",
    ],
    category: "ERP Solutions",
    tags: ["L/C & T/T Tracking", "Shipments", "Commissions", "Payroll Mobile App"],
    logo: "/logos/uddokta-soft-compact.png",
    thumbnail: "/products/indenting-software.png",
    heroImage: "/products/indenting-software.png",
    screenshots: [
      {
        id: "indenting-dash",
        title: "Indenting Portal & Mobile Payroll Companion",
        caption:
          "Side-by-side L/C & Shipment overview with beneficiary distribution analytics and the mobile HRM/Payroll attendance app.",
        category: "Dashboard",
        image: "/products/indenting-software.png",
      },
    ],
    features: [
      {
        icon: "Ship",
        title: "T/T & L/C Lifecycle Management",
        description:
          "Track opened L/Cs, USD values, linked PIs, L/C expiry alerts, and deferred payment schedules.",
      },
      {
        icon: "PackageCheck",
        title: "Upcoming & Latest Shipment Tracking",
        description:
          "Monitor shipment done status, pending payments, and beneficiary brand value distributions.",
      },
      {
        icon: "FileSpreadsheet",
        title: "Quotations, Invoices & Commissions",
        description:
          "Issue client quotations and commercial invoices while tracking supplier/applicant commission payouts.",
      },
      {
        icon: "Smartphone",
        title: "Companion HR & Payroll Mobile App",
        description:
          "Employees clock In/Out, log break times, view attendance summaries, apply for leave, and access payroll on mobile.",
      },
      {
        icon: "Boxes",
        title: "Accounts, Inventory & Demo M/C",
        description:
          "Manage inventory, accounts, demo machinery allocations, warranty claims, and client projects.",
      },
      {
        icon: "ShieldCheck",
        title: "Suppliers, Applicants & Audit Trail",
        description:
          "Maintain structured supplier and buyer applicant directories with full financial traceability.",
      },
    ],
    modules: [
      {
        name: "T/T & L/C Operations",
        summary: "End-to-end import letter of credit and shipment pipeline tracking.",
        capabilities: [
          "Total T/T & L/C list & linked PIs",
          "Upcoming shipments & L/C expiry tracker",
          "Payment pending & deferred payment tracker",
        ],
      },
      {
        name: "Commercial & Machinery",
        summary: "Sales, commission, inventory, and after-sales tracking.",
        capabilities: [
          "Quotations, invoices & commission ledger",
          "Accounts, inventory & demo M/C management",
          "Warranty & project delivery tracking",
        ],
      },
      {
        name: "HRM & Payroll Mobile Suite",
        summary: "Seamless mobile attendance, leave, and salary management.",
        capabilities: [
          "Mobile check-in/check-out & break tracker",
          "Pending leave & attendance approval flows",
          "Automated monthly payroll & payslips",
        ],
      },
    ],
    benefits: [
      {
        metricLabel: "Zero Missed Deadlines",
        title: "Proactive L/C Expiry & Shipment Alerts",
        description:
          "Keep multi-million-dollar L/C pipelines, deferred payments, and PIs visible on one screen.",
      },
      {
        metricLabel: "Mobile Workforce",
        title: "Field & Office Attendance Sync",
        description:
          "Sales engineers and office staff check in via mobile and feed directly into monthly payroll.",
      },
      {
        metricLabel: "Complete Ledger",
        title: "Unified Commissions & Accounts",
        description:
          "Reconcile beneficiary brand volumes, supplier commissions, and warranties without Excel chaos.",
      },
    ],
    howItWorks: [
      {
        step: "01",
        title: "Register Suppliers & Applicants",
        description:
          "Set up buyer applicants, international principals, brands, and employee profiles.",
      },
      {
        step: "02",
        title: "Track PIs, L/Cs & Shipments",
        description:
          "Log proforma invoices, open L/Cs/T/Ts, and monitor payment and shipment milestones.",
      },
      {
        step: "03",
        title: "Automate Commissions & Payroll",
        description:
          "Close settlements and run monthly HR payroll synced from the mobile app.",
      },
    ],
    securityHighlights: [
      "Role-based visibility across Commercial, Accounts, and HR departments",
      "Encrypted multi-currency financial and L/C document records",
      "Audit logs on payment, commission, and payroll approvals",
    ],
    technologies: ["Next.js", "TypeScript", "Laravel", "MySQL", "React Native"],
    integrations: [
      {
        name: "Mobile HR Companion",
        category: "Mobile App",
        description: "Real-time sync between field check-ins, leave requests, and payroll.",
      },
    ],
    targetAudience: [
      "Indenting Houses & Buying Agents",
      "Industrial Machinery & Textile Importers",
      "L/C-Driven Trading & Engineering Firms",
    ],
    faqs: [
      {
        question: "Does it track both T/T and L/C transactions alongside PIs?",
        answer:
          "Yes. You can link PIs to T/T and L/C records, monitor expiry dates, deferred payments, and view USD value breakdowns by brand.",
      },
      {
        question: "Is the Payroll Mobile App included with Indenting Software?",
        answer:
          "Yes. The mobile app provides employee Check In/Out, break tracking, leave approvals, and payroll access synced to the portal.",
      },
    ],
    demoUrl: "/contact?product=indenting-software&intent=demo",
    status: "Live",
    featured: true,
    popular: true,
    accentColor: "#1B4C40",
    seoTitle:
      "Indenting Software — Indent Management Software with Payroll Mobile App | Uddokta Soft",
    seoDescription:
      "Complete Indenting & L/C Management System with T/T & L/C trackers, shipments, commissions, inventory, and an integrated HRM & Payroll mobile app.",
    ogImage: "/products/indenting-software.png",
  },

  {
    id: "prod-masm",
    name: "MASM",
    slug: "masm",
    tagline: "Password-less Multi Account Sharing Platform.",
    shortDescription:
      "Enterprise multi-account sharing and subscription platform featuring AES-256 encrypted credential pools, live 120s session telemetry, expiring cookie monitors, and a companion browser extension.",
    fullDescription:
      "MASM lets teams, agencies, and subscription platforms share managed SaaS accounts securely without exposing raw passwords. Manage service catalogs, encrypted credential pools (AES-256), concurrent live sessions with 120-second heartbeat monitoring, subscription plans, and automated marketing campaigns from a modern command center.",
    problemsSolved: [
      "Sharing raw passwords across team members or subscribers with zero revocation control",
      "Session collisions and unexpected cookie/token expirations breaking user access",
      "Manual subscription tracking, revenue calculation, and user lock enforcement",
    ],
    category: "SaaS Applications",
    tags: ["Password-Less Access", "AES-256 Pools", "Browser Extension", "Subscriptions"],
    logo: "/logos/uddokta-soft-compact.png",
    thumbnail: "/products/masm.png",
    heroImage: "/products/masm.png",
    screenshots: [
      {
        id: "masm-dash",
        title: "MASM Command Center & Analytics",
        caption:
          "Monitor pending approvals, expiring cookies, queue runtime, AES-256 credential pools, live sessions, and revenue analytics.",
        category: "Dashboard",
        image: "/products/masm.png",
      },
    ],
    features: [
      {
        icon: "KeyRound",
        title: "Password-Less Credential Injection",
        description:
          "Grant one-click access through a secure browser extension without ever revealing raw passwords.",
      },
      {
        icon: "ShieldCheck",
        title: "AES-256 Encrypted Account Pools",
        description:
          "Store and rotate shared service cookies and credentials inside encrypted pools with automatic load distribution.",
      },
      {
        icon: "Activity",
        title: "120s Pulse & Live Session Control",
        description:
          "Monitor active sessions, concurrency limits, pending user approvals, and instant user lock actions.",
      },
      {
        icon: "AlertCircle",
        title: "Expiring Cookie Health Alerts",
        description:
          "Surface cookies expiring within 3 days before subscribers experience interruptions.",
      },
      {
        icon: "CreditCard",
        title: "Subscriptions & Revenue Analytics",
        description:
          "Manage active plans, renewals, monthly revenue, expenses, and net profit metrics in real time.",
      },
      {
        icon: "Megaphone",
        title: "Built-In Contacts & Campaigns",
        description:
          "Run onboarding updates and renewal campaigns directly to active contacts from the Marketing module.",
      },
    ],
    modules: [
      {
        name: "Account Pools & Security",
        summary: "Encrypted storage and rotation for shared SaaS services.",
        capabilities: [
          "AES-256 encrypted credential & cookie pools",
          "3-day expiring cookie detection",
          "Extension ZIP delivery & version tracking",
        ],
      },
      {
        name: "Sessions & Subscriptions",
        summary: "Strict concurrency control and subscription lifecycle management.",
        capabilities: [
          "120-second live session heartbeat tracking",
          "User approvals, locks & active plan limits",
          "Queue health & cache telemetry",
        ],
      },
      {
        name: "Finance & Marketing",
        summary: "Track platform revenue alongside customer outreach.",
        capabilities: [
          "Monthly revenue, yearly estimate & net profit KPIs",
          "Contact lists & targeted campaigns",
          "Custom public landing page integration",
        ],
      },
    ],
    benefits: [
      {
        metricLabel: "Zero Password Leaks",
        title: "Access Without Revealing Credentials",
        description:
          "Users authenticate cleanly via the extension while passwords stay encrypted server-side.",
      },
      {
        metricLabel: "Proactive Uptime",
        title: "Early Cookie Expiry Monitoring",
        description:
          "Refresh credentials ahead of 3-day expiration warnings so client access stays uninterrupted.",
      },
      {
        metricLabel: "Full Control",
        title: "Real-Time Session & Plan Enforcement",
        description:
          "Revoke locks or rebalance credential pools immediately as demand scales.",
      },
    ],
    howItWorks: [
      {
        step: "01",
        title: "Add Services & Encrypted Pools",
        description:
          "Configure SaaS services and store session cookies inside AES-256 encrypted pools.",
      },
      {
        step: "02",
        title: "Assign Plans & Distribute Extension",
        description:
          "Approve subscribers, assign plan tiers, and share the packaged browser extension.",
      },
      {
        step: "03",
        title: "Monitor Live Sessions & Revenue",
        description:
          "Track 120s session pulses, expiring cookies, and subscription revenue from one dashboard.",
      },
    ],
    securityHighlights: [
      "AES-256 encryption at rest for stored credential & cookie pools",
      "Password-less browser extension flow preventing plaintext credential exposure",
      "120-second session pulse and instant user lock/revocation controls",
    ],
    technologies: ["Laravel", "PHP", "MySQL", "Redis", "Chrome Extension"],
    integrations: [
      {
        name: "MASM Browser Extension",
        category: "Browser Client",
        description: "Packaged extension ZIP delivering seamless password-less login.",
      },
    ],
    targetAudience: [
      "Digital Agencies Sharing Tool Licenses",
      "SaaS Group-Buy & Access Platforms",
      "Enterprise Teams Managing Shared Accounts",
    ],
    faqs: [
      {
        question: "Do users ever see the underlying account passwords?",
        answer:
          "No. MASM keeps credentials inside AES-256 encrypted pools and authenticates authorized sessions through its companion browser extension.",
      },
      {
        question: "How does MASM prevent session overload or expired logins?",
        answer:
          "It monitors active sessions on a 120-second pulse and flags cookies expiring within 3 days directly on the dashboard.",
      },
    ],
    demoUrl: "/contact?product=masm&intent=demo",
    status: "Live",
    featured: true,
    popular: false,
    accentColor: "#B3E719",
    seoTitle: "MASM — Password-less Multi Account Sharing Platform | Uddokta Soft",
    seoDescription:
      "Password-less Multi Account Sharing Platform with AES-256 encrypted pools, 120s session telemetry, subscription management, and browser extension.",
    ogImage: "/products/masm.png",
  },

  {
    id: "prod-pos-software",
    name: "POS Software",
    slug: "pos-software",
    tagline: "Small to Medium Business Management with POS",
    shortDescription:
      "All-in-one small and medium business management suite uniting POS billing, inventory, sales & purchase, bank & payments, contacts, chart of accounts, import & shipping, and cash flow analytics.",
    fullDescription:
      "POS Software gives small and medium businesses complete operational clarity from counter checkout to financial statements. Track total revenue, expenses, net profit, sales overview, cash flow analytics, recent customer invoices, inventory, import & shipping, and multi-currency tax compliance inside a responsive light & dark workspace.",
    problemsSolved: [
      "Disconnected point-of-sale billing, stock levels, and general accounting ledgers",
      "Delayed visibility into daily net profit, cash flow trends, and customer balances",
      "Manual WhatsApp/SMS/email order alerts, tax setup, and multi-currency invoicing",
    ],
    category: "Business Management Software",
    tags: ["POS Billing", "Inventory", "Accounting", "Cash Flow"],
    logo: "/logos/uddokta-soft-compact.png",
    thumbnail: "/products/pos-software.png",
    heroImage: "/products/pos-software.png",
    screenshots: [
      {
        id: "pos-software-dash",
        title: "POS Software — Executive & Cash Flow Dashboard",
        caption:
          "Live revenue, expense, net profit, sales overview bar chart, cash flow analytics, recent customer transactions, and quick POS drawer.",
        category: "Dashboard",
        image: "/products/pos-software.png",
      },
    ],
    features: [
      {
        icon: "ShoppingCart",
        title: "Fast POS Counter & Quick Billing",
        description:
          "Process walk-in and customer invoices rapidly with one-click POS access, multiple payment methods, and paid/due tracking.",
      },
      {
        icon: "Boxes",
        title: "Inventory, Sales & Purchase",
        description:
          "Control stock levels, supplier purchases, customer sales, and top-selling product performance automatically.",
      },
      {
        icon: "BookOpen",
        title: "Chart of Accounts & Cash Flow",
        description:
          "Built-in chart of accounts, bank & payments reconciliation, and real-time cash flow analytics.",
      },
      {
        icon: "Truck",
        title: "Import, Shipping & Contacts",
        description:
          "Track import shipments alongside structured customer and vendor contact ledgers.",
      },
      {
        icon: "Bell",
        title: "WhatsApp, SMS & Email Notifications",
        description:
          "Built-in WhatsApp, SMS, and Email settings dispatch automated invoice receipts and alerts cleanly.",
      },
      {
        icon: "SunMoon",
        title: "Multi-Currency, Tax & Dark Mode",
        description:
          "Configurable tax management, currency switching, language toggle, and eye-friendly dark & light workspace themes.",
      },
    ],
    modules: [
      {
        name: "POS & Commercial Sales",
        summary: "Counter checkout, walk-in billing, and purchase order management.",
        capabilities: [
          "Quick POS terminal & receipt generation",
          "Sales & purchase order workflows",
          "Recent sales status & top products tracking",
        ],
      },
      {
        name: "Inventory & Import Logistics",
        summary: "End-to-end stock visibility from supplier shipment to counter sale.",
        capabilities: [
          "Real-time stock adjustments & alerts",
          "Import & shipping coordination",
          "Supplier & customer contact balances",
        ],
      },
      {
        name: "Finance, Tax & Settings",
        summary: "Clean double-entry accounting and omnichannel notification controls.",
        capabilities: [
          "Chart of accounts, bank & payment methods",
          "Cash flow analytics & revenue/expense reports",
          "Tax rules, WhatsApp, SMS & Email configuration",
        ],
      },
    ],
    benefits: [
      {
        metricLabel: "Instant Profit View",
        title: "Revenue, Expense & Net Profit at a Glance",
        description:
          "Business owners see daily cash flow, revenue growth, and recent transactions in seconds.",
      },
      {
        metricLabel: "Unified Ops",
        title: "POS Synced Directly to Accounts",
        description:
          "Every counter sale updates inventory, customer ledgers, and your chart of accounts cleanly.",
      },
      {
        metricLabel: "SMB Ready",
        title: "Multi-Currency & Tax Configurable",
        description:
          "Adapts cleanly to local or international retail and service businesses.",
      },
    ],
    howItWorks: [
      {
        step: "01",
        title: "Configure Store, Tax & Accounts",
        description:
          "Set your currency, tax rules, payment methods, chart of accounts, and notification channels.",
      },
      {
        step: "02",
        title: "Import Products & Contacts",
        description:
          "Add inventory items, opening stock, suppliers, and customer contacts.",
      },
      {
        step: "03",
        title: "Sell & Monitor Cash Flow",
        description:
          "Run daily POS billing and track revenue, net profit, and reports in real time.",
      },
    ],
    securityHighlights: [
      "Role-based permissions across cashiers, inventory clerks, and accountants",
      "Traceable transaction numbering and payment audit logs",
      "Encrypted transport and automated database backups",
    ],
    technologies: ["Next.js", "TypeScript", "Laravel", "MySQL", "Tailwind CSS"],
    integrations: [
      {
        name: "WhatsApp, SMS & Email",
        category: "Notifications",
        description: "Built-in settings for customer receipt alerts and updates.",
      },
      {
        name: "Payment Methods & Tax Engine",
        category: "Finance",
        description: "Configurable cash, card, bank, and multi-rate tax rules.",
      },
    ],
    targetAudience: [
      "Retail Shops & Boutiques",
      "Small & Medium Wholesale Businesses",
      "Multi-Currency Trading & Service Stores",
      "Growing SMBs Replacing Spreadsheets",
    ],
    faqs: [
      {
        question: "Does POS Software include accounting and bank reconciliation?",
        answer:
          "Yes. Alongside POS billing and inventory, it includes Bank & Payments, Chart of Accounts, Cash Flow Analytics, and Tax Management.",
      },
      {
        question: "Can we send invoice notifications via WhatsApp, SMS, or Email?",
        answer:
          "Yes. Dedicated WhatsApp, SMS, and Email configuration panels are built directly into System Settings.",
      },
    ],
    demoUrl: "/contact?product=pos-software&intent=demo",
    status: "Live",
    featured: true,
    popular: true,
    accentColor: "#B3E719",
    seoTitle: "POS Software — Small to Medium Business Management with POS | Uddokta Soft",
    seoDescription:
      "Small to Medium Business Management with POS featuring inventory, sales & purchase, chart of accounts, bank & payments, import shipping, and cash flow analytics.",
    ogImage: "/products/pos-software.png",
  },

  {
    id: "prod-google-voice-plus",
    name: "Google Voice Plus (GV+)",
    slug: "google-voice-extension",
    tagline: "Multi-Line Google Voice SMS, Bulk Campaigns, AI & Anti-Ban Extension.",
    shortDescription:
      "Powerful Chrome Manifest V3 extension for USA & Canada (+1 NANP) that manages multiple Google Voice numbers, unified inbox history, Quick SMS, bulk campaigns with dynamic variables & spintax, MMS media, AI writing & spam checking, templates, contacts, delivery logs, and Anti-Ban Shield.",
    fullDescription:
      "Google Voice Plus (GV+) v1.2.0 turns Chrome into a complete multi-line Google Voice outreach and messaging command center. Connect and route multiple Google Voice numbers with bound Gmail accounts inside dedicated extension browser windows, send instant 1-to-1 Quick SMS/MMS or multi-list bulk campaigns with dynamic variables and spintax, write and audit messages with AI Write SMS and AI Spam Check, and protect every line with the built-in Anti-Ban Shield and random sending engine.",
    problemsSolved: [
      "Juggling multiple Google Voice accounts, Chrome profiles, and browser tabs manually to send texts",
      "Risking line restrictions from unthrottled bulk sending, repeated phrasing, or duplicate recipient numbers",
      "Missing centralized contact lists, US/CA validation, templates, MMS media handling, and exportable SMS delivery logs",
    ],
    category: "Communication Platforms",
    tags: ["Google Voice", "Chrome Extension", "Bulk SMS", "AI & Anti-Ban", "MMS Media"],
    logo: "/logos/uddokta-soft-compact.png",
    thumbnail: "/products/google-voice-extension.jpg",
    heroImage: "/products/google-voice-extension.jpg",
    screenshots: [
      {
        id: "gv-quick-sms",
        title: "Quick SMS & MMS Composer",
        caption:
          "Send instant 1-to-1 texts via any connected GV line with AI Write SMS, AI Spam Check, Templates, dynamic variables, Spintax, Emoji, GSM-7 counter, and MMS media attachments (Images, Voice, Video).",
        category: "Interface",
        image: "/products/google-voice-extension.jpg",
      },
      {
        id: "gv-campaign-studio",
        title: "Campaign Studio & Anti-Ban Shield",
        caption:
          "Run multi-list, multi-GV bulk campaigns with Random GV or Round-Robin routing, contact shuffling, random delays (8–20s), mobile deduplication, and Anti-Ban Shield presets (Conservative, Balanced, Tune).",
        category: "Module",
        image: "/products/google-voice-campaign.jpg",
      },
      {
        id: "gv-inbox",
        title: "Inbox & GV History Import",
        caption:
          "Pull incoming SMS conversations and outgoing thread previews directly from Google Voice across 30, 90, or 365 days with filters (Received, All Imported, Unread, US/CA +1), search, and CSV export.",
        category: "Interface",
        image: "/products/google-voice-inbox.jpg",
      },
      {
        id: "gv-contacts",
        title: "Contacts & US/CA Auto-Detect",
        caption:
          "Manage multiple contact lists with CSV/JSON import & export, automatic USA/Canada detection, auto-remove non-US/CA numbers, auto-dedupe, and delivery status filtering (Sent OK, Failed, Rejected/Spam).",
        category: "Module",
        image: "/products/google-voice-contacts.jpg",
      },
      {
        id: "gv-lines",
        title: "Multi-GV Lines & Extension Browser Router",
        caption:
          "Auto-detect active Google Voice numbers, scan multi-account Chrome sessions (/u/0..4/), launch dedicated Extension GV Browser windows, verify live Gmail identity, and repair content-script bridges.",
        category: "Module",
        image: "/products/google-voice-lines.jpg",
      },
      {
        id: "gv-logs",
        title: "SMS History, Activity Logs & Backup",
        caption:
          "Audit every Quick SMS and Campaign message with Sent/Failed counts, filterable search, pagination, CSV export, and Manifest V3 / Schema v3 backup controls.",
        category: "Dashboard",
        image: "/products/google-voice-logs.jpg",
      },
    ],
    features: [
      {
        icon: "Smartphone",
        title: "Multi-GV Lines & Browser Router",
        description:
          "Connect multiple Google Voice numbers and Gmail accounts, scan multi-account sessions (/u/0..4/), launch dedicated Extension GV Browser windows, and verify live identity before sending.",
      },
      {
        icon: "Send",
        title: "Quick SMS & Bulk Campaign Studio",
        description:
          "Send instant 1-to-1 texts or multi-list bulk campaigns across multiple GV lines with Random GV or Round-Robin rotation, contact shuffling, and mobile deduplication.",
      },
      {
        icon: "Sparkles",
        title: "AI Write SMS & AI Spam Check",
        description:
          "Generate engaging outreach copy with AI Write SMS, run pre-send AI Spam Checks to flag risky wording, and save reusable SMS templates right inside the composer.",
      },
      {
        icon: "ShieldCheck",
        title: "Built-In Anti-Ban Shield",
        description:
          "Choose Conservative, Balanced, or custom Tune rules enforcing hourly caps per line, batch breaks every 10 SMS (60–150s), random delays (8–20s), 24h recipient cooldown, and auto-pause after 3 fails.",
      },
      {
        icon: "Layers",
        title: "Dynamic Variables, Spintax & MMS Media",
        description:
          "Personalize messages with {{first_name}}, {{last_name}}, {{mobile_no}}, {{company_name}}, {{email}}, {{profession}}, {{country}}, {Hi|Hello|Hey} spintax, emoji, GSM-7 counter, and Image/Voice/Video MMS.",
      },
      {
        icon: "BarChart3",
        title: "Inbox, Contacts & Activity Logs",
        description:
          "Import 30/90/365-day GV inbox threads, organize contact lists with CSV/JSON import-export and US/CA auto-validation, and track every Sent/Failed message with filterable CSV reports.",
      },
    ],
    modules: [
      {
        name: "Quick SMS & MMS Composer",
        summary: "Fast 1-to-1 texting workspace connected directly to any active Google Voice line.",
        capabilities: [
          "Send From GV Number selector with live daily quota (e.g. 0/25 today)",
          "USA/Canada (+1) auto-format & contact search",
          "AI Write SMS, AI Spam Check & reusable Templates",
          "Dynamic variables, Spintax, Emoji, GSM-7 counter & Image/Voice/Video MMS",
        ],
      },
      {
        name: "Campaign Studio & Anti-Ban Shield",
        summary: "Multi-list, multi-GV bulk outreach engine built for safer deliverability.",
        capabilities: [
          "Select single or multiple contact lists & sender GV numbers",
          "Random GV / Round-Robin routing, Shuffle Contacts & Dedupe Mobiles",
          "Configurable random sending delay (e.g. 8–20 sec between SMS)",
          "Anti-Ban Shield: max/hr per line, batch breaks, 24h cooldown & auto-pause",
        ],
      },
      {
        name: "Inbox & History Import",
        summary: "Centralized message thread viewer for incoming and historical GV conversations.",
        capabilities: [
          "Import 30 / 90 / 365 days of Google Voice history",
          "Optional outgoing thread preview import",
          "Filter by Received, All Imported, Unread, US/CA (+1) & date windows",
          "Full-text search, pagination & CSV export",
        ],
      },
      {
        name: "Contacts, GV Lines & Delivery Logs",
        summary: "Full operational control over audiences, Google sessions, and campaign reporting.",
        capabilities: [
          "Multiple contact lists with CSV / JSON import & export",
          "US/CA Auto-Detect, Auto-Remove Non-US/CA & Auto-Dedupe",
          "Delivery status filters (Sent OK, Failed, Rejected/Spam, Remove Failed)",
          "Tab connectivity diagnostics, Reconnect Bridge & Schema v3 backup",
        ],
      },
    ],
    benefits: [
      {
        metricLabel: "Multi-Line Scale",
        title: "One Extension, Multiple Google Voice Lines",
        description:
          "Manage, verify, and rotate multiple bound Gmail/GV numbers cleanly without manual profile switching or broken iframes.",
      },
      {
        metricLabel: "Line Protection",
        title: "Smarter Deliverability & Anti-Ban Controls",
        description:
          "Combine AI Spam Check, message spintax, random delays, batch breaks, 24h cooldowns, and auto-pause to safeguard every sender line.",
      },
      {
        metricLabel: "Full Observability",
        title: "Transparent Campaign & Delivery Auditing",
        description:
          "Track Sent vs. Failed counts per line and export contacts, imported inbox threads, or delivery logs to CSV in one click.",
      },
    ],
    howItWorks: [
      {
        step: "01",
        title: "Connect Google Voice Line(s)",
        description:
          "Install the Chrome MV3 extension, sign in via Google Auto-Detect or scan multi-account sessions (/u/0..4/), and launch the dedicated Extension GV Browser window.",
      },
      {
        step: "02",
        title: "Import Contacts & Prepare Templates",
        description:
          "Upload CSV/JSON contact lists with US/CA auto-detection and deduplication, then draft reusable SMS/MMS templates with AI Write SMS, variables, and spintax.",
      },
      {
        step: "03",
        title: "Send, Protect & Track Results",
        description:
          "Run 1-to-1 Quick SMS or Anti-Ban–protected multi-GV campaigns, import inbox replies, and export delivery activity logs anytime.",
      },
    ],
    securityHighlights: [
      "Chrome Manifest V3 extension architecture with local Schema v3 storage and backup",
      "Dedicated Extension GV Browser window isolates Google sessions cleanly without iframe hacks",
      "Live Gmail identity verification before sending, plus AI Spam Check and Anti-Ban auto-pause",
    ],
    technologies: ["Chrome MV3", "JavaScript", "Google Voice", "AI Assist", "Schema v3"],
    integrations: [
      {
        name: "Google Voice (US/CA +1 NANP)",
        category: "Messaging",
        description: "Direct multi-line SMS, MMS, and 30/90/365-day inbox history sync.",
      },
      {
        name: "CSV & JSON Data Pipelines",
        category: "Contacts & Reports",
        description: "Import and export contact lists, inbox threads, and delivery logs cleanly.",
      },
      {
        name: "Optional Google OAuth2",
        category: "Authentication",
        description: "Optional Client ID configuration for seamless account detection.",
      },
    ],
    targetAudience: [
      "USA & Canada Sales & Outreach Teams",
      "Local Service & Real Estate Operators",
      "E-Commerce & Customer Follow-Up Desks",
      "Agencies Managing Multiple GV Lines",
    ],
    faqs: [
      {
        question: "Can Google Voice Plus handle multiple Google Voice numbers at once?",
        answer:
          "Yes. GV Lines lets you auto-detect your primary account, scan multi-account Chrome sessions (/u/0..4/), connect additional Gmail accounts, or add GV numbers manually with dedicated Extension GV Browser windows.",
      },
      {
        question: "How does the Anti-Ban Shield protect my numbers?",
        answer:
          "Campaign Studio includes Conservative, Balanced, and custom Tune presets with hourly send caps per line, batch breaks every 10 SMS (60–150s), random sending delays (8–20s), contact shuffling, deduplication, 24h recipient cooldown, and auto-pause after 3 consecutive failures.",
      },
      {
        question: "Does it support MMS media, dynamic variables, and spintax?",
        answer:
          "Yes. Both Quick SMS and Campaign Studio support Images, Voice, and Video MMS attachments, reusable templates, emoji, GSM-7 character counting, spintax ({Hi|Hello|Hey}), and contact variables including {{first_name}}, {{last_name}}, {{mobile_no}}, {{company_name}}, {{email}}, {{profession}}, and {{country}}.",
      },
      {
        question: "Which regions and browser platform are supported?",
        answer:
          "Google Voice Plus (GV+) v1.2.0 is built on Chrome Manifest V3 specifically for USA and Canada (+1 NANP) numbers with built-in auto-detection and cleanup for non-US/CA numbers.",
      },
    ],
    demoUrl: "/contact?product=google-voice-extension&intent=demo",
    status: "Live",
    featured: true,
    popular: true,
    accentColor: "#B3E719",
    seoTitle: "Google Voice Plus (GV+) — Multi-Line SMS, Campaign & Anti-Ban Extension | Uddokta Soft",
    seoDescription:
      "Manage multiple Google Voice numbers, unified inbox, Quick SMS/MMS, bulk campaigns with variables & spintax, AI Write SMS, AI Spam Check, contacts, logs, and Anti-Ban Shield.",
    ogImage: "/products/google-voice-extension.jpg",
  },
];

export function getProductBySlug(slug: string): SoftwareProduct | undefined {
  return products.find((product) => product.slug === slug);
}

export function getFeaturedProducts(): SoftwareProduct[] {
  return products.filter((product) => product.featured);
}

export function getAllProductTags(): string[] {
  const tagSet = new Set<string>();
  for (const product of products) {
    for (const tag of product.tags) {
      tagSet.add(tag);
    }
  }
  return Array.from(tagSet).sort();
}
