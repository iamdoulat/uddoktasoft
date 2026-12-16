"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUp } from "lucide-react";

/**
 * Floating Scroll-to-Top button anchored directly above the bottom-right
 * Tawk.to chat icon on both mobile and desktop viewports.
 */
export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleScrollTop = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={handleScrollTop}
          aria-label="Scroll to top"
          title="Back to top"
          initial={{ opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.9 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="group fixed bottom-[88px] right-[24px] sm:bottom-[92px] sm:right-[28px] z-40 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#B3E719] bg-[#1B4C40] text-[#B3E719] shadow-[0_12px_28px_-10px_rgba(27,76,64,0.65)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B3E719] hover:text-[#1B4C40] hover:shadow-[0_14px_30px_-10px_rgba(179,231,25,0.5)] dark:bg-[#09221B]/95 dark:text-[#B3E719] dark:hover:bg-[#B3E719] dark:hover:text-[#1B4C40] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B3E719] cursor-pointer"
        >
          <ArrowUp
            className="h-4.5 w-4.5 transition-transform duration-300 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
