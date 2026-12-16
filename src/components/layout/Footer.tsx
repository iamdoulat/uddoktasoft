"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Script from "next/script";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Globe,
  Mail,
  MapPin,
  Phone,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { Container } from "@/components/shared/Container";
import { WhatsAppIcon } from "@/components/shared/ContactInteractiveHub";
import { products } from "@/data/products";
import { services } from "@/data/services";
import { footerLegalLinks, footerQuickLinks } from "@/data/navigation";
import { SITE_CONFIG } from "@/lib/seo";

const VBOUT_FORM_URL = "https://app.vbout.com/bipsms/f/203563";

const emptySubscribe = () => () => {};

export function Footer() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [modalOpen, setModalOpen] = useState(false);
  const currentYear = mounted ? new Date().getFullYear() : 2026;
  const telHref = `tel:${SITE_CONFIG.phone.replace(/[^+\d]/g, "")}`;

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalOpen]);

  return (
    <>
      <Script
        src="https://www.vbt.io/ext/vbtforms.js?lang=en"
        strategy="afterInteractive"
        charSet="utf-8"
      />
      <footer className="relative overflow-hidden bg-[#091627] text-white dark:bg-[#030F0C] dark:border-t dark:border-white/10">
      <div className="pointer-events-none absolute inset-0 bg-dark-grid opacity-55" />
      <div className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-[#1B4C40]/35 blur-3xl" />

      <Container className="relative py-16 lg:py-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-4 space-y-5">
            <BrandLogo variant="light" />
            <p className="max-w-sm text-sm leading-relaxed text-white/70">
              {SITE_CONFIG.description}
            </p>
            <div className="space-y-2.5 text-sm text-white/75">
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#B3E719]" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-[#B3E719] transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
              {SITE_CONFIG.phone && (
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-[#EAA79C]" aria-hidden="true" />
                  <a
                    href={`tel:${SITE_CONFIG.phone.replace(/[^+\d]/g, "")}`}
                    className="hover:text-[#B3E719] transition-colors"
                  >
                    {SITE_CONFIG.phone}
                  </a>
                </div>
              )}
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-[#B3E719]" aria-hidden="true" />
                <span>{SITE_CONFIG.location}</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 pt-2">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Uddokta Soft GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-colors hover:border-[#B3E719] hover:text-[#B3E719]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-1.94c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.07.78 2.15v3.19c0 .31.21.66.79.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Uddokta Soft LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-colors hover:border-[#B3E719] hover:text-[#B3E719]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M4.98 3.5a2.48 2.48 0 1 1 0 4.96 2.48 2.48 0 0 1 0-4.96ZM3 9h3.96v12H3V9Zm6.78 0h3.8v1.64h.05c.53-1 1.82-2.05 3.75-2.05 4.01 0 4.75 2.64 4.75 6.07V21h-3.96v-5.61c0-1.34-.02-3.06-1.86-3.06-1.87 0-2.16 1.46-2.16 2.96V21H9.78V9Z" />
                </svg>
              </a>
              <Link
                href="/contact"
                aria-label="Uddokta Soft Website Contact"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-colors hover:border-[#B3E719] hover:text-[#B3E719]"
              >
                <Globe className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#B3E719]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {footerQuickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Software Products */}
          <div className="col-span-1 lg:col-span-3">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#B3E719]">
              Software Products
            </h3>
            <ul className="mt-4 space-y-2.5">
              {products.map((prod) => (
                <li key={prod.id}>
                  <Link
                    href={`/products/${prod.slug}`}
                    className="inline-flex flex-wrap items-center gap-1.5 text-sm text-white/70 transition-colors hover:text-white"
                  >
                    <span>{prod.name}</span>
                    {prod.status !== "Live" && (
                      <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-[#EAA79C]">
                        {prod.status}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services + Newsletter */}
          <div className="col-span-2 lg:col-span-3 space-y-6">
            <div>
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#B3E719]">
                Core Services
              </h3>
              <ul className="mt-4 space-y-2">
                {services.slice(0, 5).map((srv) => (
                  <li key={srv.id}>
                    <Link
                      href={`/services#${srv.slug}`}
                      className="text-sm text-white/70 transition-colors hover:text-white"
                    >
                      {srv.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/12 bg-white/5 p-4">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-white">Product Updates</h4>
                <a
                  href={VBOUT_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-[#B3E719]/15 px-2.5 py-0.5 text-[10px] font-bold text-[#B3E719] transition-colors hover:bg-[#B3E719] hover:text-[#041410]"
                >
                  <span>Direct Link</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
              <p className="mt-1 text-xs text-white/65">
                Get release notes, engineering insights, and product announcements.
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setModalOpen(true);
                }}
                className="mt-3"
              >
                <div className="flex gap-2">
                  <span className="relative flex min-w-0 flex-1">
                    <label htmlFor="footer-newsletter" className="sr-only">
                      Subscribe to product updates
                    </label>
                    <input
                      id="footer-newsletter"
                      type="email"
                      readOnly
                      onClick={() => setModalOpen(true)}
                      value=""
                      placeholder="you@company.com"
                      aria-haspopup="dialog"
                      className="w-full cursor-pointer rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-xs text-white placeholder:text-white/50 transition-colors hover:border-[#B3E719]/60 focus:border-[#B3E719] focus:outline-none"
                    />
                  </span>
                  <button
                    type="button"
                    onClick={() => setModalOpen(true)}
                    aria-haspopup="dialog"
                    aria-expanded={modalOpen}
                    aria-label="Open Product Updates subscription form"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#B3E719] bg-[#B3E719] text-[#1B4C40] transition-all duration-300 hover:scale-105 hover:bg-[#1B4C40] hover:text-[#B3E719] cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Interactive Bottom Bar */}
        <div className="mt-14 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4 sm:px-6 backdrop-blur-sm">
          <div className="flex flex-col items-center justify-between gap-4 lg:flex-row">
            {/* Copyright & Live Status */}
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-white/75 lg:justify-start">
              <p className="font-medium text-white/85">
                © 2001-{currentYear} {SITE_CONFIG.name}. All rights reserved.
              </p>
              <span className="hidden h-3.5 w-px bg-white/15 sm:inline-block" />
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#25D366]/30 bg-[#25D366]/10 px-2.5 py-1 text-[11px] font-semibold text-[#6ee7a0] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#25D366]/60 hover:bg-[#25D366]/20"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#25D366] animate-pulse" />
                <span>Support &amp; Systems Active</span>
              </Link>
            </div>

            {/* Interactive Quick Support & Legal Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-white/80 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#25D366]/60 hover:bg-[#25D366]/15 hover:text-[#6ee7a0]"
              >
                <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" />
                <span>WhatsApp</span>
              </a>

              <a
                href={telHref}
                aria-label={`Call ${SITE_CONFIG.phone}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-white/80 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#EAA79C]/60 hover:bg-[#EAA79C]/15 hover:text-[#EAA79C]"
              >
                <Phone className="h-3 w-3 text-[#EAA79C]" />
                <span>{SITE_CONFIG.phone}</span>
              </a>

              {footerLegalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-full border border-white/12 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-white/75 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B3E719]/50 hover:bg-[#B3E719]/15 hover:text-[#B3E719]"
                >
                  {link.label}
                </Link>
              ))}

              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                aria-label="Scroll back to top"
                className="inline-flex items-center gap-1 rounded-full border border-[#B3E719]/35 bg-[#B3E719]/15 px-3 py-1.5 text-[11px] font-bold text-[#B3E719] transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.03] hover:bg-[#B3E719] hover:text-[#041410] cursor-pointer"
              >
                <span>Top</span>
                <ArrowUp className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </footer>

      {/* Product Updates VBOUT Popup Modal */}
      <div
        role="dialog"
        aria-modal="true"
        aria-hidden={!modalOpen}
        aria-labelledby="product-updates-modal-title"
        onClick={() => setModalOpen(false)}
        className={`fixed inset-0 z-50 flex items-center justify-center bg-[#041410]/80 p-4 backdrop-blur-md transition-all duration-300 ${
          modalOpen
            ? "visible opacity-100 pointer-events-auto"
            : "invisible opacity-0 pointer-events-none"
        }`}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className={`relative w-full max-w-md rounded-3xl border border-[#E2E8E5] bg-white p-5 sm:p-6 shadow-2xl transition-all duration-300 dark:border-white/15 dark:bg-[#09221B] ${
            modalOpen ? "scale-100 translate-y-0" : "scale-95 translate-y-4"
          }`}
        >
          <div className="flex items-start justify-between gap-4 border-b border-[#E2E8E5] pb-4 dark:border-white/10">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF8D0] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#1B4C40] dark:bg-[#B3E719]/20 dark:text-[#B3E719]">
                Product Updates
              </span>
              <h3
                id="product-updates-modal-title"
                className="mt-2 text-lg font-bold text-[#091627] dark:text-white"
              >
                Subscribe for Release Notes &amp; News
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close subscription form"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E2E8E5] text-[#091627] transition-all hover:scale-105 hover:bg-[#F1F5F3] dark:border-white/15 dark:text-white dark:hover:bg-[#0D2B22] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div
            id="vbtEFWrapper-203563"
            className="mt-4 max-h-[65vh] overflow-y-auto rounded-2xl border border-[#E2E8E5] bg-white p-2 text-[#091627]"
          >
            <div
              className="vboutEmbedFormBox"
              id="vboutEmbedFormBox-203563"
              data-vbtfc="04482766d30a274d4170aab83cbf918d"
              suppressHydrationWarning
            />
          </div>

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#E2E8E5] pt-3 text-xs dark:border-white/10">
            <span className="text-[#647671] dark:text-[#88A49B]">
              Official Uddokta Soft updates portal
            </span>
            <a
              href={VBOUT_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-bold text-[#1B4C40] hover:underline dark:text-[#B3E719]"
            >
              <span>Open Full Form</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
