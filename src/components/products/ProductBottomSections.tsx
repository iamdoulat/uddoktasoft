import Link from "next/link";
import { ArrowRight, ArrowUpRight, Quote, User } from "lucide-react";
import type { SoftwareProduct } from "@/types/product";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Accordion } from "@/components/ui/accordion";

export function ProductBottomSections({
  product,
}: {
  product: SoftwareProduct;
}) {
  return (
    <>
      {/* 11. Customer Testimonials (optional) */}
      {product.testimonials && product.testimonials.length > 0 && (
        <section className="bg-[#F8FAF9]/55 py-16 sm:py-20 border-b border-[#E2E8E5] dark:border-white/10 dark:bg-[#041410]/60">
          <Container>
            <SectionHeading
              eyebrow="Customer Feedback"
              title={`What Teams Say About ${product.name}`}
            />
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {product.testimonials.map((t, idx) => (
                <div
                  key={idx}
                  className="rounded-3xl border border-[#E2E8E5] bg-white p-7 shadow-sm transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:scale-[1.02] hover:border-[#1B4C40]/35 hover:shadow-[0_20px_44px_-16px_rgba(9,22,39,0.14)] dark:border-white/10 dark:bg-[#09221B] dark:hover:border-[#B3E719]/50 dark:hover:bg-[#0D2B22] dark:hover:shadow-[0_20px_44px_-14px_rgba(179,231,25,0.2)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Quote className="h-6 w-6 text-[#1B4C40] dark:text-[#B3E719]" />
                    <span className="rounded-full bg-[#FDF2F0] px-3 py-1 font-mono text-[10px] font-bold uppercase text-[#9B4B3F] dark:bg-[#EAA79C]/15 dark:text-[#EAA79C]">
                      {t.verifiedLabel}
                    </span>
                  </div>
                  <p className="mt-4 text-base font-medium leading-relaxed text-[#091627] dark:text-[#F4F8F6]">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-6 flex items-center gap-3 border-t border-[#E2E8E5] pt-4 dark:border-white/10">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#091627] text-[#B3E719] dark:bg-[#B3E719] dark:text-[#041410]">
                      <User className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[#091627] dark:text-white">
                        {t.authorName}
                      </p>
                      <p className="text-xs text-[#647671] dark:text-[#88A49B]">
                        {t.designation} · {t.company}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* 12. Product FAQ */}
      {product.faqs.length > 0 && (
        <section className="bg-[#F8FAF9]/55 py-16 sm:py-20 border-b border-[#E2E8E5] dark:border-white/10 dark:bg-[#041410]/60">
          <Container>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <SectionHeading
                  align="left"
                  eyebrow="Product FAQs"
                  title={`Questions About ${product.name}`}
                  description="Clear answers on onboarding, data import, licensing, and technical capabilities."
                />
              </div>
              <div className="lg:col-span-7">
                <Accordion items={product.faqs} />
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* 13. Final Conversion Section */}
      <section className="bg-white/75 py-16 sm:py-20 dark:bg-[#041410]/70">
        <Container>
          <div className="relative overflow-hidden rounded-[32px] bg-[#1B4C40] px-6 py-12 text-center text-white sm:px-12 sm:py-16 shadow-[0_28px_65px_-22px_rgba(27,76,64,0.45)]">
            <div className="pointer-events-none absolute inset-0 bg-dark-grid opacity-40" />
            <div className="relative mx-auto max-w-3xl">
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                Ready to Transform Your Business with {product.name}?
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
                Schedule a personalized walkthrough with our product specialists or
                start your onboarding plan today.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <Link
                  href={`/contact?product=${product.slug}&intent=get-started`}
                  className="group inline-flex items-center gap-2 rounded-full bg-[#B3E719] px-7 py-3.5 text-sm font-bold text-[#091627] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:bg-[#a2d60d] hover:shadow-lg"
                >
                  <span>Get Started</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>

                <Link
                  href={`/contact?product=${product.slug}&intent=demo`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:border-[#B3E719] hover:bg-white/15"
                >
                  <span>Request a Demo</span>
                </Link>

                <Link
                  href={`/contact?product=${product.slug}&intent=sales`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:border-[#B3E719]/60 hover:bg-white/15"
                >
                  <span>Contact Sales</span>
                </Link>

                {product.websiteUrl && (
                  <a
                    href={product.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 rounded-full px-4 py-3 text-sm font-bold text-[#B3E719] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10"
                  >
                    <span>Visit Live Website</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
