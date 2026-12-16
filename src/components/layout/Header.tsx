"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ChevronDown, Menu, Sparkles } from "lucide-react";
import { mainNavLinks } from "@/data/navigation";
import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { Container } from "@/components/shared/Container";
import { DynamicIcon } from "@/components/shared/IconMapper";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { ThemePillButton } from "@/components/shared/ThemePillButton";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMegaOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full transition-all duration-300",
          scrolled
            ? "border-b border-[#E2E8E5] bg-white/95 shadow-[0_8px_30px_-16px_rgba(9,22,39,0.12)] backdrop-blur-md dark:border-white/10 dark:bg-[#041410]/95 dark:shadow-[0_10px_30px_-16px_rgba(0,0,0,0.65)]"
            : "border-b border-transparent bg-[#F8FAF9]/85 backdrop-blur-md dark:bg-[#041410]/75"
        )}
      >
        <Container>
          <div className="flex h-16 items-center justify-between gap-4 sm:h-20">
            <BrandLogo variant="auto" />

            {/* Desktop Navigation */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-1 rounded-full border border-[#E2E8E5] bg-[#F1F5F3]/90 p-1 shadow-[0_6px_20px_-14px_rgba(27,76,64,0.2)] backdrop-blur-md dark:border-white/12 dark:bg-[#09221B]/95 dark:shadow-[0_10px_28px_-14px_rgba(0,0,0,0.65)]"
            >
              {mainNavLinks.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                if (item.hasMegaMenu) {
                  return (
                    <div
                      key={item.href}
                      ref={megaRef}
                      className="relative"
                      onMouseEnter={() => setMegaOpen(true)}
                      onMouseLeave={() => setMegaOpen(false)}
                    >
                      <button
                        type="button"
                        aria-expanded={megaOpen}
                        aria-haspopup="true"
                        onClick={() => setMegaOpen((prev) => !prev)}
                        className={cn(
                          "relative inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B3E719] cursor-pointer",
                          isActive
                            ? "text-white dark:text-[#1B4C40]"
                            : megaOpen
                              ? "bg-white text-[#1B4C40] shadow-xs dark:bg-[#0D2B22] dark:text-[#B3E719]"
                              : "text-[#4A5D58] hover:bg-white/95 hover:text-[#1B4C40] hover:shadow-xs dark:text-[#B5C9C2] dark:hover:bg-[#0D2B22] dark:hover:text-[#B3E719]"
                        )}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="header-active-pill"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 32,
                            }}
                            aria-hidden="true"
                            className="absolute inset-0 rounded-full bg-[#1B4C40] shadow-[0_6px_16px_-6px_rgba(27,76,64,0.55)] dark:bg-[#B3E719] dark:shadow-[0_6px_18px_-6px_rgba(179,231,25,0.45)]"
                          />
                        )}
                        <span className="relative z-10 inline-flex items-center gap-1.5">
                          {isActive && (
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 rounded-full bg-[#B3E719] dark:bg-[#1B4C40]"
                            />
                          )}
                          <span>{item.label}</span>
                          <ChevronDown
                            className={cn(
                              "h-3.5 w-3.5 transition-transform duration-200",
                              megaOpen && "rotate-180"
                            )}
                          />
                        </span>
                      </button>

                      <AnimatePresence>
                        {megaOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 8, scale: 0.98 }}
                            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                            className="absolute left-1/2 top-full pt-3 -translate-x-1/2 w-[740px] max-w-[calc(100vw-2rem)]"
                          >
                            <div className="rounded-3xl border border-[#E2E8E5] bg-white p-6 shadow-[0_28px_60px_-20px_rgba(9,22,39,0.22)] dark:border-white/12 dark:bg-[#09221B] dark:shadow-[0_28px_70px_-18px_rgba(0,0,0,0.75)]">
                              <div className="grid grid-cols-12 gap-6">
                                {/* Featured Products Column */}
                                <div className="col-span-7">
                                  <div className="mb-3 flex items-center justify-between">
                                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#647671] dark:text-[#88A49B]">
                                      Flagship Software Products
                                    </span>
                                    <Link
                                      href="/products"
                                      onClick={() => setMegaOpen(false)}
                                      className="inline-flex items-center gap-1 text-xs font-bold text-[#1B4C40] hover:underline dark:text-[#B3E719]"
                                    >
                                      View Directory
                                      <ArrowRight className="h-3 w-3" />
                                    </Link>
                                  </div>
                                  <div className="grid grid-cols-2 gap-2.5">
                                    {products.slice(0, 6).map((prod) => (
                                      <Link
                                        key={prod.id}
                                        href={`/products/${prod.slug}`}
                                        onClick={() => setMegaOpen(false)}
                                        className="group rounded-xl border border-transparent p-2.5 transition-all hover:border-[#E2E8E5] hover:bg-[#F8FAF9] dark:hover:border-white/12 dark:hover:bg-[#0D2B22]"
                                      >
                                        <div className="flex items-center justify-between gap-2">
                                          <span className="text-sm font-bold text-[#091627] group-hover:text-[#1B4C40] dark:text-white dark:group-hover:text-[#B3E719]">
                                            {prod.name}
                                          </span>
                                          <span
                                            className={cn(
                                              "rounded-full px-2 py-0.5 text-[10px] font-semibold",
                                              prod.status === "Live"
                                                ? "bg-[#EEF8D0] text-[#1B4C40] dark:bg-[#B3E719]/20 dark:text-[#B3E719]"
                                                : "bg-[#FDF2F0] text-[#9B4B3F] dark:bg-[#EAA79C]/15 dark:text-[#EAA79C]"
                                            )}
                                          >
                                            {prod.status}
                                          </span>
                                        </div>
                                        <p className="mt-1 line-clamp-1 text-xs text-[#647671] dark:text-[#88A49B]">
                                          {prod.category}
                                        </p>
                                      </Link>
                                    ))}
                                  </div>
                                </div>

                                {/* Categories Column */}
                                <div className="col-span-5 border-l border-[#E2E8E5] pl-5 flex flex-col justify-between dark:border-white/10">
                                  <div>
                                    <span className="mb-3 block font-mono text-[11px] font-bold uppercase tracking-wider text-[#647671] dark:text-[#88A49B]">
                                      Software Categories
                                    </span>
                                    <div className="space-y-1">
                                      {categories.slice(0, 6).map((cat) => (
                                        <Link
                                          key={cat.slug}
                                          href={`/products?category=${encodeURIComponent(cat.name)}`}
                                          onClick={() => setMegaOpen(false)}
                                          className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#4A5D58] hover:bg-[#F1F5F3] hover:text-[#091627] dark:text-[#B5C9C2] dark:hover:bg-white/10 dark:hover:text-white"
                                        >
                                          <span className="inline-flex items-center gap-2">
                                            <DynamicIcon
                                              name={cat.icon}
                                              className="h-3.5 w-3.5 text-[#1B4C40] dark:text-[#B3E719]"
                                            />
                                            {cat.name}
                                          </span>
                                          {cat.productCount > 0 && (
                                            <span className="font-mono text-[10px] text-[#647671] dark:text-[#88A49B]">
                                              {cat.productCount}
                                            </span>
                                          )}
                                        </Link>
                                      ))}
                                    </div>
                                  </div>

                                  <Link
                                    href="/contact?intent=custom"
                                    onClick={() => setMegaOpen(false)}
                                    className="mt-4 flex items-center justify-between rounded-2xl bg-[#091627] p-3 text-white transition-colors hover:bg-[#1B4C40] dark:bg-[#041410] dark:border dark:border-[#B3E719]/25"
                                  >
                                    <div>
                                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#B3E719]">
                                        <Sparkles className="h-3 w-3" />
                                        Custom Solution?
                                      </span>
                                      <p className="text-xs text-white/80">
                                        Talk to our solution architects
                                      </p>
                                    </div>
                                    <ArrowRight className="h-4 w-4 text-[#B3E719]" />
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "relative inline-flex items-center rounded-full px-4 py-1.5 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B3E719]",
                      isActive
                        ? "text-white dark:text-[#1B4C40]"
                        : "text-[#4A5D58] hover:bg-white/95 hover:text-[#1B4C40] hover:shadow-xs dark:text-[#B5C9C2] dark:hover:bg-[#0D2B22] dark:hover:text-[#B3E719]"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="header-active-pill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-[#1B4C40] shadow-[0_6px_16px_-6px_rgba(27,76,64,0.55)] dark:bg-[#B3E719] dark:shadow-[0_6px_18px_-6px_rgba(179,231,25,0.45)]"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[#B3E719] dark:bg-[#1B4C40]"
                        />
                      )}
                      <span>{item.label}</span>
                    </span>
                  </Link>
                );
              })}
            </nav>

            {/* Right Theme Toggle + CTA + Mobile Menu Trigger */}
            <div className="flex items-center gap-2.5">
              <ThemeToggle />

              <ThemePillButton
                href="/contact"
                size="sm"
                className="hidden sm:inline-flex"
              >
                Let&apos;s Talk
              </ThemePillButton>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E2E8E5] bg-white text-[#091627] lg:hidden transition-colors hover:bg-[#F1F5F3] dark:border-white/15 dark:bg-[#09221B] dark:text-white"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </Container>
      </header>

      <MobileNavigation open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
