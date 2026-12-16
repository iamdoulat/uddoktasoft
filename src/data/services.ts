export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon: string;
  deliverables: string[];
  technologies: string[];
}

export const services: ServiceItem[] = [
  {
    id: "srv-custom-software",
    slug: "custom-software-development",
    title: "Custom Software Development",
    shortDescription:
      "Tailored software platforms engineered from first principles around your exact operational workflows and compliance rules.",
    fullDescription:
      "When off-the-shelf tools force awkward workarounds, we architect and build dedicated business applications designed for speed, reliability, and long-term maintainability.",
    icon: "Cpu",
    deliverables: [
      "Domain modeling & technical architecture",
      "Role-based internal & external portals",
      "Automated reporting & audit workflows",
    ],
    technologies: ["TypeScript", "Next.js", "Laravel", "PostgreSQL"],
  },
  {
    id: "srv-web-app",
    slug: "web-application-development",
    title: "Web Application Development",
    shortDescription:
      "Fast, SEO-friendly, accessible web applications built with modern React, Next.js, and resilient backend APIs.",
    fullDescription:
      "From customer-facing portals to complex data workspaces, we build responsive web apps engineered for crisp interactions and strong Core Web Vitals.",
    icon: "Globe",
    deliverables: [
      "Server-rendered & static hybrid web apps",
      "Interactive dashboards & data visualizations",
      "Responsive mobile-first UI architecture",
    ],
    technologies: ["Next.js", "React", "Tailwind CSS", "Node.js"],
  },
  {
    id: "srv-saas",
    slug: "saas-product-development",
    title: "SaaS Product Development",
    shortDescription:
      "Multi-tenant SaaS architectures featuring subscription billing, tenant isolation, onboarding flows, and analytics.",
    fullDescription:
      "As builders of our own independent SaaS products, we bring battle-tested multi-tenancy, billing webhooks, and product telemetry practices to your SaaS launch.",
    icon: "Layers",
    deliverables: [
      "Multi-tenant database & auth isolation",
      "Subscription billing & metered usage",
      "Self-serve onboarding & admin consoles",
    ],
    technologies: ["Next.js", "PostgreSQL", "Redis", "Docker"],
  },
  {
    id: "srv-mobile",
    slug: "mobile-application-development",
    title: "Mobile Application Development",
    shortDescription:
      "Cross-platform iOS and Android companion apps designed for field operations, guardians, and enterprise teams.",
    fullDescription:
      "Extend your web platforms into pockets with offline-capable mobile experiences, push notifications, and biometric security.",
    icon: "Smartphone",
    deliverables: [
      "iOS & Android cross-platform builds",
      "Push alerts & offline sync queues",
      "App Store & Play Store release pipelines",
    ],
    technologies: ["React Native", "TypeScript", "REST & GraphQL"],
  },
  {
    id: "srv-enterprise",
    slug: "enterprise-solutions",
    title: "Enterprise Solutions",
    shortDescription:
      "High-reliability ERP, multi-branch operations, and legacy system modernization for established organizations.",
    fullDescription:
      "We modernize fragmented legacy systems into unified enterprise platforms with strict access governance, high availability, and clean data migration.",
    icon: "Building2",
    deliverables: [
      "Legacy data migration & validation",
      "Multi-branch governance & SSO",
      "High-volume ledger & inventory systems",
    ],
    technologies: ["Laravel", "PostgreSQL", "Redis", "AWS"],
  },
  {
    id: "srv-api",
    slug: "api-development-integration",
    title: "API Development & Integration",
    shortDescription:
      "Secure RESTful APIs, webhook pipelines, payment gateways, and third-party ERP/CRM system synchronization.",
    fullDescription:
      "Connect disconnected tools reliably using idempotent webhooks, rate-limited APIs, and clean data transformation pipelines.",
    icon: "Webhook",
    deliverables: [
      "OpenAPI documented REST services",
      "Payment, SMS & logistics integrations",
      "Idempotent webhook & queue workers",
    ],
    technologies: ["Node.js", "Express.js", "PHP", "Redis"],
  },
  {
    id: "srv-uiux",
    slug: "ui-ux-design",
    title: "UI/UX Design",
    shortDescription:
      "Research-backed interface systems, interactive prototypes, and accessible design token libraries built for clarity.",
    fullDescription:
      "We turn dense business rules into calm, intuitive interfaces—establishing scalable component libraries that keep engineering velocity high.",
    icon: "Palette",
    deliverables: [
      "User flows & interactive wireframes",
      "Design token systems & UI kits",
      "WCAG-aligned accessibility audits",
    ],
    technologies: ["Figma", "Tailwind CSS", "Design Systems"],
  },
  {
    id: "srv-cloud",
    slug: "cloud-devops-solutions",
    title: "Cloud & DevOps Solutions",
    shortDescription:
      "Containerized deployments, CI/CD automation, Cloudflare edge security, and automated disaster-recovery backups.",
    fullDescription:
      "Keep applications fast and resilient with reproducible infrastructure, zero-downtime release workflows, and proactive uptime monitoring.",
    icon: "CloudCog",
    deliverables: [
      "Dockerized CI/CD pipelines",
      "Cloudflare WAF & CDN optimization",
      "Automated backups & observability",
    ],
    technologies: ["AWS", "Cloudflare", "Docker", "Linux", "GitHub"],
  },
  {
    id: "srv-support",
    slug: "software-maintenance-support",
    title: "Software Maintenance & Support",
    shortDescription:
      "Ongoing security patching, performance tuning, dependency upgrades, and SLA-backed technical stewardship.",
    fullDescription:
      "Software is a living asset. Our engineering team provides continuous monitoring, proactive bug resolution, and iterative feature enhancements.",
    icon: "LifeBuoy",
    deliverables: [
      "Security & framework dependency updates",
      "Database query & Core Web Vitals tuning",
      "Dedicated issue triage & SLA support",
    ],
    technologies: ["GitHub Actions", "Monitoring", "Automated Testing"],
  },
];
