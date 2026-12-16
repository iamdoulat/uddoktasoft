import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { ProductDirectoryClient } from "@/components/products/ProductDirectoryClient";
import { getAllProductTags, products } from "@/data/products";
import { categories } from "@/data/categories";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Software Product Directory | Uddokta Soft",
  description:
    "Browse Uddokta Soft's portfolio of independent software products across education ERP, retail & inventory, HR payroll, transactional email, CRM, and SaaS.",
  path: "/products",
});

export default function ProductsDirectoryPage() {
  const categoryNames = categories
    .filter((c) => c.productCount > 0)
    .map((c) => c.name);
  const allTags = getAllProductTags();

  return (
    <>
      {/* Directory Hero Header */}
      <section className="relative overflow-hidden bg-[#F8FAF9]/65 pt-12 pb-12 sm:pt-16 sm:pb-14 border-b border-[#E2E8E5] dark:border-white/10 dark:bg-[#041410]/65">
        <Container className="relative">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#1B4C40]/15 bg-[#EEF8D0] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#1B4C40] dark:border-[#B3E719]/25 dark:bg-[#B3E719]/15 dark:text-[#B3E719]">
                Software Directory
              </span>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#091627] dark:text-white sm:text-5xl">
                Our Developed Software Products
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2] sm:text-lg">
                Independent, production-ready software suites built and supported by
                Uddokta Soft. Filter by category, tag, or status to explore dedicated
                product landing pages.
              </p>
            </div>

            <Link
              href="/contact?intent=custom"
              className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-[#091627] bg-[#091627] px-6 py-3 text-sm font-bold text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:scale-[1.03] hover:border-[#1B4C40] hover:bg-[#1B4C40] hover:shadow-[0_14px_28px_-10px_rgba(27,76,64,0.35)] dark:border-[#B3E719] dark:bg-[#B3E719] dark:text-[#041410] dark:hover:bg-[#1B4C40] dark:hover:text-[#B3E719] dark:hover:shadow-[0_14px_28px_-10px_rgba(179,231,25,0.3)]"
            >
              <span>Need a Custom Platform?</span>
              <ArrowRight className="h-4 w-4 text-[#B3E719] transition-transform duration-300 group-hover:translate-x-0.5 dark:text-[#041410] dark:group-hover:text-[#B3E719]" />
            </Link>
          </div>
        </Container>
      </section>

      {/* Interactive Directory */}
      <section className="bg-[#F8FAF9]/65 py-12 sm:py-16 dark:bg-[#041410]/65">
        <Container>
          <Suspense
            fallback={
              <div className="rounded-3xl border border-[#E2E8E5] bg-white p-10 text-center text-sm text-[#4A5D58] dark:border-white/10 dark:bg-[#09221B] dark:text-[#B5C9C2]">
                Loading software directory...
              </div>
            }
          >
            <ProductDirectoryClient
              allProducts={products}
              categories={categoryNames}
              allTags={allTags}
            />
          </Suspense>
        </Container>
      </section>
    </>
  );
}
