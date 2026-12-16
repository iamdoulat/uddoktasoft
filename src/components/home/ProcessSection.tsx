import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { StaggerContainer, StaggerItem } from "@/components/shared/AnimatedSection";
import { developmentProcess } from "@/data/company";

export function ProcessSection() {
  return (
    <section className="bg-[#F8FAF9]/55 py-20 lg:py-28 border-t border-[#E2E8E5] dark:border-white/10 dark:bg-[#041410]/60">
      <Container>
        <SectionHeading
          eyebrow="Development Process"
          title="How We Take Software From Idea to Production"
          description="A transparent 7-stage engineering workflow that reduces delivery risk and keeps stakeholders aligned at every milestone."
        />

        {/* Horizontal Timeline on Desktop, Vertical Timeline on Mobile */}
        <div className="relative mt-14">
          {/* Desktop horizontal connector line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute left-8 right-8 top-7 h-0.5 bg-[#E2E8E5] dark:bg-white/12"
          />
          {/* Mobile vertical connector line */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute left-6 top-6 bottom-6 w-0.5 bg-[#E2E8E5] dark:bg-white/12"
          />

          <StaggerContainer className="grid grid-cols-1 gap-6 lg:grid-cols-7 lg:gap-4">
            {developmentProcess.map((step) => (
              <StaggerItem key={step.number} className="relative pl-14 lg:pl-0">
                <div className="group flex lg:flex-col items-start gap-4">
                  {/* Step Number Circle */}
                  <div className="absolute left-0 top-0 lg:static flex h-12 w-12 lg:h-14 lg:w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-[#1B4C40] bg-white font-mono text-sm font-bold text-[#1B4C40] shadow-sm z-10 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:scale-110 group-hover:bg-[#1B4C40] group-hover:text-[#B3E719] group-hover:shadow-[0_12px_26px_-8px_rgba(27,76,64,0.45)] dark:border-[#B3E719] dark:bg-[#09221B] dark:text-[#B3E719] dark:group-hover:bg-[#B3E719] dark:group-hover:text-[#041410] dark:group-hover:shadow-[0_12px_26px_-8px_rgba(179,231,25,0.4)]">
                    {step.number}
                  </div>

                  <div className="w-full rounded-2xl border border-[#E2E8E5] bg-white p-4 lg:p-4 shadow-[0_8px_24px_-14px_rgba(9,22,39,0.08)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:scale-[1.03] group-hover:border-[#1B4C40]/45 group-hover:shadow-[0_20px_42px_-14px_rgba(27,76,64,0.22)] dark:border-white/10 dark:bg-[#09221B] dark:group-hover:border-[#B3E719]/50 dark:group-hover:bg-[#0D2B22] dark:group-hover:shadow-[0_20px_42px_-14px_rgba(179,231,25,0.22)]">
                    <h3 className="text-sm font-bold text-[#091627] leading-snug transition-colors duration-300 group-hover:text-[#1B4C40] dark:text-[#F4F8F6] dark:group-hover:text-[#B3E719]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2]">
                      {step.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </Container>
    </section>
  );
}
