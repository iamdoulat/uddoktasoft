import type { Metadata } from "next";
import { Container } from "@/components/shared/Container";
import { createPageMetadata, SITE_CONFIG } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy | Uddokta Soft",
  description: "Privacy Policy for Uddokta Soft software platforms and corporate website.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-white/80 py-14 sm:py-20 dark:bg-[#041410]/70">
      <Container className="max-w-3xl space-y-6">
        <span className="inline-flex rounded-full bg-[#EEF8D0] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#1B4C40] dark:bg-[#B3E719]/15 dark:text-[#B3E719]">
          Legal Documentation
        </span>
        <h1 className="text-3xl font-extrabold text-[#091627] dark:text-white sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="text-sm text-[#647671] dark:text-[#88A49B]">
          Effective Date: December 2026 · {SITE_CONFIG.name}
        </p>

        <div className="space-y-5 text-base leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2]">
          <p>
            {SITE_CONFIG.name} respects the privacy of visitors, product evaluators,
            and organizations using our software platforms. This Privacy Policy outlines
            how contact details and operational data are handled.
          </p>
          <h2 className="text-xl font-bold text-[#091627] dark:text-white">1. Information Collected</h2>
          <p>
            When you submit a product demo request, newsletter sign-up, or custom
            software inquiry, we collect only the contact details you voluntarily provide
            (such as your name, work email, organization name, and project description).
          </p>
          <h2 className="text-xl font-bold text-[#091627] dark:text-white">2. How Information Is Used</h2>
          <p>
            Submitted information is used solely to respond to your inquiry, schedule
            demonstrations, provide technical proposals, or deliver requested product
            updates. We never sell or rent contact records to third parties.
          </p>
          <h2 className="text-xl font-bold text-[#091627] dark:text-white">3. Data Security &amp; Retention</h2>
          <p>
            Our SaaS products apply encrypted TLS transport, role-based access control,
            and encrypted backup safeguards. For data deletion or privacy questions,
            contact{" "}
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
