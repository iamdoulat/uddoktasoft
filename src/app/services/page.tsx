import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { DynamicIcon } from "@/components/shared/IconMapper";
import { ProcessSection } from "@/components/home/ProcessSection";
import { CTASection } from "@/components/home/CTASection";
import { services } from "@/data/services";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Software Development Services | Uddokta Soft",
  description:
    "Explore Uddokta Soft's full-lifecycle services: custom software, web applications, SaaS product engineering, mobile apps, APIs, UI/UX, and Cloud DevOps.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#F8FAF9]/60 pt-12 pb-16 sm:pt-16 sm:pb-20 border-b border-[#E2E8E5] dark:border-white/10 dark:bg-[#041410]/60">
        <Container className="relative">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#1B4C40]/15 bg-[#EEF8D0] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#1B4C40] dark:border-[#B3E719]/25 dark:bg-[#B3E719]/15 dark:text-[#B3E719]">
              Professional Services
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#091627] dark:text-white sm:text-5xl">
              Custom Software &amp; Product Engineering Services
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2] sm:text-lg">
              From greenfield SaaS platforms to enterprise system integrations and DevOps
              modernization, our engineers build resilient software tailored to your business.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-white/75 py-16 sm:py-20 dark:bg-[#09221B]/45">
        <Container>
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {services.map((srv) => (
              <article
                id={srv.slug}
                key={srv.id}
                className="scroll-mt-24 flex h-full flex-col justify-between rounded-3xl border border-[#E2E8E5] bg-[#F8FAF9]/75 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#1B4C40]/35 hover:bg-white hover:shadow-[0_18px_44px_-18px_rgba(9,22,39,0.12)] dark:border-white/10 dark:bg-[#09221B] dark:hover:border-[#B3E719]/45 dark:hover:bg-[#0D2B22]"
              >
                <div>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#091627] text-[#B3E719] dark:bg-[#B3E719] dark:text-[#041410]">
                    <DynamicIcon name={srv.icon} className="h-5 w-5" />
                  </span>
                  <h2 className="mt-5 text-xl font-bold text-[#091627] dark:text-white">
                    {srv.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2]">
                    {srv.fullDescription}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#E2E8E5] pt-4 dark:border-white/10">
                    {srv.deliverables.map((del) => (
                      <li
                        key={del}
                        className="flex items-start gap-2 text-xs font-semibold text-[#091627] dark:text-[#E2EFEA]"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1B4C40] dark:text-[#B3E719]" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {srv.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-white border border-[#E2E8E5] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#4A5D58] dark:border-white/10 dark:bg-[#041410] dark:text-[#B5C9C2]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-2">
                  <Link
                    href={`/contact?service=${srv.slug}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#091627] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#1B4C40] dark:bg-[#B3E719] dark:text-[#041410]"
                  >
                    <span>Discuss {srv.title}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#B3E719] dark:text-[#041410]" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <ProcessSection />
      <CTASection />
    </>
  );
}
