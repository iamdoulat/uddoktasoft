"use client";

import { SITE_CONFIG } from "@/lib/seo";

const socialItems = [
  { label: "Facebook", href: SITE_CONFIG.social.facebook },
  { label: "Instagram", href: SITE_CONFIG.social.instagram },
  { label: "LinkedIn", href: SITE_CONFIG.social.linkedin },
  { label: "X.com", href: SITE_CONFIG.social.x },
];

export function SocialSidebar() {
  return (
    <aside
      aria-label="Social Media Links"
      className="fixed left-4 2xl:left-6 top-1/2 -translate-y-1/2 z-30 hidden min-[1380px]:flex flex-col items-center gap-4"
    >
      <span
        aria-hidden="true"
        className="h-10 w-px bg-gradient-to-b from-transparent via-[#1B4C40]/30 to-[#1B4C40]/60 dark:via-white/20 dark:to-[#B3E719]/60"
      />

      <ul className="flex flex-col items-center gap-5">
        {socialItems.map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center py-1 text-xs font-semibold tracking-wider text-[#4A5D58] transition-all duration-300 hover:text-[#1B4C40] dark:text-[#A7BDB6] dark:hover:text-[#B3E719] [writing-mode:vertical-rl] rotate-180"
            >
              <span className="transition-transform duration-300 group-hover:translate-y-0.5">
                {item.label}
              </span>
              <span
                aria-hidden="true"
                className="mt-1.5 h-0 w-[2px] rounded-full bg-[#1B4C40] dark:bg-[#B3E719] transition-all duration-300 group-hover:h-4"
              />
            </a>
          </li>
        ))}
      </ul>

      <span
        aria-hidden="true"
        className="h-10 w-px bg-gradient-to-t from-transparent via-[#1B4C40]/30 to-[#1B4C40]/60 dark:via-white/20 dark:to-[#B3E719]/60"
      />
    </aside>
  );
}
