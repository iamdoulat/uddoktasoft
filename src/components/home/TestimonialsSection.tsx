"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Quote, User } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { sampleTestimonials } from "@/data/company";

export function TestimonialsSection() {
  const [active, setActive] = useState(0);

  // Gracefully hide until verified client testimonials are available
  if (sampleTestimonials.length === 0) return null;

  const current = sampleTestimonials[active];

  const handlePrev = () => {
    setActive((prev) =>
      prev === 0 ? sampleTestimonials.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActive((prev) =>
      prev === sampleTestimonials.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section className="bg-[#F8FAF9]/55 py-20 lg:py-28 border-t border-[#E2E8E5] dark:border-white/10 dark:bg-[#041410]/60">
      <Container>
        <div className="flex flex-col items-center justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            align="left"
            eyebrow="Testimonials"
            title="How Teams Use Uddokta Soft Platforms"
            description="Verified feedback from institutions and engineering teams running Uddokta Soft software."
          />

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E2E8E5] bg-white text-[#091627] transition-colors hover:border-[#1B4C40] hover:bg-[#EEF8D0] dark:border-white/15 dark:bg-[#09221B] dark:text-white dark:hover:border-[#B3E719] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#1B4C40] bg-[#1B4C40] text-white transition-all duration-300 hover:bg-[#B3E719] hover:text-[#1B4C40] dark:border-[#B3E719] dark:bg-[#B3E719] dark:text-[#1B4C40] dark:hover:bg-[#1B4C40] dark:hover:text-[#B3E719] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="mt-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-3xl border border-[#E2E8E5] bg-white p-7 sm:p-10 lg:p-12 shadow-[0_20px_50px_-24px_rgba(9,22,39,0.12)] dark:border-white/10 dark:bg-[#09221B]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EEF8D0] text-[#1B4C40] dark:bg-[#B3E719]/20 dark:text-[#B3E719]">
                  <Quote className="h-5 w-5" />
                </span>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#F1F5F3] px-3 py-1 text-xs font-bold text-[#091627] dark:bg-[#0D2B22] dark:text-[#F4F8F6]">
                    Product: {current.productUsed}
                  </span>
                  <span className="rounded-full bg-[#EEF8D0] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#1B4C40] dark:bg-[#B3E719]/20 dark:text-[#B3E719]">
                    Verified Client
                  </span>
                </div>
              </div>

              <blockquote className="mt-6 text-xl font-semibold leading-relaxed text-[#091627] dark:text-[#F4F8F6] sm:text-2xl lg:text-[26px]">
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8E5] pt-6 dark:border-white/10">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1B4C40] text-[#B3E719] dark:bg-[#B3E719] dark:text-[#1B4C40]">
                    <User className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-base font-bold text-[#091627] dark:text-white">
                      {current.name}
                    </p>
                    <p className="text-xs font-medium text-[#647671] dark:text-[#88A49B]">
                      {current.designation} · {current.company}
                    </p>
                  </div>
                </div>

                {/* Pagination Dots */}
                <div className="flex items-center gap-1">
                  {sampleTestimonials.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActive(idx)}
                      aria-label={`View testimonial ${idx + 1}`}
                      className="flex h-9 items-center justify-center px-1 cursor-pointer"
                    >
                      <span
                        className={`block h-2.5 rounded-full transition-all duration-300 ${
                          idx === active
                            ? "w-8 bg-[#1B4C40] dark:bg-[#B3E719]"
                            : "w-2.5 bg-[#E2E8E5] hover:bg-[#647671] dark:bg-white/20"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
