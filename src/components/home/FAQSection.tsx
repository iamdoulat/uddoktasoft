import Link from "next/link";
import { ArrowRight, MessageSquare } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Accordion } from "@/components/ui/accordion";
import { homepageFaqs } from "@/data/company";

export function FAQSection() {
  return (
    <section className="bg-[#F8FAF9]/55 py-20 lg:py-28 border-t border-[#E2E8E5] dark:border-white/10 dark:bg-[#041410]/60">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Intro & Contact Card */}
          <div className="lg:col-span-5">
            <SectionHeading
              align="left"
              eyebrow="Frequently Asked Questions"
              title="Clear Answers Before You Get Started"
              description="Everything you need to know about adopting Uddokta Soft products, requesting live demos, custom engineering, and ongoing support."
            />

            <div className="group mt-8 rounded-3xl border border-[#E2E8E5] bg-white p-6 shadow-sm transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:scale-[1.02] hover:border-[#1B4C40]/40 hover:shadow-[0_22px_48px_-16px_rgba(27,76,64,0.22)] dark:border-white/10 dark:bg-[#09221B] dark:hover:border-[#B3E719]/50 dark:hover:bg-[#0D2B22] dark:hover:shadow-[0_22px_48px_-16px_rgba(179,231,25,0.22)]">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EEF8D0] text-[#1B4C40] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 dark:bg-[#B3E719]/20 dark:text-[#B3E719]">
                <MessageSquare className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#091627] dark:text-[#F4F8F6]">
                Need Specific Licensing or Architecture Advice?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2]">
                Share your requirements and our solution architects will recommend the right
                product suite or custom build plan.
              </p>
              <Link
                href="/contact"
                className="group/btn mt-5 inline-flex items-center gap-2 rounded-full border border-[#1B4C40] bg-[#1B4C40] px-5 py-2.5 text-xs font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.03] hover:bg-[#B3E719] hover:text-[#1B4C40] dark:border-[#B3E719] dark:bg-[#B3E719] dark:text-[#1B4C40] dark:hover:bg-[#1B4C40] dark:hover:text-[#B3E719]"
              >
                <span>Talk With Our Team</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* Right Accordion */}
          <div className="lg:col-span-7">
            <Accordion items={homepageFaqs} />
          </div>
        </div>
      </Container>
    </section>
  );
}
