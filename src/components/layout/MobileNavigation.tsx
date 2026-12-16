"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ChevronDown, X } from "lucide-react";
import { mainNavLinks } from "@/data/navigation";
import { products } from "@/data/products";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { cn } from "@/lib/utils";

export function MobileNavigation({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
  const [productsOpen, setProductsOpen] = useState(false);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) {
      document.addEventListener("keydown", handleKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#041410]/65 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.nav
            aria-label="Mobile Navigation"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-0 top-0 bottom-0 flex w-full max-w-sm flex-col bg-white shadow-2xl dark:bg-[#041410] dark:border-l dark:border-white/10"
          >
            <div className="flex items-center justify-between border-b border-[#E2E8E5] px-5 py-4 dark:border-white/10">
              <BrandLogo variant="auto" />
              <div className="flex items-center gap-2">
                <ThemeToggle />
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation menu"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E2E8E5] text-[#091627] transition-colors hover:bg-[#F1F5F3] dark:border-white/15 dark:text-white dark:hover:bg-white/10"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-6">
              <ul className="space-y-1.5">
                {mainNavLinks.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);

                  if (item.hasMegaMenu) {
                    return (
                      <li key={item.href}>
                        <div
                          className={cn(
                            "flex items-center justify-between rounded-xl px-3 py-2.5 transition-colors",
                            isActive
                              ? "bg-[#1B4C40] text-white dark:bg-[#B3E719] dark:text-[#1B4C40]"
                              : "hover:bg-[#F1F5F3] dark:hover:bg-[#09221B]"
                          )}
                        >
                          <Link
                            href={item.href}
                            onClick={onClose}
                            aria-current={isActive ? "page" : undefined}
                            className={cn(
                              "inline-flex items-center gap-2 text-base font-semibold",
                              isActive
                                ? "text-white dark:text-[#1B4C40]"
                                : "text-[#4A5D58] dark:text-[#B5C9C2]"
                            )}
                          >
                            {isActive && (
                              <span
                                aria-hidden="true"
                                className="h-2 w-2 rounded-full bg-[#B3E719] dark:bg-[#1B4C40]"
                              />
                            )}
                            {item.label}
                          </Link>
                          <button
                            type="button"
                            aria-expanded={productsOpen}
                            aria-label="Toggle product links"
                            onClick={() => setProductsOpen((prev) => !prev)}
                            className={cn(
                              "flex h-8 w-8 items-center justify-center rounded-lg transition-colors",
                              isActive
                                ? "bg-white/15 text-white dark:bg-[#1B4C40]/15 dark:text-[#1B4C40]"
                                : "bg-[#F1F5F3] text-[#1B4C40] dark:bg-[#09221B] dark:text-[#B3E719]"
                            )}
                          >
                            <ChevronDown
                              className={cn(
                                "h-4 w-4 transition-transform",
                                productsOpen && "rotate-180"
                              )}
                            />
                          </button>
                        </div>

                        <AnimatePresence initial={false}>
                          {productsOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden pl-4"
                            >
                              <div className="mt-1 space-y-1 border-l-2 border-[#B3E719] pl-3 pb-2">
                                {products.slice(0, 6).map((prod) => (
                                  <Link
                                    key={prod.id}
                                    href={`/products/${prod.slug}`}
                                    onClick={onClose}
                                    className="block rounded-lg px-2.5 py-1.5 text-sm font-medium text-[#4A5D58] hover:bg-[#F1F5F3] hover:text-[#091627] dark:text-[#B5C9C2] dark:hover:bg-white/10 dark:hover:text-white"
                                  >
                                    {prod.name}
                                  </Link>
                                ))}
                                <Link
                                  href="/products"
                                  onClick={onClose}
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-bold text-[#1B4C40] dark:text-[#B3E719]"
                                >
                                  All Software Products
                                  <ArrowRight className="h-3.5 w-3.5" />
                                </Link>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </li>
                    );
                  }

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                          "flex items-center justify-between rounded-xl px-3 py-2.5 text-base font-semibold transition-colors",
                          isActive
                            ? "bg-[#1B4C40] text-white dark:bg-[#B3E719] dark:text-[#1B4C40]"
                            : "text-[#4A5D58] hover:bg-[#F1F5F3] hover:text-[#1B4C40] dark:text-[#B5C9C2] dark:hover:bg-[#09221B] dark:hover:text-[#B3E719]"
                        )}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="h-2 w-2 rounded-full bg-[#B3E719] dark:bg-[#1B4C40]" />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="border-t border-[#E2E8E5] p-5 space-y-3 bg-[#F8FAF9] dark:border-white/10 dark:bg-[#09221B]">
              <Link
                href="/contact"
                onClick={onClose}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-[#1B4C40] bg-[#1B4C40] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B3E719] hover:text-[#1B4C40] dark:border-[#B3E719] dark:bg-[#B3E719] dark:text-[#1B4C40] dark:hover:bg-[#1B4C40] dark:hover:text-[#B3E719]"
              >
                Let&apos;s Talk
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/products"
                onClick={onClose}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-[#E2E8E5] bg-white px-6 py-2.5 text-sm font-semibold text-[#091627] dark:border-white/15 dark:bg-[#041410] dark:text-white"
              >
                Explore Products
              </Link>
            </div>
          </motion.nav>
        </div>
      )}
    </AnimatePresence>
  );
}
