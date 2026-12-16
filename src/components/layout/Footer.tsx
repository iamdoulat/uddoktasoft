"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  Loader2,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { Container } from "@/components/shared/Container";
import { products } from "@/data/products";
import { services } from "@/data/services";
import { footerLegalLinks, footerQuickLinks } from "@/data/navigation";
import { SITE_CONFIG } from "@/lib/seo";

const emptySubscribe = () => () => {};

export function Footer() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [email, setEmail] = useState("");
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [subscribeError, setSubscribeError] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubscribing) return;

    const normalized = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(normalized) || normalized.length > 160) {
      setSubscribeError("Please enter a valid work email address.");
      return;
    }

    setSubscribeError("");
    setIsSubscribing(true);

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: normalized }),
      });

      const data = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !data.ok) {
        setSubscribeError(data.error || "Unable to subscribe right now.");
        return;
      }

      setSubscribed(true);
      setEmail("");
    } catch {
      setSubscribeError("Network error. Please try again.");
    } finally {
      setIsSubscribing(false);
    }
  };

  return (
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
                  <span>{SITE_CONFIG.phone}</span>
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
              {products.slice(0, 6).map((prod) => (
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
              <h4 className="text-sm font-bold text-white">Product Updates</h4>
              <p className="mt-1 text-xs text-white/65">
                Get release notes, engineering insights, and product announcements.
              </p>
              {subscribed ? (
                <div className="mt-3 flex items-center gap-2 rounded-xl bg-[#1B4C40]/60 px-3 py-2.5 text-xs font-semibold text-[#B3E719]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>Thanks! You&apos;re subscribed for updates.</span>
                </div>
              ) : !mounted ? (
                <div
                  aria-hidden="true"
                  className="mt-3 h-9 rounded-full border border-white/15 bg-white/10"
                />
              ) : (
                <form onSubmit={handleSubscribe} noValidate className="mt-3 space-y-2">
                  <div className="flex gap-2">
                    <span className="relative flex min-w-0 flex-1">
                      <label htmlFor="footer-newsletter" className="sr-only">
                        Email address
                      </label>
                      <input
                        id="footer-newsletter"
                        type="email"
                        required
                        maxLength={160}
                        autoComplete="email"
                        data-lpignore="true"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (subscribeError) setSubscribeError("");
                        }}
                        placeholder="you@company.com"
                        aria-invalid={Boolean(subscribeError)}
                        className="w-full rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-xs text-white placeholder:text-white/45 focus:border-[#B3E719] focus:outline-none"
                      />
                    </span>
                    <button
                      type="submit"
                      disabled={isSubscribing}
                      aria-label="Subscribe to newsletter"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#B3E719] text-[#1B4C40] transition-all duration-300 hover:bg-[#1B4C40] hover:text-[#B3E719] disabled:opacity-60 border border-[#B3E719] cursor-pointer"
                    >
                      {isSubscribing ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <ArrowRight className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  {subscribeError && (
                    <p role="alert" className="text-[11px] font-medium text-[#EAA79C]">
                      {subscribeError}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/12 pt-8 text-xs text-white/60 sm:flex-row">
          <p>
            © 2026 {SITE_CONFIG.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {footerLegalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
