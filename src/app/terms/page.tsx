import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Code2,
  FileCheck2,
  Mail,
  PhoneCall,
  Scale,
  ShieldAlert,
} from "lucide-react";
import { Container } from "@/components/shared/Container";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { WhatsAppIcon } from "@/components/shared/ContactInteractiveHub";
import { products } from "@/data/products";
import { createPageMetadata, SITE_CONFIG } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Terms & Conditions | Uddokta Soft",
  description:
    "Terms and Conditions governing use of the Uddokta Soft website, SaaS product evaluations, commercial licensing, and custom engineering engagements.",
  path: "/terms",
});

const termSections = [
  { id: "acceptance", label: "1. Acceptance & Scope" },
  { id: "intellectual-property", label: "2. Intellectual Property" },
  { id: "software-licensing", label: "3. SaaS & Commercial Terms" },
  { id: "custom-engineering", label: "4. Custom Engineering" },
  { id: "acceptable-use", label: "5. Acceptable Use" },
  { id: "liability", label: "6. Warranties & Liability" },
  { id: "terms-contact", label: "7. Contact" },
];

export default function TermsPage() {
  const telHref = `tel:${SITE_CONFIG.phone.replace(/[^+\d]/g, "")}`;

  return (
    <>
      {/* Hero Header */}
      <section className="relative overflow-hidden border-b border-[#E2E8E5] bg-[#F8FAF9]/65 pt-12 pb-12 sm:pt-16 sm:pb-14 dark:border-white/10 dark:bg-[#041410]/65">
        <Container className="relative max-w-5xl">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#1B4C40]/15 bg-[#EEF8D0] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#1B4C40] dark:border-[#B3E719]/25 dark:bg-[#B3E719]/15 dark:text-[#B3E719]">
                <Scale className="h-3.5 w-3.5" />
                Commercial &amp; Platform Terms
              </span>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#091627] dark:text-white sm:text-5xl">
                Terms &amp; Conditions
              </h1>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2]">
                Last Updated: December 2026 · {SITE_CONFIG.name} ({SITE_CONFIG.location})
              </p>
            </div>

            <div className="rounded-2xl border border-[#E2E8E5] bg-white p-4 shadow-xs dark:border-white/12 dark:bg-[#09221B]">
              <BrandLogo variant="auto" showTagline={false} />
            </div>
          </div>

          {/* Interactive Section Navigation */}
          <nav
            aria-label="Terms and conditions sections"
            className="mt-8 flex flex-wrap gap-2 border-t border-[#E2E8E5] pt-5 dark:border-white/10"
          >
            {termSections.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="rounded-full border border-[#E2E8E5] bg-white px-3.5 py-1.5 text-xs font-bold text-[#4A5D58] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1B4C40] hover:bg-[#EEF8D0] hover:text-[#1B4C40] dark:border-white/12 dark:bg-[#09221B] dark:text-[#B5C9C2] dark:hover:border-[#B3E719]/50 dark:hover:bg-[#0D2B22] dark:hover:text-[#B3E719]"
              >
                {sec.label}
              </a>
            ))}
          </nav>
        </Container>
      </section>

      {/* Terms Body */}
      <section className="bg-white/75 py-14 sm:py-20 dark:bg-[#041410]/70">
        <Container className="max-w-5xl space-y-6">
          <div className="rounded-3xl border border-[#E2E8E5] bg-[#F8FAF9] p-6 sm:p-8 text-sm sm:text-base leading-relaxed text-[#4A5D58] dark:border-white/10 dark:bg-[#09221B] dark:text-[#B5C9C2]">
            By accessing or using{" "}
            <span className="font-semibold text-[#091627] dark:text-white">
              uddoktasoft.com
            </span>
            , requesting product demonstrations, or submitting inquiries, you agree to be bound by
            these Terms &amp; Conditions. Paid SaaS subscriptions, dedicated deployments, and custom
            software projects are additionally governed by their respective written Master Service
            Agreements (MSA), Statements of Work (SOW), or Licensing Orders.
          </div>

          <div className="grid grid-cols-1 gap-6">
            <article
              id="acceptance"
              className="scroll-mt-24 rounded-3xl border border-[#E2E8E5] bg-white p-6 sm:p-8 transition-all duration-300 hover:border-[#1B4C40]/30 hover:shadow-md dark:border-white/10 dark:bg-[#09221B] dark:hover:border-[#B3E719]/35"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF8D0] text-[#1B4C40] dark:bg-[#B3E719]/20 dark:text-[#B3E719]">
                  <FileCheck2 className="h-5 w-5" />
                </span>
                <h2 className="text-xl font-bold text-[#091627] dark:text-white">
                  1. Acceptance &amp; Applicability
                </h2>
              </div>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2]">
                These Terms apply to all visitors, prospective enterprise buyers, evaluators, and
                partners interacting with Uddokta Soft web properties and consultation channels. Where
                a separate signed contract conflicts with these general website terms, the signed
                commercial agreement takes precedence.
              </p>
            </article>

            <article
              id="intellectual-property"
              className="scroll-mt-24 rounded-3xl border border-[#E2E8E5] bg-white p-6 sm:p-8 transition-all duration-300 hover:border-[#1B4C40]/30 hover:shadow-md dark:border-white/10 dark:bg-[#09221B] dark:hover:border-[#B3E719]/35"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDF2F0] text-[#9B4B3F] dark:bg-[#EAA79C]/15 dark:text-[#EAA79C]">
                  <Building2 className="h-5 w-5" />
                </span>
                <h2 className="text-xl font-bold text-[#091627] dark:text-white">
                  2. Intellectual Property Rights
                </h2>
              </div>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2]">
                All software platforms, UI systems, documentation, screenshots, logos, the origami
                crane emblem, and trademarks published on this website remain the exclusive
                intellectual property of {SITE_CONFIG.name} (© 2001–2026), including our proprietary
                product suites ({products.map((p) => p.name).join(", ")}). You may not copy,
                reverse-engineer, redistribute, or republish any proprietary assets without prior
                written consent.
              </p>
            </article>

            <article
              id="software-licensing"
              className="scroll-mt-24 rounded-3xl border border-[#E2E8E5] bg-white p-6 sm:p-8 transition-all duration-300 hover:border-[#1B4C40]/30 hover:shadow-md dark:border-white/10 dark:bg-[#09221B] dark:hover:border-[#B3E719]/35"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF8D0] text-[#1B4C40] dark:bg-[#B3E719]/20 dark:text-[#B3E719]">
                  <Scale className="h-5 w-5" />
                </span>
                <h2 className="text-xl font-bold text-[#091627] dark:text-white">
                  3. Software Products, Demos &amp; Commercial Proposals
                </h2>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm sm:text-base leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2] list-disc pl-5">
                <li>
                  <strong className="text-[#091627] dark:text-white">Product Representations:</strong>{" "}
                  Screenshots, module overviews, and feature descriptions represent active software
                  capabilities and may evolve as new releases ship.
                </li>
                <li>
                  <strong className="text-[#091627] dark:text-white">Quotes &amp; Pricing:</strong>{" "}
                  Final subscription fees, dedicated hosting setups, implementation fees, SMS/email
                  gateway credits, and multi-branch licensing commitments are binding only when issued
                  in an official written quotation by {SITE_CONFIG.name}.
                </li>
                <li>
                  <strong className="text-[#091627] dark:text-white">Demonstrations:</strong>{" "}
                  Sandbox or guided demonstrations are provided solely for internal organizational
                  evaluation.
                </li>
              </ul>
            </article>

            <article
              id="custom-engineering"
              className="scroll-mt-24 rounded-3xl border border-[#E2E8E5] bg-white p-6 sm:p-8 transition-all duration-300 hover:border-[#1B4C40]/30 hover:shadow-md dark:border-white/10 dark:bg-[#09221B] dark:hover:border-[#B3E719]/35"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#091627] text-[#B3E719] dark:bg-[#B3E719] dark:text-[#041410]">
                  <Code2 className="h-5 w-5" />
                </span>
                <h2 className="text-xl font-bold text-[#091627] dark:text-white">
                  4. Custom Software &amp; Engineering Engagements
                </h2>
              </div>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2]">
                Custom web, mobile, API, and enterprise software engagements follow milestone-based
                delivery scopes agreed in writing. Intellectual property transfer or source licensing
                for bespoke client deliverables is explicitly specified in each project&apos;s Statement
                of Work upon milestone completion and settlement of agreed fees.
              </p>
            </article>

            <article
              id="acceptable-use"
              className="scroll-mt-24 rounded-3xl border border-[#E2E8E5] bg-white p-6 sm:p-8 transition-all duration-300 hover:border-[#1B4C40]/30 hover:shadow-md dark:border-white/10 dark:bg-[#09221B] dark:hover:border-[#B3E719]/35"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDF2F0] text-[#9B4B3F] dark:bg-[#EAA79C]/15 dark:text-[#EAA79C]">
                  <ShieldAlert className="h-5 w-5" />
                </span>
                <h2 className="text-xl font-bold text-[#091627] dark:text-white">
                  5. Acceptable Use &amp; Third-Party Links
                </h2>
              </div>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2]">
                You agree not to submit automated spam, probe API routes (`/api/contact`,
                `/api/newsletter`) with malicious payloads, scrape content without authorization, or
                misrepresent affiliation with {SITE_CONFIG.name}. Third-party integrations accessible
                via this website (including Tawk.to chat, WhatsApp support links, and Google Maps
                embeds) remain subject to their respective providers&apos; terms.
              </p>
            </article>

            <article
              id="liability"
              className="scroll-mt-24 rounded-3xl border border-[#E2E8E5] bg-white p-6 sm:p-8 transition-all duration-300 hover:border-[#1B4C40]/30 hover:shadow-md dark:border-white/10 dark:bg-[#09221B] dark:hover:border-[#B3E719]/35"
            >
              <h2 className="text-xl font-bold text-[#091627] dark:text-white">
                6. Disclaimers, Limitation of Liability &amp; Updates
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2]">
                Information on this website is provided &ldquo;as is&rdquo; for general informational and
                commercial evaluation purposes. To the maximum extent permitted by law,{" "}
                {SITE_CONFIG.name} shall not be liable for indirect or consequential damages arising
                from website use or temporary service unavailability. We may update these Terms
                periodically, with the revision date reflected at the top of this page.
              </p>
            </article>

            <article
              id="terms-contact"
              className="scroll-mt-24 rounded-3xl border border-[#1B4C40]/20 bg-[#EEF8D0]/45 p-6 sm:p-8 dark:border-[#B3E719]/25 dark:bg-[#09221B]"
            >
              <h2 className="text-xl font-bold text-[#091627] dark:text-white">
                7. Legal &amp; Licensing Contact
              </h2>
              <p className="mt-2 text-sm text-[#4A5D58] dark:text-[#B5C9C2]">
                Questions regarding commercial licensing, SLAs, or these Terms &amp; Conditions may be
                directed to our solutions team:
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#1B4C40] px-4 py-2 text-xs font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#B3E719] hover:text-[#1B4C40] dark:bg-[#B3E719] dark:text-[#041410]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-xs font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1ebe5d]"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                  <span>WhatsApp: {SITE_CONFIG.whatsapp}</span>
                </a>
                <a
                  href={telHref}
                  className="inline-flex items-center gap-2 rounded-full border border-[#E2E8E5] bg-white px-4 py-2 text-xs font-bold text-[#091627] transition-all duration-200 hover:-translate-y-0.5 dark:border-white/15 dark:bg-[#041410] dark:text-white"
                >
                  <PhoneCall className="h-3.5 w-3.5 text-[#1B4C40] dark:text-[#B3E719]" />
                  <span>{SITE_CONFIG.phone}</span>
                </a>
              </div>
            </article>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8E5] pt-6 dark:border-white/10">
            <Link
              href="/privacy-policy"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#1B4C40] hover:underline dark:text-[#B3E719]"
            >
              <span>Read Privacy Policy</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#1B4C40] bg-[#1B4C40] px-5 py-2.5 text-xs font-bold text-white transition-all hover:bg-[#B3E719] hover:text-[#1B4C40] dark:border-[#B3E719] dark:bg-[#B3E719] dark:text-[#041410]"
            >
              <span>Contact Our Team</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
