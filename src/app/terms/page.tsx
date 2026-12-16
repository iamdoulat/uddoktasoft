import type { Metadata } from "next";
import { Container } from "@/components/shared/Container";
import { createPageMetadata, SITE_CONFIG } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Terms & Conditions | Uddokta Soft",
  description: "Terms and Conditions governing use of Uddokta Soft websites and software suites.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <section className="bg-white/80 py-14 sm:py-20 dark:bg-[#041410]/70">
      <Container className="max-w-3xl space-y-6">
        <span className="inline-flex rounded-full bg-[#EEF8D0] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#1B4C40] dark:bg-[#B3E719]/15 dark:text-[#B3E719]">
          Legal Documentation
        </span>
        <h1 className="text-3xl font-extrabold text-[#091627] dark:text-white sm:text-4xl">
          Terms &amp; Conditions
        </h1>
        <p className="text-sm text-[#647671] dark:text-[#88A49B]">
          Effective Date: December 2026 · {SITE_CONFIG.name}
        </p>

        <div className="space-y-5 text-base leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2]">
          <p>
            By accessing the {SITE_CONFIG.name} website, you agree to these general
            Terms &amp; Conditions. Specific SaaS subscriptions and custom software
            engagements are governed by their respective Master Service Agreements (MSA)
            or licensing schedules.
          </p>
          <h2 className="text-xl font-bold text-[#091627] dark:text-white">1. Intellectual Property</h2>
          <p>
            All Uddokta Soft trademarks, origami crane brand marks, product names,
            documentation, and interface designs remain the intellectual property of{" "}
            {SITE_CONFIG.name}.
          </p>
          <h2 className="text-xl font-bold text-[#091627] dark:text-white">2. Commercial Proposals &amp; Licensing</h2>
          <p>
            Feature specifications, deployment scopes, pricing quotes, and service-level
            commitments are finalized and governed by written commercial proposals or
            subscription agreements issued by {SITE_CONFIG.name}.
          </p>
          <h2 className="text-xl font-bold text-[#091627] dark:text-white">3. Contact</h2>
          <p>
            Questions regarding licensing or terms may be directed to{" "}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="font-semibold text-[#1B4C40] underline dark:text-[#B3E719]"
            >
              {SITE_CONFIG.email}
            </a>
            .
          </p>
        </div>
      </Container>
    </section>
  );
}
