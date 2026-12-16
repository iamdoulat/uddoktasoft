"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { ProductScreenshot } from "@/types/product";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function ProductGallery({
  productName,
  screenshots,
}: {
  productName: string;
  screenshots: ProductScreenshot[];
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeShot = screenshots[activeIdx] ?? screenshots[0];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight") {
        setActiveIdx((prev) => (prev + 1) % screenshots.length);
      }
      if (e.key === "ArrowLeft") {
        setActiveIdx((prev) =>
          prev === 0 ? screenshots.length - 1 : prev - 1
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, screenshots.length]);

  if (!screenshots.length) return null;

  return (
    <section className="bg-[#F8FAF9]/55 py-16 sm:py-20 lg:py-24 border-b border-[#E2E8E5] dark:border-white/10 dark:bg-[#041410]/60">
      <Container>
        <SectionHeading
          eyebrow="Product Screenshots"
          title={`Inside the ${productName} Workspace`}
          description="Explore the core command dashboard, specialized module views, and responsive mobile companion interfaces. Click any preview to expand."
        />

        <div className="mt-10 space-y-6">
          {/* Main Interactive Preview */}
          <div className="relative overflow-hidden rounded-3xl border border-[#E2E8E5] bg-white p-3 sm:p-5 shadow-[0_22px_55px_-22px_rgba(9,22,39,0.16)] transition-all duration-300 hover:border-[#1B4C40]/30 hover:shadow-[0_28px_65px_-22px_rgba(9,22,39,0.2)] dark:border-white/10 dark:bg-[#09221B] dark:hover:border-[#B3E719]/35">
            <div className="relative overflow-hidden rounded-2xl border border-[#E2E8E5] bg-[#F1F5F3] dark:border-white/10 dark:bg-[#041410]">
              <Image
                src={activeShot.image}
                alt={`${productName} — ${activeShot.title}`}
                width={800}
                height={540}
                unoptimized={activeShot.image.endsWith(".svg")}
                className="h-auto w-full object-cover"
              />

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Open screenshot in lightbox"
                className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-full bg-[#091627]/85 px-4 py-2 text-xs font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.03] hover:bg-[#1B4C40] dark:border dark:border-white/15 dark:hover:border-[#B3E719] cursor-pointer"
              >
                <Expand className="h-3.5 w-3.5 text-[#B3E719]" />
                <span>Lightbox View</span>
              </button>
            </div>

            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-2">
              <div>
                <span className="rounded-full bg-[#EEF8D0] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#1B4C40] dark:bg-[#B3E719]/20 dark:text-[#B3E719]">
                  {activeShot.category}
                </span>
                <h3 className="mt-2 text-lg font-bold text-[#091627] dark:text-white">
                  {activeShot.title}
                </h3>
                <p className="text-sm text-[#4A5D58] dark:text-[#B5C9C2]">{activeShot.caption}</p>
              </div>

              {screenshots.length > 1 && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous screenshot"
                    onClick={() =>
                      setActiveIdx((prev) =>
                        prev === 0 ? screenshots.length - 1 : prev - 1
                      )
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E2E8E5] bg-white text-[#091627] transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:border-[#1B4C40] hover:bg-[#EEF8D0] dark:border-white/15 dark:bg-[#041410] dark:text-white dark:hover:border-[#B3E719] dark:hover:bg-[#0D2B22] dark:hover:text-[#B3E719] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next screenshot"
                    onClick={() =>
                      setActiveIdx((prev) => (prev + 1) % screenshots.length)
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1B4C40] bg-[#1B4C40] text-white transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:bg-[#B3E719] hover:text-[#1B4C40] dark:border-[#B3E719] dark:bg-[#B3E719] dark:text-[#1B4C40] dark:hover:bg-[#1B4C40] dark:hover:text-[#B3E719] cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Thumbnail Selector Grid */}
          {screenshots.length > 1 && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {screenshots.map((shot, idx) => (
                <button
                  key={shot.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`group text-left rounded-2xl border p-3 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:scale-[1.02] cursor-pointer ${
                    idx === activeIdx
                      ? "border-[#1B4C40] bg-white shadow-md ring-2 ring-[#B3E719]/50 dark:border-[#B3E719] dark:bg-[#0D2B22]"
                      : "border-[#E2E8E5] bg-white/70 hover:border-[#1B4C40]/35 hover:bg-white hover:shadow-md dark:border-white/10 dark:bg-[#09221B]/70 dark:hover:border-[#B3E719]/45 dark:hover:bg-[#0D2B22]"
                  }`}
                >
                  <div className="overflow-hidden rounded-xl border border-[#E2E8E5] dark:border-white/10">
                    <Image
                      src={shot.image}
                      alt={shot.title}
                      width={400}
                      height={270}
                      unoptimized={shot.image.endsWith(".svg")}
                      className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#091627] dark:text-white">
                      {shot.title}
                    </span>
                    <span className="font-mono text-[10px] font-semibold text-[#647671] dark:text-[#88A49B]">
                      {shot.category}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </Container>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${productName} screenshot viewer`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#091627]/85 p-4 backdrop-blur-md"
            onClick={() => setLightboxOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl rounded-3xl border border-[#E2E8E5] bg-white p-4 sm:p-6 shadow-2xl dark:border-white/15 dark:bg-[#09221B]"
            >
              <div className="mb-3 flex items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1B4C40] dark:text-[#B3E719]">
                    {activeShot.category}
                  </span>
                  <h3 className="text-lg font-bold text-[#091627] dark:text-white">
                    {activeShot.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close lightbox"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E2E8E5] text-[#091627] transition-all duration-200 hover:scale-105 hover:bg-[#F1F5F3] dark:border-white/15 dark:text-white dark:hover:bg-[#0D2B22] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#E2E8E5] bg-[#F8FAF9] dark:border-white/10 dark:bg-[#041410]">
                <Image
                  src={activeShot.image}
                  alt={activeShot.title}
                  width={1200}
                  height={810}
                  unoptimized={activeShot.image.endsWith(".svg")}
                  className="h-auto max-h-[70vh] w-full object-contain"
                />
              </div>

              <div className="mt-4 flex items-center justify-between gap-4">
                <p className="text-sm text-[#4A5D58] dark:text-[#B5C9C2]">{activeShot.caption}</p>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setActiveIdx((prev) =>
                        prev === 0 ? screenshots.length - 1 : prev - 1
                      )
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E2E8E5] text-[#091627] transition-all duration-200 hover:scale-105 hover:bg-[#F1F5F3] dark:border-white/15 dark:text-white dark:hover:border-[#B3E719] dark:hover:bg-[#0D2B22] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() =>
                      setActiveIdx((prev) => (prev + 1) % screenshots.length)
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#091627] text-white transition-all duration-200 hover:scale-105 hover:bg-[#1B4C40] dark:bg-[#B3E719] dark:text-[#041410] dark:hover:bg-[#1B4C40] dark:hover:text-[#B3E719] cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
