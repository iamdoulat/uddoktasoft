import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { StaggerContainer, StaggerItem } from "@/components/shared/AnimatedSection";
import { DynamicIcon } from "@/components/shared/IconMapper";
import { categories } from "@/data/categories";

export function CategoriesSection() {
  return (
    <section className="bg-[#F8FAF9]/55 py-20 lg:py-28 border-t border-[#E2E8E5] dark:border-white/10 dark:bg-[#041410]/60">
      <Container>
        <SectionHeading
          eyebrow="Software Categories"
          title="Purpose-Built Solutions Across Key Industries"
          description="Explore our software ecosystem organized by domain—from education and multi-branch ERP to HR payroll and communication infrastructure."
        />

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => {
            const href =
              cat.name === "Custom Software Solutions"
                ? "/contact?intent=custom"
                : cat.productCount > 0
                  ? `/products?category=${encodeURIComponent(cat.name)}`
                  : "/services";

            return (
              <StaggerItem key={cat.slug}>
                <Link
                  href={href}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-[#E2E8E5] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#1B4C40]/35 hover:shadow-[0_18px_44px_-16px_rgba(9,22,39,0.12)] dark:border-white/10 dark:bg-[#09221B] dark:hover:border-[#B3E719]/40 dark:hover:shadow-[0_18px_44px_-16px_rgba(0,0,0,0.55)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EEF8D0] text-[#1B4C40] transition-colors group-hover:bg-[#1B4C40] group-hover:text-[#B3E719] dark:bg-[#B3E719]/15 dark:text-[#B3E719] dark:group-hover:bg-[#B3E719] dark:group-hover:text-[#041410]">
                        <DynamicIcon name={cat.icon} className="h-5 w-5" />
                      </span>

                      {cat.productCount > 0 ? (
                        <span className="rounded-full bg-[#F1F5F3] px-3 py-1 font-mono text-[11px] font-bold text-[#1B4C40] dark:bg-[#0D2B22] dark:text-[#B3E719]">
                          {cat.productCount}{" "}
                          {cat.productCount === 1 ? "Product" : "Products"}
                        </span>
                      ) : (
                        <span className="rounded-full bg-[#FDF2F0] px-3 py-1 font-mono text-[10px] font-bold text-[#9B4B3F] dark:bg-[#EAA79C]/15 dark:text-[#EAA79C]">
                          Custom / Roadmap
                        </span>
                      )}
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-[#091627] group-hover:text-[#1B4C40] transition-colors dark:text-[#F4F8F6] dark:group-hover:text-[#B3E719]">
                      {cat.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2]">
                      {cat.description}
                    </p>
                  </div>

                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#091627] group-hover:text-[#1B4C40] dark:text-[#E2EFEA] dark:group-hover:text-[#B3E719]">
                    <span>
                      {cat.productCount > 0
                        ? "Browse Products"
                        : "Discuss Capabilities"}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Container>
    </section>
  );
}
