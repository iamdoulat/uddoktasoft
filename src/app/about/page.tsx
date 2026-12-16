import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, Eye, ShieldCheck } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ProcessSection } from "@/components/home/ProcessSection";
import { TechnologySection } from "@/components/home/TechnologySection";
import { CTASection } from "@/components/home/CTASection";
import { companyOverview, companyStats } from "@/data/company";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "About Us — Uddokta Soft",
  description:
    "Learn about Uddokta Soft's mission, vision, product-driven engineering philosophy, and full-stack development process.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#F8FAF9]/60 pt-12 pb-16 sm:pt-16 sm:pb-20 border-b border-[#E2E8E5] dark:border-white/10 dark:bg-[#041410]/60">
        <Container className="relative">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#1B4C40]/15 bg-[#EEF8D0] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#1B4C40] dark:border-[#B3E719]/25 dark:bg-[#B3E719]/15 dark:text-[#B3E719]">
              About Uddokta Soft
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#091627] dark:text-white sm:text-5xl lg:leading-[1.1]">
              {companyOverview.title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2] sm:text-lg">
              {companyOverview.description}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full bg-[#091627] px-6 py-3 text-sm font-bold text-white hover:bg-[#1B4C40] dark:bg-[#B3E719] dark:text-[#041410]"
              >
                <span>Explore Our Products</span>
                <ArrowRight className="h-4 w-4 text-[#B3E719] dark:text-[#041410]" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#091627]/15 bg-white px-6 py-3 text-sm font-bold text-[#091627] hover:border-[#1B4C40] hover:bg-[#EEF8D0] dark:border-white/15 dark:bg-[#09221B] dark:text-white dark:hover:border-[#B3E719]"
              >
                <span>Contact Our Team</span>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Mission, Vision & Stats */}
      <section className="bg-white/75 py-16 sm:py-20 border-b border-[#E2E8E5] dark:border-white/10 dark:bg-[#09221B]/45">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-[#E2E8E5] bg-[#F8FAF9] p-7 sm:p-9 dark:border-white/10 dark:bg-[#09221B]">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EEF8D0] text-[#1B4C40] dark:bg-[#B3E719]/20 dark:text-[#B3E719]">
                <Compass className="h-5 w-5" />
              </div>
              <h2 className="mt-5 text-2xl font-bold text-[#091627] dark:text-white">Our Mission</h2>
              <p className="mt-3 text-base leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2]">
                {companyOverview.mission}
              </p>
            </div>

            <div className="rounded-3xl border border-[#E2E8E5] bg-[#F8FAF9] p-7 sm:p-9 dark:border-white/10 dark:bg-[#09221B]">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FDF2F0] text-[#9B4B3F] dark:bg-[#EAA79C]/15 dark:text-[#EAA79C]">
                <Eye className="h-5 w-5" />
              </div>
              <h2 className="mt-5 text-2xl font-bold text-[#091627] dark:text-white">Our Vision</h2>
              <p className="mt-3 text-base leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2]">
                {companyOverview.vision}
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {companyStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-[#E2E8E5] bg-[#091627] p-6 text-white dark:border-white/12 dark:bg-[#09221B]"
              >
                <div className="text-2xl font-extrabold text-[#B3E719]">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm font-bold">{stat.label}</div>
                <div className="mt-1 text-xs text-white/65">{stat.note}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Engineering Principles */}
      <section className="bg-[#F8FAF9]/60 py-16 sm:py-20 dark:bg-[#041410]/60">
        <Container>
          <SectionHeading
            eyebrow="Engineering Philosophy"
            title="Principles Guiding Every Software Release"
            description="Our teams adhere to clean architectural boundaries, accessible UI craftsmanship, and long-term operational support."
          />

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
            {companyOverview.approachPoints.map((point) => (
              <div
                key={point}
                className="flex items-start gap-3.5 rounded-2xl border border-[#E2E8E5] bg-white p-6 dark:border-white/10 dark:bg-[#09221B]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EEF8D0] text-[#1B4C40] dark:bg-[#B3E719]/20 dark:text-[#B3E719]">
                  <CheckCircle2 className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-[#091627] dark:text-white">{point}</h3>
                  <p className="mt-1 text-sm text-[#4A5D58] dark:text-[#B5C9C2]">
                    Built consistently across all Uddokta Soft SaaS suites and custom client engagements.
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex items-center gap-3 rounded-2xl border border-[#1B4C40]/20 bg-[#EEF8D0]/60 p-5 text-sm font-medium text-[#1B4C40] dark:border-[#B3E719]/25 dark:bg-[#B3E719]/10 dark:text-[#B3E719]">
            <ShieldCheck className="h-5 w-5 shrink-0" />
            <span>
              Security, encrypted backups, and transparent documentation are standard baselines across our engineering lifecycle.
            </span>
          </div>
        </Container>
      </section>

      <ProcessSection />
      <TechnologySection />
      <CTASection />
    </>
  );
}
