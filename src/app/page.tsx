import type { Metadata } from "next";
import { buildWebSiteJsonLd, createPageMetadata, serializeJsonLd } from "@/lib/seo";
import { HeroSection } from "@/components/home/HeroShowcase";
import { PartnersSection } from "@/components/home/PartnersSection";
import { AboutSection } from "@/components/home/AboutSection";
import { FeaturedProductsSection } from "@/components/home/FeaturedProductsSection";
import { CategoriesSection } from "@/components/home/CategoriesSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { WhyChooseUsSection } from "@/components/home/WhyChooseUsSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { TechnologySection } from "@/components/home/TechnologySection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { BlogSection } from "@/components/home/BlogSection";
import { FAQSection } from "@/components/home/FAQSection";
import { CTASection } from "@/components/home/CTASection";

export const metadata: Metadata = createPageMetadata({
  title: "Uddokta Soft — POS, School & E-commerce Software Company",
  description:
    "Uddokta Soft builds POS, school & madrasha management, e-commerce, SMS and indent software — plus custom web apps and SaaS platforms for growing businesses.",
  path: "/",
});

export default function HomePage() {
  const webSiteJsonLd = buildWebSiteJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(webSiteJsonLd) }}
      />
      <HeroSection />
      <PartnersSection />
      <AboutSection />
      <FeaturedProductsSection />
      <CategoriesSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <ProcessSection />
      <TechnologySection />
      <TestimonialsSection />
      <BlogSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
