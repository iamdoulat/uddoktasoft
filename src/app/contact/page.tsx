import { Suspense } from "react";
import type { Metadata } from "next";
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  PhoneCall,
  ShieldCheck,
} from "lucide-react";
import { Container } from "@/components/shared/Container";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { ContactFormClient } from "@/components/shared/ContactFormClient";
import {
  ContactInteractiveMap,
  CopyContactEmailButton,
  WhatsAppIcon,
} from "@/components/shared/ContactInteractiveHub";
import { createPageMetadata, SITE_CONFIG } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Contact & Request a Demo | Uddokta Soft",
  description:
    "Schedule a product demo, connect via WhatsApp (+8801851046320) or call (+880-9696-046320), or discuss a custom software project with Uddokta Soft.",
  path: "/contact",
});

export default function ContactPage() {
  const telHref = `tel:${SITE_CONFIG.phone.replace(/[^+\d]/g, "")}`;

  return (
    <>
      {/* Hero Section with Logo & Instant Connect Channels */}
      <section className="relative overflow-hidden bg-[#F8FAF9]/65 pt-12 pb-14 sm:pt-16 sm:pb-18 border-b border-[#E2E8E5] dark:border-white/10 dark:bg-[#041410]/65">
        <div className="pointer-events-none absolute -top-24 right-[-6%] h-80 w-80 rounded-full bg-[#B3E719]/20 dark:bg-[#B3E719]/12 blur-[95px]" />
        <div className="pointer-events-none absolute -bottom-24 left-[-6%] h-72 w-72 rounded-full bg-[#EAA79C]/20 dark:bg-[#1B4C40]/35 blur-[95px]" />

        <Container className="relative">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#1B4C40]/15 bg-[#EEF8D0] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#1B4C40] dark:border-[#B3E719]/25 dark:bg-[#B3E719]/15 dark:text-[#B3E719]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#25D366] animate-pulse" />
                <span>Contact Uddokta Soft</span>
              </div>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#091627] dark:text-white sm:text-5xl">
                Let&apos;s Discuss Your Software or Product Demo
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2] sm:text-lg">
                Connect instantly via WhatsApp, direct hotline, email, or submit an
                architecture brief below to schedule a tailored walkthrough.
              </p>

              {/* Quick Instant-Action Pill Row */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-[0_12px_28px_-10px_rgba(37,211,102,0.45)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:scale-[1.03] hover:bg-[#1ebe5d]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp Support ({SITE_CONFIG.whatsapp})</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={telHref}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-[#1B4C40] bg-[#1B4C40] px-5 py-3 text-xs sm:text-sm font-bold text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:scale-[1.03] hover:bg-[#B3E719] hover:text-[#1B4C40] dark:border-[#B3E719] dark:bg-[#B3E719] dark:text-[#041410] dark:hover:bg-[#1B4C40] dark:hover:text-[#B3E719]"
                >
                  <PhoneCall className="h-4 w-4" />
                  <span>Call: {SITE_CONFIG.phone}</span>
                </a>

                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#E2E8E5] bg-white px-5 py-3 text-xs sm:text-sm font-bold text-[#091627] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:border-[#1B4C40] hover:bg-[#EEF8D0] dark:border-white/15 dark:bg-[#09221B] dark:text-white dark:hover:border-[#B3E719] dark:hover:bg-[#0D2B22] dark:hover:text-[#B3E719]"
                >
                  <Mail className="h-4 w-4 text-[#1B4C40] dark:text-[#B3E719]" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </div>
            </div>

            {/* Brand Logo Card */}
            <div className="rounded-3xl border border-[#E2E8E5] bg-white p-5 shadow-[0_18px_46px_-20px_rgba(9,22,39,0.14)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:scale-[1.02] hover:border-[#1B4C40]/35 dark:border-white/12 dark:bg-[#09221B] dark:hover:border-[#B3E719]/45 lg:min-w-[290px]">
              <BrandLogo variant="auto" />
              <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#E2E8E5] pt-3.5 text-xs dark:border-white/10">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#4A5D58] dark:text-[#B5C9C2]">
                  <Clock className="h-3.5 w-3.5 text-[#1B4C40] dark:text-[#B3E719]" />
                  <span>Response SLA</span>
                </span>
                <span className="rounded-full bg-[#EEF8D0] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#1B4C40] dark:bg-[#B3E719]/20 dark:text-[#B3E719]">
                  &lt; 1 Business Day
                </span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Main Contact Grid */}
      <section className="bg-[#F8FAF9]/60 py-14 sm:py-20 dark:bg-[#041410]/60">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Interactive Channel Cards */}
            <div className="space-y-4 lg:col-span-5">
              {/* WhatsApp Support Card */}
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-3xl border border-[#25D366]/30 bg-white p-6 shadow-xs transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:scale-[1.02] hover:border-[#25D366] hover:shadow-[0_20px_44px_-16px_rgba(37,211,102,0.28)] dark:border-[#25D366]/25 dark:bg-[#09221B] dark:hover:border-[#25D366] dark:hover:bg-[#0D2B22]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#25D366]/15 text-[#189e4b] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 dark:bg-[#25D366]/20 dark:text-[#4be384]">
                    <WhatsAppIcon className="h-5 w-5" />
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#25D366]/12 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#14883e] dark:text-[#4be384]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#25D366]" />
                    Live Chat
                  </span>
                </div>
                <h2 className="mt-4 text-base font-bold text-[#091627] dark:text-white">
                  WhatsApp Support
                </h2>
                <p className="mt-1 font-mono text-sm font-bold text-[#1B4C40] dark:text-[#B3E719]">
                  {SITE_CONFIG.whatsapp}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2]">
                  Instant messaging for product onboarding, live demo scheduling, and
                  support tickets.
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#189e4b] dark:text-[#4be384]">
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>

              {/* Direct Phone Hotline Card */}
              <a
                href={telHref}
                className="group block rounded-3xl border border-[#E2E8E5] bg-white p-6 shadow-xs transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:scale-[1.02] hover:border-[#EAA79C] hover:shadow-[0_20px_44px_-16px_rgba(234,167,156,0.28)] dark:border-white/10 dark:bg-[#09221B] dark:hover:border-[#EAA79C]/60 dark:hover:bg-[#0D2B22]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FDF2F0] text-[#9B4B3F] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 dark:bg-[#EAA79C]/15 dark:text-[#EAA79C]">
                    <PhoneCall className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-[#FDF2F0] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#9B4B3F] dark:bg-[#EAA79C]/15 dark:text-[#EAA79C]">
                    Direct Hotline
                  </span>
                </div>
                <h2 className="mt-4 text-base font-bold text-[#091627] dark:text-white">
                  Call Our Solutions Desk
                </h2>
                <p className="mt-1 font-mono text-sm font-bold text-[#091627] dark:text-white">
                  {SITE_CONFIG.phone}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2]">
                  Speak directly with our licensing and technical engineering team
                  (Sat–Thu, 10:00 AM – 7:00 PM BST).
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#9B4B3F] dark:text-[#EAA79C]">
                  <span>Call {SITE_CONFIG.phone}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>

              {/* Email Card with Interactive Copy */}
              <div className="group rounded-3xl border border-[#E2E8E5] bg-white p-6 shadow-xs transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:scale-[1.02] hover:border-[#1B4C40]/40 hover:shadow-[0_20px_44px_-16px_rgba(27,76,64,0.22)] dark:border-white/10 dark:bg-[#09221B] dark:hover:border-[#B3E719]/50 dark:hover:bg-[#0D2B22]">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EEF8D0] text-[#1B4C40] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 dark:bg-[#B3E719]/20 dark:text-[#B3E719]">
                  <Mail className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-base font-bold text-[#091627] dark:text-white">
                  Sales &amp; Engineering Email
                </h2>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="mt-1 block font-mono text-sm font-bold text-[#1B4C40] hover:underline dark:text-[#B3E719]"
                >
                  {SITE_CONFIG.email}
                </a>
                <CopyContactEmailButton email={SITE_CONFIG.email} />
              </div>

              {/* Studio Hub & NDA Cards */}
              <div className="group rounded-3xl border border-[#E2E8E5] bg-white p-6 shadow-xs transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:scale-[1.02] hover:border-[#1B4C40]/40 hover:shadow-[0_20px_44px_-16px_rgba(27,76,64,0.2)] dark:border-white/10 dark:bg-[#09221B] dark:hover:border-[#B3E719]/45 dark:hover:bg-[#0D2B22]">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#091627] text-[#B3E719] transition-transform duration-300 group-hover:scale-110 dark:bg-[#B3E719] dark:text-[#041410]">
                  <MapPin className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-base font-bold text-[#091627] dark:text-white">
                  Studio Hub
                </h2>
                <p className="mt-1 text-sm text-[#4A5D58] dark:text-[#B5C9C2]">
                  {SITE_CONFIG.location}
                </p>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-[#1B4C40]/20 bg-[#EEF8D0]/60 p-4 text-xs font-medium text-[#1B4C40] transition-all duration-300 hover:-translate-y-0.5 dark:border-[#B3E719]/25 dark:bg-[#B3E719]/10 dark:text-[#B3E719]">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  NDAs and technical architecture consultations are available prior to
                  discovery workshops.
                </span>
              </div>
            </div>

            {/* Right Interactive Contact Form */}
            <div className="flex flex-col lg:col-span-7">
              <Suspense
                fallback={
                  <div className="h-full rounded-3xl border border-[#E2E8E5] bg-white p-8 text-sm text-[#4A5D58] dark:border-white/10 dark:bg-[#09221B] dark:text-[#B5C9C2]">
                    Loading contact form...
                  </div>
                }
              >
                <ContactFormClient />
              </Suspense>
            </div>
          </div>

          {/* Interactive Map Section */}
          <div className="mt-12 sm:mt-16">
            <ContactInteractiveMap />
          </div>
        </Container>
      </section>
    </>
  );
}
