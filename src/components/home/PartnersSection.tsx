import Link from "next/link";
import { Layers, Sparkles } from "lucide-react";
import { Container } from "@/components/shared/Container";
import {
  ecosystemIntegrations,
  supportedVerticals,
  type EcosystemIntegrationItem,
} from "@/data/company";
import { cn } from "@/lib/utils";

const accentTileMap: Record<EcosystemIntegrationItem["accent"], string> = {
  forest:
    "bg-[#1B4C40] text-white dark:bg-[#1B4C40] dark:text-[#B3E719] dark:border dark:border-[#B3E719]/30",
  lime:
    "bg-[#B3E719] text-[#1B4C40] dark:bg-[#B3E719] dark:text-[#1B4C40]",
  coral:
    "bg-[#FDF2F0] text-[#9B4B3F] border border-[#EAA79C]/50 dark:bg-[#EAA79C]/15 dark:text-[#EAA79C] dark:border-[#EAA79C]/30",
};

export function PartnersSection() {
  return (
    <section
      aria-label="Industries Served and Ecosystem Compatibility"
      className="relative overflow-hidden border-y border-[#E2E8E5] bg-white/80 py-12 sm:py-14 backdrop-blur-[2px] dark:border-white/10 dark:bg-[#09221B]/75"
    >
      <Container>
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end mb-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#1B4C40]/15 bg-[#EEF8D0] px-3.5 py-1 dark:border-[#B3E719]/25 dark:bg-[#B3E719]/15">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1B4C40] dark:bg-[#B3E719]" />
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#1B4C40] dark:text-[#B3E719]">
                Industry Verticals &amp; Ecosystem Compatibility
              </span>
            </div>
            <h2 className="mt-3 text-xl font-bold tracking-tight text-[#091627] dark:text-white sm:text-2xl">
              Built for Real Operational Teams &amp; Modern Cloud Infrastructure
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-[#1B4C40]/20 bg-[#F8FAF9] px-3.5 py-1.5 text-[11px] font-medium text-[#4A5D58] dark:border-[#B3E719]/25 dark:bg-[#041410] dark:text-[#B5C9C2]">
            <Sparkles className="h-3.5 w-3.5 text-[#1B4C40] dark:text-[#B3E719]" />
            <span>7 Active Software Suites • Multi-Tenant Cloud &amp; On-Premise Ready</span>
          </div>
        </div>
      </Container>

      <div className="space-y-4">
        {/* Track 1: Active Industry Verticals & Suites (Infinite Left) */}
        <div className="relative w-full overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 sm:w-28 bg-gradient-to-r from-[#F8FAF9] via-[#F8FAF9]/85 to-transparent dark:from-[#061A14] dark:via-[#061A14]/85" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 sm:w-28 bg-gradient-to-l from-[#F8FAF9] via-[#F8FAF9]/85 to-transparent dark:from-[#061A14] dark:via-[#061A14]/85" />

          <div className="flex w-max animate-marquee will-change-transform">
            {[0, 1].map((dupIndex) => (
              <div
                key={dupIndex}
                aria-hidden={dupIndex === 1}
                className="flex shrink-0 items-center gap-4 pr-4"
              >
                {[...supportedVerticals, ...supportedVerticals].map((vertical, itemIdx) => (
                  <Link
                    key={`${dupIndex}-${itemIdx}-${vertical.slug}`}
                    href={`/products/${vertical.slug}`}
                    tabIndex={dupIndex === 1 || itemIdx >= supportedVerticals.length ? -1 : undefined}
                    className="group flex h-[70px] min-w-[240px] items-center justify-between gap-3 rounded-2xl border border-[#E2E8E5] bg-[#F8FAF9]/95 px-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1B4C40]/40 hover:bg-white hover:shadow-[0_12px_28px_-14px_rgba(27,76,64,0.22)] dark:border-white/12 dark:bg-[#041410]/90 dark:hover:border-[#B3E719]/45 dark:hover:bg-[#0D2B22] dark:hover:shadow-[0_12px_28px_-14px_rgba(179,231,25,0.2)]"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E2E8E5] bg-white font-mono text-[11px] font-bold text-[#1B4C40] transition-colors group-hover:border-[#1B4C40]/25 group-hover:bg-[#EEF8D0] dark:border-white/10 dark:bg-[#09221B] dark:text-[#B3E719] dark:group-hover:border-[#B3E719]/35 dark:group-hover:bg-[#1B4C40]">
                        {vertical.code}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#091627] dark:text-white">
                          {vertical.suite}
                        </p>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-[#647671] dark:text-[#88A49B]">
                          {vertical.name}
                        </p>
                      </div>
                    </div>

                    <span className="rounded-full bg-[#EEF8D0] px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-[#1B4C40] dark:bg-[#B3E719]/15 dark:text-[#B3E719]">
                      Suite
                    </span>
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Track 2: Verified Platform & Infrastructure Compatibility (Infinite Right) */}
        <div className="relative w-full overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 sm:w-28 bg-gradient-to-r from-[#F8FAF9] via-[#F8FAF9]/85 to-transparent dark:from-[#061A14] dark:via-[#061A14]/85" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 sm:w-28 bg-gradient-to-l from-[#F8FAF9] via-[#F8FAF9]/85 to-transparent dark:from-[#061A14] dark:via-[#061A14]/85" />

          <div className="flex w-max animate-marquee-reverse will-change-transform">
            {[0, 1].map((dupIndex) => (
              <div
                key={dupIndex}
                aria-hidden={dupIndex === 1}
                className="flex shrink-0 items-center gap-4 pr-4"
              >
                {[...ecosystemIntegrations, ...ecosystemIntegrations].map((item, itemIdx) => (
                  <div
                    key={`${dupIndex}-${itemIdx}-${item.name}`}
                    className="group flex h-[68px] min-w-[225px] items-center gap-3.5 rounded-2xl border border-[#E2E8E5] bg-white px-4 shadow-[0_6px_18px_-14px_rgba(9,22,39,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1B4C40]/35 hover:shadow-[0_14px_28px_-14px_rgba(27,76,64,0.25)] dark:border-white/12 dark:bg-[#041410] dark:hover:border-[#B3E719]/45 dark:hover:bg-[#0D2B22]"
                  >
                    <div
                      className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-extrabold tracking-tight transition-transform duration-300 group-hover:scale-105",
                        accentTileMap[item.accent]
                      )}
                    >
                      {item.monogram}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <p className="truncate text-sm font-bold text-[#091627] dark:text-white">
                          {item.name}
                        </p>
                      </div>
                      <p className="inline-flex items-center gap-1 font-mono text-[10px] text-[#4A5D58] dark:text-[#88A49B]">
                        <Layers className="h-2.5 w-2.5 text-[#1B4C40] dark:text-[#B3E719]" />
                        {item.role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
