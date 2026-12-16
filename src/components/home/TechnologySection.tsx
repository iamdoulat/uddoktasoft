import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { StaggerContainer, StaggerItem } from "@/components/shared/AnimatedSection";
import { technologiesStack } from "@/data/company";

export function TechnologySection() {
  return (
    <section className="bg-white/75 py-20 lg:py-28 border-t border-[#E2E8E5] dark:border-white/10 dark:bg-[#09221B]/45">
      <Container>
        <SectionHeading
          eyebrow="Technology Stack"
          title="Modern Technologies Powering Every Product"
          description="We standardize on battle-tested frameworks, ACID databases, and automated cloud infrastructure for predictable performance."
        />

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {technologiesStack.map((group) => (
            <StaggerItem key={group.category}>
              <div className="flex h-full flex-col rounded-3xl border border-[#E2E8E5] bg-[#F8FAF9] p-6 transition-all duration-300 hover:border-[#1B4C40]/30 hover:bg-white hover:shadow-[0_18px_40px_-18px_rgba(9,22,39,0.12)] dark:border-white/10 dark:bg-[#09221B] dark:hover:border-[#B3E719]/40 dark:hover:bg-[#0D2B22]">
                <span className="inline-flex w-fit rounded-full bg-[#091627] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#B3E719] dark:bg-[#B3E719] dark:text-[#041410]">
                  {group.category}
                </span>
                <p className="mt-3 text-xs leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2]">
                  {group.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <div
                      key={tech.name}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8E5] bg-white px-3 py-2 shadow-xs dark:border-white/12 dark:bg-[#041410]"
                    >
                      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#EEF8D0] font-mono text-[10px] font-bold text-[#1B4C40] dark:bg-[#B3E719]/20 dark:text-[#B3E719]">
                        {tech.badge}
                      </span>
                      <span className="text-xs font-bold text-[#091627] dark:text-[#F4F8F6]">
                        {tech.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}
