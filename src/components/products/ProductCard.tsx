import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import type { SoftwareProduct } from "@/types/product";
import { cn } from "@/lib/utils";

export function ProductCard({
  product,
  className,
}: {
  product: SoftwareProduct;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#E2E8E5] bg-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:scale-[1.015] hover:border-[#1B4C40]/35 hover:shadow-[0_24px_54px_-18px_rgba(9,22,39,0.18)] dark:border-white/10 dark:bg-[#09221B] dark:hover:border-[#B3E719]/45 dark:hover:bg-[#0D2B22]/90 dark:hover:shadow-[0_24px_54px_-18px_rgba(179,231,25,0.18)]",
        className
      )}
    >
      {/* Thumbnail Preview */}
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-[#F1F5F3] border-b border-[#E2E8E5] dark:bg-[#041410] dark:border-white/10"
      >
        <Image
          src={product.thumbnail}
          alt={`${product.name} software dashboard preview`}
          width={800}
          height={540}
          unoptimized={product.thumbnail.endsWith(".svg")}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />

        {/* Top Badges */}
        <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#091627] shadow-sm backdrop-blur-sm dark:bg-[#041410]/90 dark:text-[#F4F8F6] dark:border dark:border-white/15">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: product.accentColor }}
            />
            {product.category}
          </span>

          <div className="flex items-center gap-1.5">
            {product.popular && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#B3E719] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#041410] shadow-sm">
                <Sparkles className="h-3 w-3" />
                Popular
              </span>
            )}
            <span
              className={cn(
                "rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm",
                product.status === "Live"
                  ? "bg-[#091627]/85 text-white dark:bg-[#1B4C40] dark:text-[#B3E719]"
                  : product.status === "Beta"
                    ? "bg-[#FDF2F0]/95 text-[#9B4B3F] border border-[#EAA79C]/50"
                    : "bg-white/90 text-[#4A5D58] dark:bg-[#09221B]/90 dark:text-[#B5C9C2]"
              )}
            >
              {product.status}
            </span>
          </div>
        </div>
      </Link>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Link
              href={`/products/${product.slug}`}
              className="inline-block text-xl font-bold tracking-tight text-[#091627] transition-colors group-hover:text-[#1B4C40] dark:text-[#F4F8F6] dark:group-hover:text-[#B3E719]"
            >
              {product.name}
            </Link>
            <p className="mt-1 text-xs font-medium text-[#647671] dark:text-[#88A49B]">
              {product.tagline}
            </p>
          </div>
        </div>

        <p className="mt-3.5 line-clamp-3 text-sm leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2]">
          {product.shortDescription}
        </p>

        {/* Key Feature Highlights */}
        <ul className="mt-4 space-y-2 border-t border-[#E2E8E5] pt-4 dark:border-white/10">
          {product.features.slice(0, 3).map((feat) => (
            <li
              key={feat.title}
              className="flex items-start gap-2 text-xs font-medium text-[#091627] dark:text-[#E2EFEA]"
            >
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1B4C40] dark:text-[#B3E719]" />
              <span>{feat.title}</span>
            </li>
          ))}
        </ul>

        {/* Tech Tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {product.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-[#F1F5F3] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#4A5D58] dark:bg-[#0D2B22] dark:text-[#B5C9C2]"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* CTAs */}
        <div className="mt-auto flex items-center gap-2.5 pt-6">
          <Link
            href={`/products/${product.slug}`}
            className="group/btn inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#1B4C40] bg-[#1B4C40] px-4 py-2.5 text-xs font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] hover:bg-[#B3E719] hover:text-[#1B4C40] hover:shadow-md dark:border-[#B3E719] dark:bg-[#B3E719] dark:text-[#1B4C40] dark:hover:bg-[#1B4C40] dark:hover:text-[#B3E719]"
          >
            <span>View Product Details</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
          </Link>

          {product.demoUrl && (
            <Link
              href={product.demoUrl}
              aria-label={`Request live demo of ${product.name}`}
              className="inline-flex items-center justify-center gap-1 rounded-full border border-[#E2E8E5] bg-white px-3.5 py-2.5 text-xs font-bold text-[#091627] transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.03] hover:border-[#1B4C40] hover:bg-[#EEF8D0] dark:border-white/15 dark:bg-[#0D2B22] dark:text-white dark:hover:border-[#B3E719] dark:hover:bg-[#1B4C40] dark:hover:text-[#B3E719]"
            >
              <span>Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
