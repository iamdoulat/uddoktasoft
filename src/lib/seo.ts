import type { Metadata } from "next";
import type { SoftwareProduct } from "@/types/product";

export const SITE_CONFIG = {
  name: "Uddokta Soft",
  // Alternate names Google may use for the site name (most preferred first).
  // Keep the lowercase domain last so Google falls back to it instead of guessing.
  alternateNames: ["UddoktaSoft", "Uddokta Soft Ltd", "uddoktasoft.com"],
  tagline: "Empowering Businesses, Elevating Success.",
  description:
    "Uddokta Soft designs and engineers intelligent business software, independent SaaS products, and custom enterprise platforms that simplify complex workflows and help organizations grow with confidence.",
  // Search-result snippet (kept under ~155 characters so Google doesn't truncate it).
  searchDescription:
    "Uddokta Soft builds POS, school & madrasha management, e-commerce, SMS and indent software — plus custom web apps and SaaS platforms for growing businesses.",
  url: "https://uddoktasoft.com",
  email: "sales@uddoktasoft.com",
  salesEmail: "sales@uddoktasoft.com",
  phone: process.env.NEXT_PUBLIC_COMPANY_PHONE?.trim() || "+880-9696-046320",
  whatsapp: "+8801851046320",
  whatsappUrl: "https://wa.me/8801851046320",
  location: "Dhaka, Bangladesh (Global Remote Engineering)",
  social: {
    x: "https://x.com/myuddoktasoft",
    facebook: "https://facebook.com/myuddoktasoft",
    instagram: "https://www.instagram.com/myuddoktasoft",
    linkedin: "https://linkedin.com/company/myuddoktasoft",
  },
};

export function createPageMetadata({
  title,
  description,
  path = "/",
  ogImage = "/logos/uddokta-soft-logo.png",
}: {
  title: string;
  description: string;
  path?: string;
  ogImage?: string;
}): Metadata {
  const canonicalUrl = `${SITE_CONFIG.url}${path}`;
  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      type: "website",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.name,
    alternateName: SITE_CONFIG.alternateNames,
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}/logos/uddokta-soft-logo.png`,
    slogan: SITE_CONFIG.tagline,
    description: SITE_CONFIG.description,
    email: SITE_CONFIG.email,
    sameAs: [
      SITE_CONFIG.social.facebook,
      SITE_CONFIG.social.instagram,
      SITE_CONFIG.social.linkedin,
      SITE_CONFIG.social.x,
    ],
    contactPoint: {
      "@type": "ContactPoint",
      email: SITE_CONFIG.email,
      contactType: "customer support",
    },
  };
}

/**
 * `WebSite` structured data for the home page. This is the primary signal Google
 * uses to pick the site name shown above a search result; without it Google
 * falls back to the domain name (e.g. "uddoktasoft.com").
 * https://developers.google.com/search/docs/appearance/site-names
 */
export function buildWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.name,
    alternateName: SITE_CONFIG.alternateNames,
    url: `${SITE_CONFIG.url}/`,
  };
}

export function buildBreadcrumbJsonLd(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_CONFIG.url}${item.url}`,
    })),
  };
}

export function buildProductJsonLd(product: SoftwareProduct) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: product.name,
    applicationCategory: product.category,
    operatingSystem: "Web, Cloud, Mobile",
    description: product.shortDescription,
    url: `${SITE_CONFIG.url}/products/${product.slug}`,
    author: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
    },
  };
}

/**
 * Safely serializes JSON-LD for inline `<script type="application/ld+json">` tags
 * by escaping `<` characters to prevent script breakout / XSS.
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
