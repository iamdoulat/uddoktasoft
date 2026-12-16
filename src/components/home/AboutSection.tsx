import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, Eye } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { companyOverview, companyStats } from "@/data/company";

export function AboutSection() {
  return (
    <section className="py-20 lg:py-28 bg-[#F8FAF9]/55 dark:bg-[#041410]/60">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Visual Architecture Card */}
          <AnimatedSection className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl bg-[#091627] p-7 sm:p-9 text-white shadow-[0_24px_60px_-20px_rgba(9,22,39,0.4)] dark:border dark:border-white/12 dark:bg-[#09221B]">
              <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#B3E719]/20 blur-2xl" />
              <div className="pointer-events-none absolute -bottom-16 -left-12 h-44 w-44 rounded-full bg-[#EAA79C]/20 blur-2xl" />

              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#B3E719]">
                Studio DNA
              </span>

              <h3 className="mt-5 text-2xl font-bold leading-snug">
                Product Discipline Meets Custom Engineering.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                Every system we ship—whether our own multi-tenant SaaS suite or a custom
                enterprise portal—follows strict engineering standards for clarity, security,
                and resilience.
              </p>

              {/* Stats Grid */}
              <div className="mt-8 grid grid-cols-2 gap-3.5">
                {companyStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/12 bg-white/5 p-4 dark:bg-[#041410]/65"
                  >
                    <div className="text-xl font-extrabold text-[#B3E719]">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-xs font-bold text-white">
                      {stat.label}
                    </div>
                    <div className="mt-0.5 text-[11px] text-white/55">
                      {stat.note}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* Right Split Copy */}
          <AnimatedSection delay={0.1} className="lg:col-span-7">
            <SectionHeading
              align="left"
              eyebrow={companyOverview.eyebrow}
              title={companyOverview.title}
              description={companyOverview.description}
            />

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#E2E8E5] bg-white p-5 dark:border-white/10 dark:bg-[#09221B]">
                <div className="flex items-center gap-2.5 text-sm font-bold text-[#091627] dark:text-white">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#EEF8D0] text-[#1B4C40] dark:bg-[#B3E719]/20 dark:text-[#B3E719]">
                    <Compass className="h-4 w-4" />
                  </span>
                  Our Mission
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2]">
                  {companyOverview.mission}
                </p>
              </div>

              <div className="rounded-2xl border border-[#E2E8E5] bg-white p-5 dark:border-white/10 dark:bg-[#09221B]">
                <div className="flex items-center gap-2.5 text-sm font-bold text-[#091627] dark:text-white">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FDF2F0] text-[#9B4B3F] dark:bg-[#EAA79C]/15 dark:text-[#EAA79C]">
                    <Eye className="h-4 w-4" />
                  </span>
                  Our Vision
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2]">
                  {companyOverview.vision}
                </p>
              </div>
            </div>

            <ul className="mt-7 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {companyOverview.approachPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm font-medium text-[#091627] dark:text-[#E2EFEA]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1B4C40] dark:text-[#B3E719]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border border-[#091627]/15 bg-white px-6 py-3 text-sm font-bold text-[#091627] transition-all hover:border-[#1B4C40] hover:bg-[#EEF8D0] dark:border-white/15 dark:bg-[#09221B] dark:text-white dark:hover:border-[#B3E719] dark:hover:bg-[#0D2B22]"
              >
                <span>Learn More About Uddokta Soft</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </Container>
    </section>
  );
}
