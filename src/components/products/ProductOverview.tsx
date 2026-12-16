import { AlertCircle, CheckCircle2, Users } from "lucide-react";
import type { SoftwareProduct } from "@/types/product";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function ProductOverview({ product }: { product: SoftwareProduct }) {
  return (
    <section className="bg-white/75 py-16 sm:py-20 lg:py-24 border-b border-[#E2E8E5] dark:border-white/10 dark:bg-[#09221B]/45">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Overview & Target Audience */}
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading
              align="left"
              eyebrow="Product Overview"
              title={`What ${product.name} Solves`}
              description={product.shortDescription}
            />

            <div className="rounded-2xl border border-[#E2E8E5] bg-[#F8FAF9] p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:scale-[1.015] hover:border-[#1B4C40]/35 hover:bg-white hover:shadow-[0_18px_42px_-16px_rgba(9,22,39,0.14)] dark:border-white/10 dark:bg-[#09221B] dark:hover:border-[#B3E719]/45 dark:hover:bg-[#0D2B22] dark:hover:shadow-[0_18px_42px_-14px_rgba(179,231,25,0.2)]">
              <div className="flex items-center gap-2.5 text-sm font-bold text-[#091627] dark:text-white">
                <Users className="h-4 w-4 text-[#1B4C40] dark:text-[#B3E719]" />
                <span>Ideal Target Organizations</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {product.targetAudience.map((aud) => (
                  <span
                    key={aud}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8E5] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#091627] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1B4C40]/35 dark:border-white/12 dark:bg-[#041410] dark:text-[#E2EFEA] dark:hover:border-[#B3E719]/45"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#1B4C40] dark:text-[#B3E719]" />
                    {aud}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Problems Solved */}
          <div className="lg:col-span-6">
            <div className="h-full rounded-3xl border border-[#E2E8E5] bg-[#F8FAF9] p-6 sm:p-8 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#1B4C40]/30 hover:shadow-[0_20px_48px_-18px_rgba(9,22,39,0.12)] dark:border-white/10 dark:bg-[#09221B] dark:hover:border-[#B3E719]/35">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1B4C40] dark:text-[#B3E719]">
                Operational Challenges Addressed
              </span>
              <ul className="mt-5 space-y-4">
                {product.problemsSolved.map((problem) => (
                  <li
                    key={problem}
                    className="flex items-start gap-3 rounded-2xl border border-[#E2E8E5] bg-white p-4 shadow-xs transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:scale-[1.015] hover:border-[#9B4B3F]/40 hover:shadow-md dark:border-white/10 dark:bg-[#041410] dark:hover:border-[#EAA79C]/50 dark:hover:bg-[#0D2B22]"
                  >
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#9B4B3F] dark:text-[#EAA79C]" />
                    <span className="text-sm font-medium leading-relaxed text-[#091627] dark:text-[#F4F8F6]">
                      {problem}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
