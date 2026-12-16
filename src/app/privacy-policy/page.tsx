import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Database,
  FileText,
  Lock,
  Mail,
  PhoneCall,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { Container } from "@/components/shared/Container";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { WhatsAppIcon } from "@/components/shared/ContactInteractiveHub";
import { products } from "@/data/products";
import { createPageMetadata, SITE_CONFIG } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy | Uddokta Soft",
  description:
    "How Uddokta Soft collects, processes, protects, and retains contact, newsletter, live chat, and multi-tenant software platform data.",
  path: "/privacy-policy",
});

const sectionLinks = [
  { id: "information-collected", label: "1. Information Collected" },
  { id: "how-we-use", label: "2. How We Use Data" },
  { id: "product-platforms", label: "3. SaaS & Client Data" },
  { id: "third-party-tools", label: "4. Integrated Services" },
  { id: "security-retention", label: "5. Security & Retention" },
  { id: "your-rights", label: "6. Your Privacy Rights" },
  { id: "privacy-contact", label: "7. Contact Us" },
];

export default function PrivacyPolicyPage() {
  const telHref = `tel:${SITE_CONFIG.phone.replace(/[^+\d]/g, "")}`;

  return (
    <>
      {/* Hero Header */}
      <section className="relative overflow-hidden border-b border-[#E2E8E5] bg-[#F8FAF9]/65 pt-12 pb-12 sm:pt-16 sm:pb-14 dark:border-white/10 dark:bg-[#041410]/65">
        <Container className="relative max-w-5xl">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#1B4C40]/15 bg-[#EEF8D0] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#1B4C40] dark:border-[#B3E719]/25 dark:bg-[#B3E719]/15 dark:text-[#B3E719]">
                <ShieldCheck className="h-3.5 w-3.5" />
                Legal &amp; Data Governance
              </span>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#091627] dark:text-white sm:text-5xl">
                Privacy Policy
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
            aria-label="Privacy policy sections"
            className="mt-8 flex flex-wrap gap-2 border-t border-[#E2E8E5] pt-5 dark:border-white/10"
          >
            {sectionLinks.map((sec) => (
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

      {/* Policy Body */}
      <section className="bg-white/75 py-14 sm:py-20 dark:bg-[#041410]/70">
        <Container className="max-w-5xl space-y-6">
          <div className="rounded-3xl border border-[#E2E8E5] bg-[#F8FAF9] p-6 sm:p-8 text-sm sm:text-base leading-relaxed text-[#4A5D58] dark:border-white/10 dark:bg-[#09221B] dark:text-[#B5C9C2]">
            {SITE_CONFIG.name} (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) respects the privacy of
            website visitors, software evaluators, corporate buyers, and institutions using our
            platforms. This Privacy Policy explains what information is collected through{" "}
            <span className="font-semibold text-[#091627] dark:text-white">
              uddoktasoft.com
            </span>
            , our demo/contact workflows, and our software ecosystem, as well as how we safeguard
            that information.
          </div>

          <div className="grid grid-cols-1 gap-6">
            <article
              id="information-collected"
              className="scroll-mt-24 rounded-3xl border border-[#E2E8E5] bg-white p-6 sm:p-8 transition-all duration-300 hover:border-[#1B4C40]/30 hover:shadow-md dark:border-white/10 dark:bg-[#09221B] dark:hover:border-[#B3E719]/35"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF8D0] text-[#1B4C40] dark:bg-[#B3E719]/20 dark:text-[#B3E719]">
                  <FileText className="h-5 w-5" />
                </span>
                <h2 className="text-xl font-bold text-[#091627] dark:text-white">
                  1. Information We Collect
                </h2>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm sm:text-base leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2] list-disc pl-5">
                <li>
                  <strong className="text-[#091627] dark:text-white">Contact &amp; Demo Inquiries:</strong>{" "}
                  When you submit a form on{" "}
                  <Link href="/contact" className="font-semibold text-[#1B4C40] underline dark:text-[#B3E719]">
                    /contact
                  </Link>
                  , we collect your full name, work email address, optional organization/company name,
                  selected product or service category, and project scope description.
                </li>
                <li>
                  <strong className="text-[#091627] dark:text-white">Product Update Subscriptions:</strong>{" "}
                  When you subscribe via our footer newsletter box, we collect your email address solely
                  to send product release announcements and engineering insights.
                </li>
                <li>
                  <strong className="text-[#091627] dark:text-white">Direct Messaging &amp; Voice Support:</strong>{" "}
                  If you initiate a live chat through our Tawk.to widget, WhatsApp Business link (
                  <span className="font-mono">{SITE_CONFIG.whatsapp}</span>), or studio hotline (
                  <span className="font-mono">{SITE_CONFIG.phone}</span>), conversation details you share
                  are used to support your request.
                </li>
                <li>
                  <strong className="text-[#091627] dark:text-white">Technical &amp; Preference Storage:</strong>{" "}
                  We store lightweight interface preferences such as your selected Dark/Light theme mode
                  locally in your browser (`localStorage`). We do not deploy invasive third-party
                  cross-site advertising trackers.
                </li>
              </ul>
            </article>

            <article
              id="how-we-use"
              className="scroll-mt-24 rounded-3xl border border-[#E2E8E5] bg-white p-6 sm:p-8 transition-all duration-300 hover:border-[#1B4C40]/30 hover:shadow-md dark:border-white/10 dark:bg-[#09221B] dark:hover:border-[#B3E719]/35"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDF2F0] text-[#9B4B3F] dark:bg-[#EAA79C]/15 dark:text-[#EAA79C]">
                  <UserCheck className="h-5 w-5" />
                </span>
                <h2 className="text-xl font-bold text-[#091627] dark:text-white">
                  2. How We Use Information
                </h2>
              </div>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2]">
                Submitted contact and subscription records are processed strictly for:
              </p>
              <ul className="mt-3 space-y-2 text-sm sm:text-base leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2] list-disc pl-5">
                <li>Scheduling live software demonstrations and technical architecture reviews.</li>
                <li>Preparing licensing proposals, deployment estimates, and non-disclosure agreements (NDAs).</li>
                <li>Providing pre-sales technical support and onboarding guidance.</li>
                <li>Preventing automated spam or abusive submissions through server-side validation and honeypot checks.</li>
              </ul>
              <p className="mt-3 text-sm font-semibold text-[#091627] dark:text-white">
                We never sell, rent, or trade personal or organizational contact data to third-party data brokers.
              </p>
            </article>

            <article
              id="product-platforms"
              className="scroll-mt-24 rounded-3xl border border-[#E2E8E5] bg-white p-6 sm:p-8 transition-all duration-300 hover:border-[#1B4C40]/30 hover:shadow-md dark:border-white/10 dark:bg-[#09221B] dark:hover:border-[#B3E719]/35"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF8D0] text-[#1B4C40] dark:bg-[#B3E719]/20 dark:text-[#B3E719]">
                  <Database className="h-5 w-5" />
                </span>
                <h2 className="text-xl font-bold text-[#091627] dark:text-white">
                  3. Software Suites &amp; Client Operational Data
                </h2>
              </div>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2]">
                Uddokta Soft develops and maintains {products.length} independent software suites (
                {products.map((p) => p.name).join(", ")}). When an organization licenses or deploys
                one of our suites—whether on managed multi-tenant cloud infrastructure or self-hosted/on-premise
                servers—the customer retains full ownership and control over its business, academic,
                financial, and end-user data. Access is governed by tenant isolation, scoped role-based
                permissions (RBAC), and the specific Data Processing Agreement or MSA executed with
                that customer.
              </p>
            </article>

            <article
              id="third-party-tools"
              className="scroll-mt-24 rounded-3xl border border-[#E2E8E5] bg-white p-6 sm:p-8 transition-all duration-300 hover:border-[#1B4C40]/30 hover:shadow-md dark:border-white/10 dark:bg-[#09221B] dark:hover:border-[#B3E719]/35"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#091627] text-[#B3E719] dark:bg-[#B3E719] dark:text-[#041410]">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <h2 className="text-xl font-bold text-[#091627] dark:text-white">
                  4. Integrated Third-Party Services
                </h2>
              </div>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2]">
                To provide responsive support and reliable delivery, this website integrates only
                essential service providers where configured:
              </p>
              <ul className="mt-3 space-y-2 text-sm sm:text-base leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2] list-disc pl-5">
                <li>
                  <strong className="text-[#091627] dark:text-white">Transactional Email / Webhook Dispatch:</strong>{" "}
                  Contact and newsletter payloads may be routed to {SITE_CONFIG.email} via configured
                  SMTP/Resend API endpoints or internal webhook relays.
                </li>
                <li>
                  <strong className="text-[#091627] dark:text-white">Tawk.to Live Chat:</strong>{" "}
                  Used to deliver optional real-time web chat support when a visitor opens the chat launcher.
                </li>
                <li>
                  <strong className="text-[#091627] dark:text-white">Google Maps Embed (`/contact`):</strong>{" "}
                  Loads interactive map tiles for our Dhaka studio location directly inside the contact page.
                </li>
                <li>
                  <strong className="text-[#091627] dark:text-white">WhatsApp Click-to-Chat:</strong>{" "}
                  Clicking our WhatsApp support buttons opens an encrypted session on WhatsApp with{" "}
                  <span className="font-mono">{SITE_CONFIG.whatsapp}</span>.
                </li>
              </ul>
            </article>

            <article
              id="security-retention"
              className="scroll-mt-24 rounded-3xl border border-[#E2E8E5] bg-white p-6 sm:p-8 transition-all duration-300 hover:border-[#1B4C40]/30 hover:shadow-md dark:border-white/10 dark:bg-[#09221B] dark:hover:border-[#B3E719]/35"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF8D0] text-[#1B4C40] dark:bg-[#B3E719]/20 dark:text-[#B3E719]">
                  <Lock className="h-5 w-5" />
                </span>
                <h2 className="text-xl font-bold text-[#091627] dark:text-white">
                  5. Security Safeguards &amp; Data Retention
                </h2>
              </div>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2]">
                We enforce strict HTTP security headers (Content-Security-Policy, HSTS in production,
                frame protection, and MIME-sniffing prevention), HTTPS/TLS transport encryption, input
                sanitization, and role-restricted internal access. Inquiry records are retained only
                for as long as needed to support your project evaluation, active business relationship,
                or statutory accounting requirements.
              </p>
            </article>

            <article
              id="your-rights"
              className="scroll-mt-24 rounded-3xl border border-[#E2E8E5] bg-white p-6 sm:p-8 transition-all duration-300 hover:border-[#1B4C40]/30 hover:shadow-md dark:border-white/10 dark:bg-[#09221B] dark:hover:border-[#B3E719]/35"
            >
              <h2 className="text-xl font-bold text-[#091627] dark:text-white">
                6. Your Privacy Rights &amp; Choices
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2]">
                You may request access to, correction of, export of, or permanent deletion of any
                inquiry or subscription contact record we hold about you, and you may opt out of
                product update communications at any time.
              </p>
            </article>

            <article
              id="privacy-contact"
              className="scroll-mt-24 rounded-3xl border border-[#1B4C40]/20 bg-[#EEF8D0]/45 p-6 sm:p-8 dark:border-[#B3E719]/25 dark:bg-[#09221B]"
            >
              <h2 className="text-xl font-bold text-[#091627] dark:text-white">
                7. Contact for Privacy Inquiries
              </h2>
              <p className="mt-2 text-sm text-[#4A5D58] dark:text-[#B5C9C2]">
                For data access, deletion, or compliance questions, reach our engineering &amp; sales desk:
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
              href="/terms"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#1B4C40] hover:underline dark:text-[#B3E719]"
            >
              <span>Read Terms &amp; Conditions</span>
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
