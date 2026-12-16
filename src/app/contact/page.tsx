import { Suspense } from "react";
import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { ContactFormClient } from "@/components/shared/ContactFormClient";
import { createPageMetadata, SITE_CONFIG } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Contact & Request a Demo | Uddokta Soft",
  description:
    "Schedule a product demo, request enterprise licensing, or discuss a custom software project with Uddokta Soft.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#F8FAF9]/60 pt-12 pb-16 sm:pt-16 sm:pb-20 border-b border-[#E2E8E5] dark:border-white/10 dark:bg-[#041410]/60">
        <Container className="relative">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#1B4C40]/15 bg-[#EEF8D0] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#1B4C40] dark:border-[#B3E719]/25 dark:bg-[#B3E719]/15 dark:text-[#B3E719]">
              Contact Uddokta Soft
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#091627] dark:text-white sm:text-5xl">
              Let&apos;s Discuss Your Software or Product Demo
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2] sm:text-lg">
              Whether you want a live walkthrough of one of our SaaS suites or need a
              tailored software platform engineered from scratch, reach out directly.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-[#F8FAF9]/60 py-14 sm:py-20 dark:bg-[#041410]/60">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Contact Info Cards */}
            <div className="space-y-4 lg:col-span-4">
              <div className="rounded-2xl border border-[#E2E8E5] bg-white p-6 dark:border-white/10 dark:bg-[#09221B]">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF8D0] text-[#1B4C40] dark:bg-[#B3E719]/20 dark:text-[#B3E719]">
                  <Mail className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-base font-bold text-[#091627] dark:text-white">Email Us</h2>
                <p className="mt-1 text-sm text-[#4A5D58] dark:text-[#B5C9C2]">{SITE_CONFIG.email}</p>
                <p className="text-sm text-[#4A5D58] dark:text-[#B5C9C2]">{SITE_CONFIG.salesEmail}</p>
              </div>

              {SITE_CONFIG.phone ? (
                <div className="rounded-2xl border border-[#E2E8E5] bg-white p-6 dark:border-white/10 dark:bg-[#09221B]">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDF2F0] text-[#9B4B3F] dark:bg-[#EAA79C]/15 dark:text-[#EAA79C]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <h2 className="mt-4 text-base font-bold text-[#091627] dark:text-white">Phone</h2>
                  <p className="mt-1 text-sm text-[#4A5D58] dark:text-[#B5C9C2]">{SITE_CONFIG.phone}</p>
                </div>
              ) : (
                <div className="rounded-2xl border border-[#E2E8E5] bg-white p-6 dark:border-white/10 dark:bg-[#09221B]">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDF2F0] text-[#9B4B3F] dark:bg-[#EAA79C]/15 dark:text-[#EAA79C]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <h2 className="mt-4 text-base font-bold text-[#091627] dark:text-white">
                    Consultation &amp; Response
                  </h2>
                  <p className="mt-1 text-sm text-[#4A5D58] dark:text-[#B5C9C2]">
                    Direct architecture reviews &amp; product demos scheduled within 1 business day.
                  </p>
                </div>
              )}

              <div className="rounded-2xl border border-[#E2E8E5] bg-white p-6 dark:border-white/10 dark:bg-[#09221B]">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#091627] text-[#B3E719] dark:bg-[#B3E719] dark:text-[#041410]">
                  <MapPin className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-base font-bold text-[#091627] dark:text-white">Studio Hub</h2>
                <p className="mt-1 text-sm text-[#4A5D58] dark:text-[#B5C9C2]">{SITE_CONFIG.location}</p>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-[#1B4C40]/20 bg-[#EEF8D0]/60 p-4 text-xs font-medium text-[#1B4C40] dark:border-[#B3E719]/25 dark:bg-[#B3E719]/10 dark:text-[#B3E719]">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  NDAs and technical architecture consultations are available prior to
                  discovery workshops.
                </span>
              </div>
            </div>

            {/* Interactive Form */}
            <div className="lg:col-span-8">
              <Suspense
                fallback={
                  <div className="rounded-3xl border border-[#E4E7E5] bg-white p-8 text-sm text-[#687B76]">
                    Loading contact form...
                  </div>
                }
              >
                <ContactFormClient />
              </Suspense>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
