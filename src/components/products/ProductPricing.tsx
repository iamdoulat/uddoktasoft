"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { ProductPricingPlan } from "@/types/product";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function ProductPricing({
  productName,
  productSlug,
  plans,
}: {
  productName: string;
  productSlug: string;
  plans?: ProductPricingPlan[];
}) {
  const [annual, setAnnual] = useState(true);

  // Gracefully hide pricing section entirely if pricing is unavailable
  if (!plans || plans.length === 0) return null;

  const hasAnnualOptions = plans.some((p) => Boolean(p.priceAnnual));

  return (
    <section className="bg-white/75 py-16 sm:py-20 lg:py-24 border-b border-[#E2E8E5] dark:border-white/10 dark:bg-[#09221B]/45">
      <Container>
        <SectionHeading
          eyebrow="Transparent Licensing"
          title={`${productName} Plans`}
          description="Flexible licensing tiers designed for teams of all sizes—contact our solutions team for custom hosting or institutional quotes."
        />

        {/* Billing Toggle */}
        {hasAnnualOptions && (
          <div className="mt-8 flex items-center justify-center gap-3">
            <span
              className={`text-sm font-bold ${
                !annual ? "text-[#091627] dark:text-white" : "text-[#647671] dark:text-[#88A49B]"
              }`}
            >
              Monthly
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={annual}
              aria-label="Toggle annual billing discount"
              onClick={() => setAnnual((prev) => !prev)}
              className="relative inline-flex h-7 w-13 items-center rounded-full bg-[#091627] p-1 transition-all duration-200 hover:scale-105 dark:bg-[#1B4C40] cursor-pointer"
            >
              <span
                className={`inline-block h-5 w-5 rounded-full bg-[#B3E719] transition-transform ${
                  annual ? "translate-x-6" : "translate-x-0"
                }`}
              />
            </button>
            <span
              className={`text-sm font-bold ${
                annual ? "text-[#091627] dark:text-white" : "text-[#647671] dark:text-[#88A49B]"
              }`}
            >
              Annual
            </span>
            <span className="rounded-full bg-[#EEF8D0] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#1B4C40] dark:bg-[#B3E719]/20 dark:text-[#B3E719]">
              SAVE ON ANNUAL
            </span>
          </div>
        )}

        <div
          className={`mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 ${
            plans.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
          }`}
        >
          {plans.map((plan) => {
            const displayPrice =
              annual && plan.priceAnnual ? plan.priceAnnual : plan.priceMonthly;

            return (
              <div
                key={plan.name}
                className={`flex flex-col justify-between rounded-3xl border p-7 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:scale-[1.02] ${
                  plan.highlighted
                    ? "border-[#1B4C40] bg-[#091627] text-white shadow-[0_24px_60px_-20px_rgba(9,22,39,0.4)] hover:border-[#B3E719] hover:shadow-[0_26px_64px_-18px_rgba(179,231,25,0.28)] dark:border-[#B3E719]/45 dark:bg-[#0D2B22]"
                    : "border-[#E2E8E5] bg-[#F8FAF9] text-[#091627] hover:border-[#1B4C40]/35 hover:bg-white hover:shadow-[0_20px_46px_-16px_rgba(9,22,39,0.14)] dark:border-white/10 dark:bg-[#09221B] dark:text-white dark:hover:border-[#B3E719]/50 dark:hover:bg-[#0D2B22] dark:hover:shadow-[0_20px_46px_-14px_rgba(179,231,25,0.2)]"
                }`}
              >
                <div>
                  <h3 className="text-lg font-bold">{plan.name}</h3>
                  <p
                    className={`mt-2 text-sm ${
                      plan.highlighted ? "text-white/70" : "text-[#4A5D58] dark:text-[#B5C9C2]"
                    }`}
                  >
                    {plan.description}
                  </p>

                  <div className="mt-6 flex items-baseline gap-1.5">
                    <span className="text-4xl font-extrabold">{displayPrice}</span>
                    {displayPrice !== "Custom" && (
                      <span
                        className={`text-xs font-semibold ${
                          plan.highlighted ? "text-white/60" : "text-[#647671] dark:text-[#88A49B]"
                        }`}
                      >
                        / month {annual && plan.priceAnnual ? "(billed yearly)" : ""}
                      </span>
                    )}
                  </div>

                  <ul className="mt-6 space-y-3 border-t border-current/10 pt-6">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm">
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            plan.highlighted ? "text-[#B3E719]" : "text-[#1B4C40] dark:text-[#B3E719]"
                          }`}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/contact?product=${productSlug}&plan=${encodeURIComponent(plan.name)}`}
                  className={`group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] ${
                    plan.highlighted
                      ? "bg-[#B3E719] text-[#091627] hover:bg-[#a2d60d]"
                      : "bg-[#091627] text-white hover:bg-[#1B4C40] dark:bg-white/10 dark:hover:bg-[#B3E719] dark:hover:text-[#041410]"
                  }`}
                >
                  <span>{plan.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
