export type ProductStatus = "Live" | "Beta" | "Upcoming";

export type ProductCategory =
  | "Business Management Software"
  | "Education Management Software"
  | "ERP Solutions"
  | "CRM Software"
  | "HR & Payroll Software"
  | "Communication Platforms"
  | "Marketing Automation"
  | "SaaS Applications"
  | "Custom Software Solutions";

export interface ProductScreenshot {
  id: string;
  title: string;
  caption: string;
  category: "Dashboard" | "Interface" | "Mobile" | "Module";
  image: string;
}

export interface ProductFeature {
  icon: string;
  title: string;
  description: string;
  screenshot?: string;
}

export interface ProductModule {
  name: string;
  summary: string;
  capabilities: string[];
}

export interface ProductBenefit {
  metricLabel: string;
  title: string;
  description: string;
}

export interface ProductIntegration {
  name: string;
  category: string;
  description: string;
}

export interface ProductPricingPlan {
  name: string;
  priceMonthly: string;
  priceAnnual?: string;
  description: string;
  highlighted?: boolean;
  ctaLabel: string;
  features: string[];
}

export interface ProductTestimonial {
  quote: string;
  authorName: string;
  designation: string;
  company: string;
  verifiedLabel: string;
}

export interface ProductFAQ {
  question: string;
  answer: string;
}

export interface ProductStep {
  step: string;
  title: string;
  description: string;
}

export interface SoftwareProduct {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  problemsSolved: string[];
  category: ProductCategory;
  tags: string[];
  logo: string;
  thumbnail: string;
  heroImage: string;
  screenshots: ProductScreenshot[];
  features: ProductFeature[];
  modules: ProductModule[];
  benefits: ProductBenefit[];
  howItWorks: ProductStep[];
  securityHighlights: string[];
  technologies: string[];
  integrations?: ProductIntegration[];
  targetAudience: string[];
  pricing?: ProductPricingPlan[];
  testimonials?: ProductTestimonial[];
  faqs: ProductFAQ[];
  demoUrl?: string;
  websiteUrl?: string;
  documentationUrl?: string;
  status: ProductStatus;
  featured: boolean;
  popular?: boolean;
  accentColor: string;
  seoTitle: string;
  seoDescription: string;
  ogImage: string;
}
