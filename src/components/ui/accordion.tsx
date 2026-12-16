"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AccordionItemData {
  question: string;
  answer: string;
}

export function Accordion({
  items,
  className,
  dark = false,
}: {
  items: AccordionItemData[];
  className?: string;
  dark?: boolean;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className={cn("space-y-3", className)}>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        const buttonId = `faq-btn-${idx}`;

        return (
          <div
            key={item.question}
            className={cn(
              "rounded-2xl border transition-all duration-300",
              dark
                ? isOpen
                  ? "border-[#B3E719]/50 bg-white/10"
                  : "border-white/12 bg-white/5 hover:border-white/25"
                : isOpen
                  ? "border-[#1B4C40]/30 bg-white shadow-[0_14px_34px_-16px_rgba(9,22,39,0.12)] dark:border-[#B3E719]/40 dark:bg-[#09221B]"
                  : "border-[#E2E8E5] bg-white hover:border-[#1B4C40]/20 dark:border-white/10 dark:bg-[#09221B]/80 dark:hover:border-white/25"
            )}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className={cn(
                  "flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left text-base sm:text-lg font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B3E719] rounded-2xl cursor-pointer",
                  dark ? "text-white" : "text-[#091627] dark:text-[#F4F8F6]"
                )}
              >
                <span>{item.question}</span>
                <span
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300",
                    isOpen
                      ? "bg-[#B3E719] text-[#091627]"
                      : dark
                        ? "bg-white/10 text-white"
                        : "bg-[#F1F5F3] text-[#091627] dark:bg-white/10 dark:text-white"
                  )}
                >
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform duration-300",
                      isOpen && "rotate-180"
                    )}
                  />
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div
                    className={cn(
                      "px-5 pb-5 sm:px-6 sm:pb-6 pt-0 text-sm sm:text-base leading-relaxed",
                      dark ? "text-white/75" : "text-[#4A5D58] dark:text-[#B5C9C2]"
                    )}
                  >
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
