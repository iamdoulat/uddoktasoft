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
            <div className="relative overflow-hidden rounded-3xl bg-[#091627] p-7 sm:p-9 text-white shadow-[0_24px_60px_-20px_rgba(9,22,39,0.4)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_28px_70px_-18px_rgba(9,22,39,0.52)] dark:border dark:border-white/12 dark:bg-[#09221B] dark:hover:border-[#B3E719]/25">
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
                    className="group rounded-2xl border border-white/12 bg-white/5 p-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:scale-[1.03] hover:border-[#B3E719]/50 hover:bg-white/10 hover:shadow-[0_16px_32px_-12px_rgba(179,231,25,0.28)] dark:bg-[#041410]/65 dark:hover:bg-[#0D2B22]/90"
                  >
                    <div className="text-xl font-extrabold text-[#B3E719] transition-transform duration-300 group-hover:translate-x-0.5">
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
              <div className="group rounded-2xl border border-[#E2E8E5] bg-white p-5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:scale-[1.02] hover:border-[#1B4C40]/40 hover:shadow-[0_20px_42px_-14px_rgba(27,76,64,0.22)] dark:border-white/10 dark:bg-[#09221B] dark:hover:border-[#B3E719]/45 dark:hover:bg-[#0D2B22] dark:hover:shadow-[0_20px_42px_-14px_rgba(179,231,25,0.2)]">
                <div className="flex items-center gap-2.5 text-sm font-bold text-[#091627] dark:text-white">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#EEF8D0] text-[#1B4C40] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 dark:bg-[#B3E719]/20 dark:text-[#B3E719]">
                    <Compass className="h-4 w-4" />
                  </span>
                  Our Mission
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2]">
                  {companyOverview.mission}
                </p>
              </div>

              <div className="group rounded-2xl border border-[#E2E8E5] bg-white p-5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:scale-[1.02] hover:border-[#EAA79C]/65 hover:shadow-[0_20px_42px_-14px_rgba(234,167,156,0.28)] dark:border-white/10 dark:bg-[#09221B] dark:hover:border-[#EAA79C]/50 dark:hover:bg-[#0D2B22] dark:hover:shadow-[0_20px_42px_-14px_rgba(234,167,156,0.2)]">
                <div className="flex items-center gap-2.5 text-sm font-bold text-[#091627] dark:text-white">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FDF2F0] text-[#9B4B3F] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 dark:bg-[#EAA79C]/15 dark:text-[#EAA79C]">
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
                className="group inline-flex items-center gap-2 rounded-full border border-[#091627]/15 bg-white px-6 py-3 text-sm font-bold text-[#091627] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:scale-[1.03] hover:border-[#1B4C40] hover:bg-[#1B4C40] hover:text-white hover:shadow-[0_14px_28px_-10px_rgba(27,76,64,0.35)] dark:border-white/15 dark:bg-[#09221B] dark:text-white dark:hover:border-[#B3E719] dark:hover:bg-[#B3E719] dark:hover:text-[#041410] dark:hover:shadow-[0_14px_28px_-10px_rgba(179,231,25,0.32)]"
              >
                <span>Learn More About Uddokta Soft</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </Container>
    </section>
  );
}
