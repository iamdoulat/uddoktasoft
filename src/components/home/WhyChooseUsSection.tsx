import { CheckCircle2, Lock, Server, Zap } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { DynamicIcon } from "@/components/shared/IconMapper";
import { InteractiveGridBackground } from "@/components/shared/InteractiveGridBackground";
import { whyChooseUsItems } from "@/data/company";

export function WhyChooseUsSection() {
  return (
    <section className="relative overflow-hidden bg-[#091627] py-20 lg:py-28 text-white">
      <InteractiveGridBackground variant="dark" cellSize={56} />
      <div className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-[#1B4C40]/45 blur-[110px]" />

      <Container className="relative">
        <SectionHeading
          dark
          eyebrow="Why Choose Uddokta Soft"
          title="Engineered for Long-Term Clarity, Security & Scale"
          description="We combine product-company discipline with pragmatic architectural decisions so your software stays fast and maintainable."
        />

        <div className="mt-14 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left Advantages */}
          <div className="space-y-4 lg:col-span-4">
            {whyChooseUsItems.slice(0, 4).map((item) => (
              <AnimatedSection
                key={item.title}
                className="rounded-2xl border border-white/12 bg-white/5 p-5 transition-colors hover:border-[#B3E719]/45 hover:bg-white/8"
              >
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#B3E719] text-[#091627]">
                    <DynamicIcon name={item.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                      {item.description}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Center Architecture Visual */}
          <AnimatedSection delay={0.1} className="lg:col-span-4">
            <div className="rounded-3xl border border-[#B3E719]/30 bg-gradient-to-b from-[#1B4C40]/60 to-[#0C241E] p-6 sm:p-7 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/12 pb-4">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#B3E719]">
                  Architecture Core
                </span>
                <span className="rounded-full bg-[#B3E719]/20 px-2.5 py-1 font-mono text-[10px] font-bold text-[#B3E719]">
                  PRODUCTION READY
                </span>
              </div>

              <div className="mt-6 space-y-3.5">
                <div className="rounded-2xl border border-white/12 bg-[#091627]/75 p-4">
                  <div className="flex items-center gap-3">
                    <Zap className="h-5 w-5 text-[#B3E719]" />
                    <div>
                      <p className="text-sm font-bold">Edge &amp; SSR Speed</p>
                      <p className="text-xs text-white/65">
                        Next.js App Router, streaming &amp; optimized assets
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/12 bg-[#091627]/75 p-4">
                  <div className="flex items-center gap-3">
                    <Lock className="h-5 w-5 text-[#EAA79C]" />
                    <div>
                      <p className="text-sm font-bold">Tenant &amp; RBAC Isolation</p>
                      <p className="text-xs text-white/65">
                        Scoped permissions, audit trails &amp; encrypted backups
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/12 bg-[#091627]/75 p-4">
                  <div className="flex items-center gap-3">
                    <Server className="h-5 w-5 text-[#B3E719]" />
                    <div>
                      <p className="text-sm font-bold">Modular API Backbone</p>
                      <p className="text-xs text-white/65">
                        Clean PostgreSQL/MySQL schemas + Redis queues
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-3 text-xs font-semibold text-white/90">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B3E719]" />
                <span>Consistent standards across every Uddokta Soft release</span>
              </div>
            </div>
          </AnimatedSection>

          {/* Right Advantages */}
          <div className="space-y-4 lg:col-span-4">
            {whyChooseUsItems.slice(4).map((item) => (
              <AnimatedSection
                key={item.title}
                delay={0.15}
                className="rounded-2xl border border-white/12 bg-white/5 p-5 transition-colors hover:border-[#B3E719]/45 hover:bg-white/8"
              >
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAA79C] text-[#091627]">
                    <DynamicIcon name={item.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                      {item.description}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
