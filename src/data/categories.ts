import type { ProductCategory } from "@/types/product";
import { products } from "./products";

export interface CategoryInfo {
  name: ProductCategory;
  slug: string;
  description: string;
  icon: string;
  productCount: number;
}

const categoryMeta: Array<{
  name: ProductCategory;
  slug: string;
  description: string;
  icon: string;
}> = [
  {
    name: "Business Management Software",
    slug: "business-management",
    description:
      "Unified operational suites for invoicing, project margins, retainers, and executive oversight.",
    icon: "Briefcase",
  },
  {
    name: "Education Management Software",
    slug: "education-management",
    description:
      "Purpose-built campus ERPs for schools, colleges, and specialized residential madrashas.",
    icon: "GraduationCap",
  },
  {
    name: "ERP Solutions",
    slug: "erp-solutions",
    description:
      "Multi-branch inventory, point-of-sale, procurement, and double-entry financial systems.",
    icon: "Boxes",
  },
  {
    name: "CRM Software",
    slug: "crm-software",
    description:
      "Pipeline-first customer relationship and SLA support workspaces for B2B growth teams.",
    icon: "Handshake",
  },
  {
    name: "HR & Payroll Software",
    slug: "hr-payroll",
    description:
      "Automated attendance tracking, shift rosters, leave approvals, and monthly payroll.",
    icon: "Users",
  },
  {
    name: "Communication Platforms",
    slug: "communication-platforms",
    description:
      "High-deliverability transactional email routing, webhook queues, and notification infrastructure.",
    icon: "Mail",
  },
  {
    name: "Marketing Automation",
    slug: "marketing-automation",
    description:
      "Lifecycle engagement journeys, segmented campaign workflows, and conversion analytics.",
    icon: "Megaphone",
  },
  {
    name: "SaaS Applications",
    slug: "saas-applications",
    description:
      "Multi-tenant cloud platforms including interactive learning and content management systems.",
    icon: "Cloud",
  },
  {
    name: "Custom Software Solutions",
    slug: "custom-software",
    description:
      "Bespoke web, mobile, and API platforms tailored cleanly around proprietary business models.",
    icon: "Code2",
  },
];

export const categories: CategoryInfo[] = categoryMeta.map((cat) => ({
  ...cat,
  productCount: products.filter((p) => p.category === cat.name).length,
}));
