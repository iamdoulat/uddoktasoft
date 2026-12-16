import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/shared/Container";

export default function NotFound() {
  return (
    <section className="bg-[#F8FAF9]/65 py-24 sm:py-32 dark:bg-[#041410]/65">
      <Container className="text-center max-w-xl">
        <span className="inline-flex rounded-full bg-[#EEF8D0] px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#1B4C40] dark:bg-[#B3E719]/20 dark:text-[#B3E719]">
          404 — Page Not Found
        </span>
        <h1 className="mt-5 text-4xl font-extrabold text-[#091627] dark:text-white sm:text-5xl">
          We Couldn&apos;t Find That Page
        </h1>
        <p className="mt-4 text-base text-[#4A5D58] dark:text-[#B5C9C2]">
          The page or software product route you requested does not exist or may have
          been moved.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#091627] px-6 py-3 text-sm font-bold text-white hover:bg-[#1B4C40] dark:bg-[#B3E719] dark:text-[#041410]"
          >
            <ArrowLeft className="h-4 w-4 text-[#B3E719] dark:text-[#041410]" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full border border-[#E2E8E5] bg-white px-6 py-3 text-sm font-bold text-[#091627] hover:border-[#1B4C40] dark:border-white/15 dark:bg-[#09221B] dark:text-white"
          >
            <span>Explore Products</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
