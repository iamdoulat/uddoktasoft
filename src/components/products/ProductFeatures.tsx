import { CheckCircle2, Lock, Plug, ShieldCheck } from "lucide-react";
import type { SoftwareProduct } from "@/types/product";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { DynamicIcon } from "@/components/shared/IconMapper";

export function ProductFeaturesAndModules({
  product,
}: {
  product: SoftwareProduct;
}) {
  return (
    <>
      {/* 04. Key Features */}
      <section className="bg-white/75 py-16 sm:py-20 lg:py-24 border-b border-[#E2E8E5] dark:border-white/10 dark:bg-[#09221B]/45">
        <Container>
          <SectionHeading
            eyebrow="Key Features"
            title={`Core Capabilities Built Into ${product.name}`}
            description="Every capability is engineered for daily reliability, clean user permissions, and zero-friction team workflows."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {product.features.map((feat) => (
              <div
                key={feat.title}
                className="group rounded-2xl border border-[#E2E8E5] bg-[#F8FAF9]/80 p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:scale-[1.02] hover:border-[#1B4C40]/35 hover:bg-white hover:shadow-[0_18px_42px_-16px_rgba(9,22,39,0.14)] dark:border-white/10 dark:bg-[#09221B] dark:hover:border-[#B3E719]/50 dark:hover:bg-[#0D2B22] dark:hover:shadow-[0_18px_42px_-14px_rgba(179,231,25,0.2)]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#091627] text-[#B3E719] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 dark:bg-[#B3E719] dark:text-[#041410]">
                  <DynamicIcon name={feat.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-[#091627] dark:text-white">
                  {feat.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2]">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 05. Modules & Functionalities */}
      <section className="bg-[#F8FAF9]/55 py-16 sm:py-20 lg:py-24 border-b border-[#E2E8E5] dark:border-white/10 dark:bg-[#041410]/60">
        <Container>
          <SectionHeading
            eyebrow="Modules & Functionalities"
            title="Structured Architecture, Modular Control"
            description={`Explore how ${product.name} organizes departments, permissions, and specialized workflows.`}
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {product.modules.map((mod, idx) => (
              <div
                key={mod.name}
                className="rounded-3xl border border-[#E2E8E5] bg-white p-6 sm:p-7 shadow-[0_12px_34px_-18px_rgba(9,22,39,0.1)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#1B4C40]/35 hover:shadow-[0_18px_42px_-16px_rgba(9,22,39,0.14)] dark:border-white/10 dark:bg-[#09221B] dark:hover:border-[#B3E719]/45 dark:hover:bg-[#0D2B22] dark:hover:shadow-[0_18px_42px_-14px_rgba(179,231,25,0.18)]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-[#EEF8D0] px-3 py-1 font-mono text-[11px] font-bold text-[#1B4C40] dark:bg-[#B3E719]/20 dark:text-[#B3E719]">
                    MODULE 0{idx + 1}
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-bold text-[#091627] dark:text-white">
                  {mod.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2]">
                  {mod.summary}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2 border-t border-[#E2E8E5] pt-4 dark:border-white/10">
                  {mod.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#F1F5F3] px-3 py-1 text-xs font-semibold text-[#091627] dark:bg-[#0D2B22] dark:text-[#E2EFEA]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#1B4C40] dark:text-[#B3E719]" />
                      {cap}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 06. Benefits & 07. How It Works */}
      <section className="bg-white/75 py-16 sm:py-20 lg:py-24 border-b border-[#E2E8E5] dark:border-white/10 dark:bg-[#09221B]/45">
        <Container>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            {/* Benefits */}
            <div className="lg:col-span-6">
              <SectionHeading
                align="left"
                eyebrow="Business Benefits"
                title="Measurable Operational Clarity"
              />
              <div className="mt-8 space-y-4">
                {product.benefits.map((b) => (
                  <div
                    key={b.title}
                    className="rounded-2xl border border-[#E2E8E5] bg-[#F8FAF9] p-5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#1B4C40]/35 hover:bg-white hover:shadow-[0_16px_36px_-14px_rgba(9,22,39,0.12)] dark:border-white/10 dark:bg-[#09221B] dark:hover:border-[#B3E719]/45 dark:hover:bg-[#0D2B22] dark:hover:shadow-[0_16px_36px_-14px_rgba(179,231,25,0.18)]"
                  >
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1B4C40] dark:text-[#B3E719]">
                      {b.metricLabel}
                    </span>
                    <h3 className="mt-1.5 text-lg font-bold text-[#091627] dark:text-white">
                      {b.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2]">
                      {b.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* How It Works */}
            <div className="lg:col-span-6">
              <SectionHeading
                align="left"
                eyebrow="How It Works"
                title="Onboarding & Rollout Flow"
              />
              <div className="mt-8 space-y-4">
                {product.howItWorks.map((step) => (
                  <div
                    key={step.step}
                    className="group flex items-start gap-4 rounded-2xl border border-[#E2E8E5] bg-white p-5 shadow-xs transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#1B4C40]/35 hover:shadow-[0_16px_36px_-14px_rgba(9,22,39,0.12)] dark:border-white/10 dark:bg-[#09221B] dark:hover:border-[#B3E719]/45 dark:hover:bg-[#0D2B22] dark:hover:shadow-[0_16px_36px_-14px_rgba(179,231,25,0.18)]"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#091627] font-mono text-sm font-bold text-[#B3E719] transition-transform duration-300 group-hover:scale-105 dark:bg-[#B3E719] dark:text-[#041410]">
                      {step.step}
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-[#091627] dark:text-white">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 08. Optional Integrations + 09. Security & Reliability */}
      <section className="bg-[#091627] py-16 sm:py-20 lg:py-24 text-white">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className={product.integrations?.length ? "lg:col-span-6" : "lg:col-span-12"}>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#B3E719]">
                <ShieldCheck className="h-3.5 w-3.5" />
                Security &amp; Reliability
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight">
                Enterprise-Grade Data Protection
              </h2>
              <ul className="mt-6 space-y-3">
                {product.securityHighlights.map((sec) => (
                  <li
                    key={sec}
                    className="flex items-start gap-3 rounded-2xl border border-white/12 bg-white/5 p-4 text-sm text-white/85 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B3E719]/45 hover:bg-white/10"
                  >
                    <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#B3E719]" />
                    <span>{sec}</span>
                  </li>
                ))}
              </ul>
            </div>

            {product.integrations && product.integrations.length > 0 && (
              <div className="lg:col-span-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#EAA79C]">
                  <Plug className="h-3.5 w-3.5" />
                  Supported Integrations
                </span>
                <h2 className="mt-4 text-3xl font-bold tracking-tight">
                  Connects With Your Ecosystem
                </h2>
                <div className="mt-6 space-y-3">
                  {product.integrations.map((intg) => (
                    <div
                      key={intg.name}
                      className="rounded-2xl border border-white/12 bg-white/5 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#EAA79C]/50 hover:bg-white/10"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-base font-bold text-white">
                          {intg.name}
                        </h3>
                        <span className="rounded-full bg-[#B3E719]/20 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#B3E719]">
                          {intg.category}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm text-white/70">
                        {intg.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}
