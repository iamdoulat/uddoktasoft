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
                <div className="flex lg:flex-col items-start gap-4">
                  {/* Step Number Circle */}
                  <div className="absolute left-0 top-0 lg:static flex h-12 w-12 lg:h-14 lg:w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-[#1B4C40] bg-white font-mono text-sm font-bold text-[#1B4C40] shadow-sm z-10 transition-all duration-300 hover:bg-[#1B4C40] hover:text-[#B3E719] dark:border-[#B3E719] dark:bg-[#09221B] dark:text-[#B3E719] dark:hover:bg-[#B3E719] dark:hover:text-[#1B4C40]">
                    {step.number}
                  </div>

                  <div className="rounded-2xl border border-[#E2E8E5] bg-white p-4 lg:p-4 w-full shadow-[0_8px_24px_-14px_rgba(9,22,39,0.08)] dark:border-white/10 dark:bg-[#09221B]">
                    <h3 className="text-sm font-bold text-[#091627] leading-snug dark:text-[#F4F8F6]">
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
