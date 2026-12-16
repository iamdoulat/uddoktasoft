import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { StaggerContainer, StaggerItem } from "@/components/shared/AnimatedSection";
import { DynamicIcon } from "@/components/shared/IconMapper";
import { services } from "@/data/services";

export function ServicesSection() {
  return (
    <section className="bg-white/75 py-20 lg:py-28 border-t border-[#E2E8E5] dark:border-white/10 dark:bg-[#09221B]/45">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            align="left"
            eyebrow="Our Services"
            title="Full-Lifecycle Software Engineering Services"
            description="Beyond our own SaaS products, we partner with ambitious organizations to design, build, integrate, and scale bespoke digital systems."
          />

          <Link
            href="/services"
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-[#091627]/15 bg-[#F8FAF9] px-6 py-3 text-sm font-bold text-[#091627] transition-all hover:border-[#1B4C40] hover:bg-[#EEF8D0] dark:border-white/15 dark:bg-[#09221B] dark:text-white dark:hover:border-[#B3E719] dark:hover:bg-[#0D2B22]"
          >
            <span>Explore All Services</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((srv, idx) => (
            <StaggerItem key={srv.id}>
              <div className="group flex h-full flex-col justify-between rounded-2xl border border-[#E2E8E5] bg-[#F8FAF9]/75 p-6 transition-all duration-300 hover:border-[#1B4C40]/30 hover:bg-white hover:shadow-[0_18px_44px_-18px_rgba(9,22,39,0.12)] dark:border-white/10 dark:bg-[#09221B] dark:hover:border-[#B3E719]/40 dark:hover:bg-[#0D2B22]">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#091627] text-[#B3E719] transition-transform duration-300 group-hover:scale-105 dark:bg-[#B3E719] dark:text-[#041410]">
                      <DynamicIcon name={srv.icon} className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs font-bold text-[#647671] dark:text-[#88A49B]">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-[#091627] dark:text-[#F4F8F6]">
                    {srv.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2]">
                    {srv.shortDescription}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E2E8E5] dark:border-white/10">
                  <Link
                    href={`/services#${srv.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1B4C40] transition-colors hover:text-[#091627] dark:text-[#B3E719] dark:hover:text-white"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}
