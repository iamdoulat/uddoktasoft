"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowRight, CheckCircle2, Layers, ShieldCheck } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { ThemePillButton } from "@/components/shared/ThemePillButton";
import { products } from "@/data/products";

const heroShowcaseTabs = products;

const tabShortNames: Record<string, string> = {
  "pos-software": "POS",
  "google-voice-extension": "GV+",
};

interface HeroSlogan {
  lines: [string, string, string];
  highlightWord: string;
}

const heroSlogans: HeroSlogan[] = [
  {
    lines: ["Building Intelligent", "Software That Moves", "Businesses Forward."],
    highlightWord: "Businesses",
  },
  {
    lines: ["Engineering Scalable", "SaaS Platforms For", "Modern Enterprises."],
    highlightWord: "Modern",
  },
  {
    lines: ["Automating Complex", "Workflows With Clean", "Cloud Architecture."],
    highlightWord: "Cloud",
  },
  {
    lines: ["Empowering Teams", "With Dependable", "Digital Products."],
    highlightWord: "Digital",
  },
];

function renderHighlightedLine(line: string, highlightWord: string) {
  const idx = line.indexOf(highlightWord);
  if (idx === -1) return line;
  const before = line.slice(0, idx);
  const match = line.slice(idx, idx + highlightWord.length);
  const after = line.slice(idx + highlightWord.length);

  return (
    <>
      {before}
      <span className="relative inline-block">
        <span className="relative z-10 text-[#1B4C40] dark:text-[#B3E719]">
          {match}
        </span>
        <span
          aria-hidden="true"
          className="absolute bottom-1 left-0 right-0 h-2.5 sm:h-3 rounded-full bg-[#B3E719]/65 dark:bg-[#1B4C40] -z-0"
        />
      </span>
      {after}
    </>
  );
}

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isShowcasePaused, setIsShowcasePaused] = useState(false);
  const activeProduct = heroShowcaseTabs[activeIndex];

  useEffect(() => {
    if (isShowcasePaused) return;
    const timer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % heroShowcaseTabs.length);
    }, 3000);
    return () => clearTimeout(timer);
  }, [activeIndex, isShowcasePaused]);

  const [sloganIndex, setSloganIndex] = useState(0);
  const [charCount, setCharCount] = useState(
    heroSlogans[0].lines.join("\n").length
  );
  const [phase, setPhase] = useState<"pause" | "deleting" | "typing">("pause");

  const currentSlogan = heroSlogans[sloganIndex];
  const fullText = currentSlogan.lines.join("\n");

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    if (phase === "pause") {
      timer = setTimeout(() => setPhase("deleting"), 2400);
    } else if (phase === "deleting") {
      if (charCount > 0) {
        timer = setTimeout(() => setCharCount((c) => c - 1), 22);
      } else {
        timer = setTimeout(() => {
          setSloganIndex((idx) => (idx + 1) % heroSlogans.length);
          setPhase("typing");
        }, 220);
      }
    } else {
      if (charCount < fullText.length) {
        timer = setTimeout(() => setCharCount((c) => c + 1), 42);
      } else {
        timer = setTimeout(() => setPhase("pause"), 80);
      }
    }

    return () => clearTimeout(timer);
  }, [charCount, fullText.length, phase]);

  const typedLines = fullText.slice(0, charCount).split("\n");
  const activeLineIdx = Math.max(0, typedLines.length - 1);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  const pill1X = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const pill1Y = useTransform(smoothY, [-0.5, 0.5], [-12, 12]);
  const pill2X = useTransform(smoothX, [-0.5, 0.5], [18, -18]);
  const pill2Y = useTransform(smoothY, [-0.5, 0.5], [14, -14]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden bg-transparent pt-10 pb-20 sm:pt-12 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      {/* Soft Gradient Orbs over global InteractiveGridBackground */}
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.3, 0.45, 0.3] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-28 right-[-8%] h-[460px] w-[460px] rounded-full bg-[#B3E719]/25 dark:bg-[#B3E719]/15 blur-[95px]"
      />
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.25, 0.4, 0.25] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="pointer-events-none absolute -bottom-32 left-[-8%] h-[420px] w-[420px] rounded-full bg-[#EAA79C]/25 dark:bg-[#1B4C40]/45 blur-[100px]"
      />

      <Container className="relative">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#1B4C40]/15 bg-white px-4 py-1.5 shadow-sm dark:border-[#B3E719]/25 dark:bg-[#09221B]">
              <span className="flex h-2 w-2 rounded-full bg-[#B3E719] ring-4 ring-[#B3E719]/25" />
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#1B4C40] dark:text-[#B3E719]">
                Software Products &amp; Engineering Studio
              </span>
            </div>

            <h1
              aria-label={fullText.replace(/\n/g, " ")}
              className="mt-6 min-h-[138px] sm:min-h-[168px] lg:min-h-[186px] text-4xl font-extrabold tracking-tight text-[#091627] dark:text-[#F4F8F6] sm:text-5xl lg:text-[54px] lg:leading-[1.09]"
            >
              {[0, 1, 2].map((lineIdx) => {
                const lineText = typedLines[lineIdx] ?? "";
                const showCaret = lineIdx === activeLineIdx;

                return (
                  <span key={lineIdx} className="block">
                    {renderHighlightedLine(lineText, currentSlogan.highlightWord)}
                    {showCaret && (
                      <span
                        aria-hidden="true"
                        className="ml-1 inline-block h-[0.84em] w-[3px] translate-y-[0.06em] rounded-full bg-[#1B4C40] dark:bg-[#B3E719] animate-pulse"
                      />
                    )}
                  </span>
                );
              })}
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2] sm:text-lg">
              We design and develop powerful software solutions that simplify complex
              workflows, automate business operations, and help organizations grow with
              confidence.
            </p>

            {/* CTAs */}
            <div className="mt-6 flex flex-wrap items-center justify-center sm:justify-start gap-3.5">
              <ThemePillButton href="/products" size="lg">
                Explore Our Software
              </ThemePillButton>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#1B4C40]/20 bg-white px-7 py-3 text-sm font-bold text-[#1B4C40] transition-all duration-300 hover:border-[#1B4C40] hover:bg-[#EEF8D0] dark:border-white/15 dark:bg-[#09221B] dark:text-white dark:hover:border-[#B3E719] dark:hover:bg-[#0D2B22]"
              >
                <span>Let&apos;s Discuss Your Project</span>
              </Link>
            </div>

            {/* Trust Highlights */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3 border-t border-[#E2E8E5] pt-4 dark:border-white/12">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1B4C40] dark:text-[#B3E719]" />
                <span className="text-xs font-semibold text-[#091627] dark:text-[#E2EFEA]">
                  8 Independent SaaS Suites
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#1B4C40] dark:text-[#B3E719]" />
                <span className="text-xs font-semibold text-[#091627] dark:text-[#E2EFEA]">
                  Multi-Tenant Architecture
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Layers className="h-4 w-4 shrink-0 text-[#1B4C40] dark:text-[#B3E719]" />
                <span className="text-xs font-semibold text-[#091627] dark:text-[#E2EFEA]">
                  End-to-End Custom Builds
                </span>
              </div>
            </div>

            {/* Subtle Floating Accent Card positioned below Trust Highlights */}
            <div className="relative z-20 mt-4 flex justify-center sm:justify-end lg:translate-x-10">
              <motion.div
                style={{ x: pill2X, y: pill2Y }}
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="inline-flex items-center gap-3 rounded-2xl border border-[#E2E8E5] bg-[#091627] px-4 py-3 text-white shadow-xl dark:border-[#B3E719]/25 dark:bg-[#0D2B22]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B3E719] text-[#091627] font-mono text-sm font-bold">
                  100%
                </div>
                <div>
                  <p className="text-xs font-bold text-white">In-House Product IP</p>
                  <p className="text-[11px] text-white/65">
                    Owned &amp; maintained by Uddokta Soft
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Interactive Product Dashboard Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            <div
              onMouseEnter={() => setIsShowcasePaused(true)}
              onMouseLeave={() => setIsShowcasePaused(false)}
              className="relative rounded-[28px] border border-[#E2E8E5] bg-white p-3 sm:p-4 shadow-[0_28px_70px_-22px_rgba(9,22,39,0.18)] dark:border-white/12 dark:bg-[#09221B] dark:shadow-[0_28px_70px_-22px_rgba(0,0,0,0.65)]"
            >
              {/* Interactive Suite Selector Bar */}
              <div
                className="mb-3 flex flex-wrap items-center gap-1.5 px-1"
                role="tablist"
                aria-label="Featured software product preview"
              >
                {heroShowcaseTabs.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={activeIndex === idx}
                    onClick={() => setActiveIndex(idx)}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition-all cursor-pointer ${
                      activeIndex === idx
                        ? "bg-[#1B4C40] text-white shadow-sm dark:bg-[#B3E719] dark:text-[#1B4C40]"
                        : "bg-[#F1F5F3] text-[#4A5D58] hover:bg-[#E2E8E5] dark:bg-[#0D2B22] dark:text-[#B5C9C2] dark:hover:bg-white/10"
                    }`}
                  >
                    {tabShortNames[item.slug] ?? item.name}
                  </button>
                ))}
              </div>

              {/* Dashboard Image */}
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#E2E8E5] bg-[#F8FAF9] dark:border-white/10 dark:bg-[#041410]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProduct.id}
                    initial={{ opacity: 0, y: 8, scale: 0.99 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.99 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full"
                  >
                    <Image
                      src={activeProduct.heroImage}
                      alt={`${activeProduct.name} — ${activeProduct.tagline}`}
                      width={1280}
                      height={800}
                      priority
                      unoptimized={activeProduct.heroImage.endsWith(".svg")}
                      className="h-full w-full object-cover object-top"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom Context Strip */}
              <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-2xl bg-[#F8FAF9] px-4 py-3 border border-[#E2E8E5] dark:bg-[#0D2B22] dark:border-white/10">
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#1B4C40] dark:text-[#B3E719]">
                    {activeProduct.name} · {activeProduct.category}
                  </span>
                  <p className="text-xs sm:text-sm font-semibold text-[#091627] dark:text-white">
                    {activeProduct.tagline}
                  </p>
                </div>
                <Link
                  href={`/products/${activeProduct.slug}`}
                  className="group inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-[#1B4C40]/20 bg-[#EEF8D0] px-3.5 py-1.5 text-xs font-bold text-[#1B4C40] transition-all duration-300 hover:border-[#1B4C40] hover:bg-[#1B4C40] hover:text-white dark:border-[#B3E719]/30 dark:bg-[#B3E719]/15 dark:text-[#B3E719] dark:hover:bg-[#B3E719] dark:hover:text-[#1B4C40]"
                >
                  <span>View Details</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            {/* Subtle Floating Parallax Pill (Top Right) */}
            <motion.div
              style={{ x: pill1X, y: pill1Y }}
              className="hidden xl:flex absolute -top-9 right-4 z-20 items-center gap-2 rounded-full rounded-bl-none border border-[#1B4C40]/15 bg-[#1B4C40] px-4 py-2 text-xs font-bold text-white shadow-lg pointer-events-none dark:border-[#B3E719]/35"
            >
              <span className="h-2 w-2 rounded-full bg-[#B3E719]" />
              <span>Multi-Tenant SaaS</span>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
