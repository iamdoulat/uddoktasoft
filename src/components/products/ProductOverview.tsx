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

            <div className="rounded-2xl border border-[#E2E8E5] bg-[#F8FAF9] p-6 dark:border-white/10 dark:bg-[#09221B]">
              <div className="flex items-center gap-2.5 text-sm font-bold text-[#091627] dark:text-white">
                <Users className="h-4 w-4 text-[#1B4C40] dark:text-[#B3E719]" />
                <span>Ideal Target Organizations</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {product.targetAudience.map((aud) => (
                  <span
                    key={aud}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8E5] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#091627] dark:border-white/12 dark:bg-[#041410] dark:text-[#E2EFEA]"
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
            <div className="h-full rounded-3xl border border-[#E2E8E5] bg-[#F8FAF9] p-6 sm:p-8 dark:border-white/10 dark:bg-[#09221B]">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1B4C40] dark:text-[#B3E719]">
                Operational Challenges Addressed
              </span>
              <ul className="mt-5 space-y-4">
                {product.problemsSolved.map((problem) => (
                  <li
                    key={problem}
                    className="flex items-start gap-3 rounded-2xl border border-[#E2E8E5] bg-white p-4 shadow-xs dark:border-white/10 dark:bg-[#041410]"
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
