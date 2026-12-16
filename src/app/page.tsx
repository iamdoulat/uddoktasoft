import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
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
  title: "Uddokta Soft — Software Company & SaaS Product Platform",
  description:
    "Uddokta Soft designs and engineers intelligent business software, independent SaaS products, and custom enterprise platforms that move businesses forward.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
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
