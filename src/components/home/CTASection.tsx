import Link from "next/link";
import { Container } from "@/components/shared/Container";
import { InteractiveGridBackground } from "@/components/shared/InteractiveGridBackground";
import { ThemePillButton } from "@/components/shared/ThemePillButton";

export function CTASection() {
  return (
    <section className="bg-white/75 py-16 sm:py-20 lg:py-24 dark:bg-[#041410]/70">
      <Container>
        <div className="relative overflow-hidden rounded-[32px] bg-[#1B4C40] px-6 py-14 text-center text-white sm:px-12 sm:py-18 lg:px-20 shadow-[0_30px_70px_-24px_rgba(27,76,64,0.45)]">
          <InteractiveGridBackground variant="dark" cellSize={56} />
          <div className="pointer-events-none absolute -top-24 right-10 h-72 w-72 rounded-full bg-[#B3E719]/25 blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-[#EAA79C]/20 blur-[90px]" />

          <div className="relative mx-auto max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#B3E719]">
              Start With Uddokta Soft
            </span>

            <h2 className="mt-6 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.12]">
              Have an Idea? Let&apos;s Build Something Extraordinary.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              Whether you need a powerful business application or a custom software
              solution, our team is ready to help.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <ThemePillButton href="/contact" size="lg" surface="dark">
                Start a Project
              </ThemePillButton>

              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3 text-sm font-bold text-white backdrop-blur-sm transition-all duration-300 hover:border-[#B3E719] hover:bg-white/15"
              >
                <span>Explore Our Products</span>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
