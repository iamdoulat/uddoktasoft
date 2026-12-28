export interface CompanyStat {
  label: string;
  value: string;
  note: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface TechCategory {
  category: string;
  description: string;
  items: { name: string; badge: string }[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  designation: string;
  company: string;
  productUsed: string;
  isPlaceholder: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface SupportedVerticalItem {
  name: string;
  suite: string;
  slug: string;
  code: string;
}

export interface EcosystemIntegrationItem {
  name: string;
  role: string;
  monogram: string;
  accent: "forest" | "lime" | "coral";
}

export const supportedVerticals: SupportedVerticalItem[] = [
  { name: "Omnichannel Messaging", suite: "BipSMS", slug: "bipsms", code: "SMS" },
  { name: "Online Storefront", suite: "E-Commerce", slug: "ecommerce", code: "SHOP" },
  { name: "Madrasha Management", suite: "iMadrasha", slug: "imadrasha", code: "MDR" },
  { name: "School Management", suite: "iSchool", slug: "ischool", code: "EDU" },
  { name: "Indent & HR Payroll", suite: "Indenting Software", slug: "indenting-software", code: "IND" },
  { name: "Password-Less Access", suite: "MASM", slug: "masm", code: "IAM" },
  { name: "POS & Business Ops", suite: "POS Software", slug: "pos-software", code: "POS" },
  { name: "Google Voice Extension", suite: "Google Voice Plus", slug: "google-voice-extension", code: "GV+" },
];

export const ecosystemIntegrations: EcosystemIntegrationItem[] = [
  { name: "Next.js & React", role: "App Router SSR", monogram: "NX", accent: "forest" },
  { name: "Cloudflare Edge", role: "DNS, CDN & WAF", monogram: "CF", accent: "lime" },
  { name: "AWS Cloud", role: "Compute & S3", monogram: "AW", accent: "coral" },
  { name: "PostgreSQL", role: "Relational Core", monogram: "PG", accent: "forest" },
  { name: "Redis Cache", role: "Queues & Pub/Sub", monogram: "RD", accent: "coral" },
  { name: "Docker Engine", role: "Container Runtime", monogram: "DK", accent: "lime" },
  { name: "Stripe Billing", role: "Payments & Webhooks", monogram: "ST", accent: "forest" },
  { name: "GitHub Actions", role: "CI/CD Pipelines", monogram: "GH", accent: "lime" },
];

export const companyOverview = {
  eyebrow: "ABOUT UDDOKTA SOFT",
  title: "Engineering Independent Software Products & Enterprise Platforms",
  mission:
    "To empower businesses and institutions with dependable, thoughtfully designed software that removes operational friction and elevates everyday execution.",
  vision:
    "To be a trusted international software engineering studio recognized equally for our own independent SaaS platforms and bespoke enterprise solutions.",
  description:
    "Uddokta Soft is a product-driven software company combining domain research, clean interface design, and resilient full-stack engineering. Unlike traditional agencies that only ship one-off code, we actively build, maintain, and evolve our own suite of multi-tenant software products—bringing product-grade rigor to every client engagement.",
  approachPoints: [
    "Product-first architecture built for multi-year maintainability",
    "Human-centered UI systems that reduce staff training time",
    "Security-by-default data isolation, audit logging, and backups",
    "Transparent sprint execution from discovery to post-launch care",
  ],
};

export const companyStats: CompanyStat[] = [
  {
    label: "Independent Products",
    value: "8 Suites",
    note: "Active software products in our catalog",
  },
  {
    label: "Core Domains",
    value: "9 Verticals",
    note: "Education, ERP, HR, CRM, SaaS & Infra",
  },
  {
    label: "Delivery Lifecycle",
    value: "7 Stages",
    note: "Structured end-to-end engineering process",
  },
  {
    label: "Product Ownership",
    value: "100% In-House",
    note: "Owned, engineered, and maintained internally",
  },
];

export const whyChooseUsItems = [
  {
    icon: "Target",
    title: "Business-Focused Software Solutions",
    description:
      "Every module is designed around real financial, academic, and operational KPIs rather than vanity features.",
  },
  {
    icon: "Layers",
    title: "Scalable Multi-Tenant Architecture",
    description:
      "Clean relational data models, caching layers, and modular APIs ready to grow from one branch to regional scale.",
  },
  {
    icon: "Cpu",
    title: "Modern, Proven Technologies",
    description:
      "We pair TypeScript, Next.js, React, Node.js, and Laravel with PostgreSQL, Redis, and Dockerized cloud infrastructure.",
  },
  {
    icon: "Sparkles",
    title: "User-Friendly Interfaces",
    description:
      "Keyboard-friendly workflows, responsive mobile layouts, and crisp visual hierarchy that teams adopt quickly.",
  },
  {
    icon: "ShieldCheck",
    title: "Security-Focused Development",
    description:
      "Role-based permissions, encrypted transport, signed webhooks, and immutable audit trails built in from day one.",
  },
  {
    icon: "LifeBuoy",
    title: "Reliable Technical Support",
    description:
      "Dedicated onboarding guidance, structured issue response, and clear technical documentation.",
  },
  {
    icon: "RefreshCw",
    title: "Continuous Product Improvements",
    description:
      "Because we own and operate SaaS platforms ourselves, our codebases evolve continuously with real feedback.",
  },
];

export const developmentProcess: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery & Consultation",
    description: "Map business goals, user roles, operational bottlenecks, and compliance constraints.",
  },
  {
    number: "02",
    title: "Planning & Strategy",
    description: "Define system architecture, database schemas, milestones, and integration contracts.",
  },
  {
    number: "03",
    title: "UI/UX Design",
    description: "Craft accessible design systems, interactive prototypes, and responsive screen flows.",
  },
  {
    number: "04",
    title: "Development",
    description: "Engineer clean, type-safe frontend and backend modules in transparent sprint increments.",
  },
  {
    number: "05",
    title: "Quality Assurance",
    description: "Run automated checks, cross-device responsiveness audits, and security verification.",
  },
  {
    number: "06",
    title: "Deployment",
    description: "Launch via containerized CI/CD pipelines with zero-downtime DNS, SSL, and monitoring.",
  },
  {
    number: "07",
    title: "Ongoing Support",
    description: "Provide proactive updates, backups, performance tuning, and feature evolution.",
  },
];

export const technologiesStack: TechCategory[] = [
  {
    category: "Frontend",
    description: "Fast, accessible, type-safe interfaces and design systems",
    items: [
      { name: "Next.js", badge: "NX" },
      { name: "React", badge: "RC" },
      { name: "TypeScript", badge: "TS" },
      { name: "JavaScript", badge: "JS" },
      { name: "Tailwind CSS", badge: "TW" },
    ],
  },
  {
    category: "Backend",
    description: "Resilient APIs, multi-tenant business logic, and queue workers",
    items: [
      { name: "Node.js", badge: "ND" },
      { name: "Laravel", badge: "LV" },
      { name: "PHP", badge: "PHP" },
      { name: "Express.js", badge: "EX" },
    ],
  },
  {
    category: "Database",
    description: "ACID-compliant relational storage, documents, and high-speed caching",
    items: [
      { name: "MySQL", badge: "MY" },
      { name: "PostgreSQL", badge: "PG" },
      { name: "MongoDB", badge: "MG" },
      { name: "Redis", badge: "RD" },
    ],
  },
  {
    category: "Infrastructure",
    description: "Edge routing, container orchestration, and automated CI/CD",
    items: [
      { name: "AWS", badge: "AWS" },
      { name: "Cloudflare", badge: "CF" },
      { name: "Docker", badge: "DK" },
      { name: "Linux", badge: "LX" },
      { name: "GitHub", badge: "GH" },
    ],
  },
];

export const sampleTestimonials: TestimonialItem[] = [];

export const homepageFaqs: FAQItem[] = [
  {
    question: "How do Uddokta Soft's independent software products work?",
    answer:
      "Each product in our directory is a self-contained, production-engineered platform built and maintained by Uddokta Soft. You can adopt an individual suite—such as BipSMS, iSchool, iMadrasha, Indenting Software, E-Commerce, MASM, POS Software, or Google Voice Plus (GV+)—as a managed SaaS subscription, browser extension, or dedicated deployment.",
  },
  {
    question: "Can we request a live product demonstration before committing?",
    answer:
      "Yes. Every product page includes a Request a Demo flow where our specialists walk through your exact use cases, module requirements, and data migration questions.",
  },
  {
    question: "How does software licensing work—cloud SaaS or self-hosted?",
    answer:
      "Depending on the product and your organization's compliance policies, we support managed cloud SaaS plans as well as dedicated single-tenant cloud or institutional deployments.",
  },
  {
    question: "Do you also build custom software or customize existing products?",
    answer:
      "Yes. Alongside our flagship products, our engineering team delivers custom web applications, API integrations, and tailored enterprise extensions built on your operational requirements.",
  },
  {
    question: "What integrations are supported out of the box?",
    answer:
      "Supported integrations vary by product and include payment gateways, SMS providers, biometric/RFID attendance hooks, thermal POS hardware, and REST/webhook endpoints.",
  },
  {
    question: "How do implementation and data migration work?",
    answer:
      "We follow a structured onboarding checklist: environment configuration, validated spreadsheet/database import, role training, and parallel go-live verification.",
  },
  {
    question: "What level of technical support do you provide after launch?",
    answer:
      "All active products and client engagements include structured issue tracking, regular security and framework updates, encrypted backup policies, and optional SLA support.",
  },
  {
    question: "How are product licensing & custom engineering priced?",
    answer:
      "Pricing depends on seat counts, active modules, and cloud or single-tenant hosting requirements. Contact our solutions team for a tailored institutional or enterprise proposal.",
  },
];
