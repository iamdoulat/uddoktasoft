import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, ChevronRight, Sparkles } from "lucide-react";
import type { SoftwareProduct } from "@/types/product";
import { Container } from "@/components/shared/Container";
import { ThemePillButton } from "@/components/shared/ThemePillButton";

export function ProductHero({ product }: { product: SoftwareProduct }) {
  return (
    <section className="relative overflow-hidden bg-[#F8FAF9]/55 pt-8 pb-16 sm:pt-12 sm:pb-24 border-b border-[#E2E8E5] dark:border-white/10 dark:bg-[#041410]/60">
      <div
        className="pointer-events-none absolute -top-24 right-[-5%] h-96 w-96 rounded-full blur-[110px]"
        style={{ backgroundColor: `${product.accentColor}30` }}
      />

      <Container className="relative">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[#647671] dark:text-[#88A49B]">
          <Link href="/" className="hover:text-[#091627] dark:hover:text-white">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/products" className="hover:text-[#091627] dark:hover:text-white">
            Products
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-[#091627] dark:text-white">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#1B4C40]/15 bg-[#EEF8D0] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#1B4C40] dark:border-[#B3E719]/25 dark:bg-[#B3E719]/15 dark:text-[#B3E719]">
                <Sparkles className="h-3 w-3" />
                {product.category}
              </span>
              <span className="rounded-full bg-[#091627] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white dark:bg-[#1B4C40] dark:text-[#B3E719]">
                {product.status}
              </span>
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#091627] dark:text-white sm:text-5xl lg:leading-[1.08]">
              {product.name}
            </h1>
            <p className="mt-3 text-lg font-bold text-[#1B4C40] dark:text-[#B3E719] sm:text-xl">
              {product.tagline}
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2] sm:text-lg">
              {product.fullDescription}
            </p>

            {/* Primary / Secondary / Website CTAs */}
            <div className="mt-8 flex flex-wrap items-center justify-center sm:justify-start gap-3.5">
              <ThemePillButton
                href={`/contact?product=${product.slug}&intent=get-started`}
                size="lg"
              >
                Start Free Trial / Get Started
              </ThemePillButton>

              {product.demoUrl && (
                <Link
                  href={product.demoUrl}
                  className="inline-flex items-center gap-2 rounded-full border border-[#1B4C40]/20 bg-white px-6 py-3.5 text-sm font-bold text-[#1B4C40] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:scale-[1.03] hover:border-[#1B4C40] hover:bg-[#EEF8D0] hover:shadow-[0_14px_28px_-10px_rgba(27,76,64,0.22)] dark:border-white/15 dark:bg-[#09221B] dark:text-white dark:hover:border-[#B3E719] dark:hover:bg-[#0D2B22] dark:hover:text-[#B3E719] dark:hover:shadow-[0_14px_28px_-10px_rgba(179,231,25,0.22)]"
                >
                  <span>Request a Demo</span>
                </Link>
              )}

              {product.websiteUrl && (
                <a
                  href={product.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 rounded-full px-4 py-3 text-sm font-bold text-[#1B4C40] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#EEF8D0]/80 dark:text-[#B3E719] dark:hover:bg-[#0D2B22]"
                >
                  <span>Live Website</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )}
            </div>

            {/* Tech Tags */}
            <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-[#E2E8E5] pt-6 dark:border-white/10">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#647671] dark:text-[#88A49B] mr-1">
                Built With:
              </span>
              {product.technologies.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1 rounded-full border border-[#E2E8E5] bg-white px-3 py-1 text-xs font-semibold text-[#091627] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1B4C40]/35 dark:border-white/12 dark:bg-[#09221B] dark:text-[#E2EFEA] dark:hover:border-[#B3E719]/45 dark:hover:bg-[#0D2B22]"
                >
                  <CheckCircle2 className="h-3 w-3 text-[#1B4C40] dark:text-[#B3E719]" />
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Right Product Dashboard Preview */}
          <div className="lg:col-span-6">
            <div className="rounded-[28px] border border-[#E2E8E5] bg-white p-3 sm:p-4 shadow-[0_28px_70px_-22px_rgba(9,22,39,0.18)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#1B4C40]/30 hover:shadow-[0_32px_78px_-20px_rgba(9,22,39,0.22)] dark:border-white/12 dark:bg-[#09221B] dark:hover:border-[#B3E719]/40">
              <div className="overflow-hidden rounded-2xl border border-[#E2E8E5] bg-[#F8FAF9] dark:border-white/10 dark:bg-[#041410]">
                <Image
                  src={product.heroImage}
                  alt={`${product.name} primary interface dashboard`}
                  width={800}
                  height={540}
                  priority
                  unoptimized={product.heroImage.endsWith(".svg")}
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
