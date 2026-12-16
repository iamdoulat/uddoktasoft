import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { CTASection } from "@/components/home/CTASection";
import { products } from "@/data/products";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Portfolio & Product Case Showcase | Uddokta Soft",
  description:
    "Explore Uddokta Soft's portfolio of software platforms, product architectures, and multi-industry digital solutions.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#F8FAF9]/60 pt-12 pb-16 sm:pt-16 sm:pb-20 border-b border-[#E2E8E5] dark:border-white/10 dark:bg-[#041410]/60">
        <Container className="relative">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#1B4C40]/15 bg-[#EEF8D0] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#1B4C40] dark:border-[#B3E719]/25 dark:bg-[#B3E719]/15 dark:text-[#B3E719]">
              Portfolio Showcase
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#091627] dark:text-white sm:text-5xl">
              Engineered Platforms &amp; Solution Blueprints
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2] sm:text-lg">
              Each platform below reflects Uddokta Soft&apos;s end-to-end product
              architecture, interface systems, and domain problem-solving. Client-specific
              deployments can be added alongside these flagship suites.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-white/75 py-16 sm:py-20 dark:bg-[#09221B]/45">
        <Container>
          <div className="space-y-12">
            {products.map((prod, idx) => (
              <article
                key={prod.id}
                className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-[#E2E8E5] bg-[#F8FAF9] p-6 sm:p-8 lg:grid-cols-12 lg:p-10 dark:border-white/10 dark:bg-[#09221B]"
              >
                <div className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="overflow-hidden rounded-2xl border border-[#E2E8E5] bg-white shadow-sm dark:border-white/10 dark:bg-[#041410]">
                    <Image
                      src={prod.heroImage}
                      alt={`${prod.name} interface showcase`}
                      width={1280}
                      height={800}
                      unoptimized={prod.heroImage.endsWith(".svg")}
                      className="h-auto w-full object-cover"
                    />
                  </div>
                </div>

                <div className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#EEF8D0] px-3 py-1 font-mono text-[11px] font-bold text-[#1B4C40] dark:bg-[#B3E719]/20 dark:text-[#B3E719]">
                      {prod.category}
                    </span>
                    <span className="rounded-full bg-[#091627] px-3 py-1 font-mono text-[11px] font-bold text-white dark:bg-[#1B4C40] dark:text-[#B3E719]">
                      {prod.status}
                    </span>
                  </div>

                  <h2 className="mt-4 text-2xl font-extrabold text-[#091627] dark:text-white sm:text-3xl">
                    {prod.name}
                  </h2>
                  <p className="mt-2 text-sm font-bold text-[#1B4C40] dark:text-[#B3E719]">
                    {prod.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2] sm:text-base">
                    {prod.fullDescription}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {prod.problemsSolved.slice(0, 3).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs sm:text-sm font-medium text-[#091627] dark:text-[#E2EFEA]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1B4C40] dark:text-[#B3E719]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      href={`/products/${prod.slug}`}
                      className="inline-flex items-center gap-2 rounded-full border border-[#1B4C40] bg-[#1B4C40] px-6 py-3 text-xs font-bold text-white transition-all duration-300 hover:bg-[#B3E719] hover:text-[#1B4C40] dark:border-[#B3E719] dark:bg-[#B3E719] dark:text-[#1B4C40] dark:hover:bg-[#1B4C40] dark:hover:text-[#B3E719]"
                    >
                      <span>Explore Product Landing Page</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href={`/contact?product=${prod.slug}&intent=similar`}
                      className="inline-flex items-center gap-2 rounded-full border border-[#E2E8E5] bg-white px-5 py-3 text-xs font-bold text-[#091627] hover:border-[#1B4C40] dark:border-white/15 dark:bg-[#041410] dark:text-white"
                    >
                      <span>Build Similar Solution</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
