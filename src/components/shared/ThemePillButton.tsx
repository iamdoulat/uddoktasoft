import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ThemePillButtonProps {
  href: string;
  children: React.ReactNode;
  size?: "sm" | "md" | "lg";
  surface?: "auto" | "dark";
  className?: string;
}

const sizeClasses = {
  sm: {
    pill: "gap-2.5 py-1.5 pl-5 pr-1.5 text-sm font-semibold",
    badge: "h-8 w-8",
    icon: "h-3.5 w-3.5",
  },
  md: {
    pill: "gap-3 py-2 pl-6 pr-2 text-sm font-bold",
    badge: "h-8 w-8",
    icon: "h-3.5 w-3.5",
  },
  lg: {
    pill: "gap-3 py-2 pl-7 pr-2 text-sm font-bold",
    badge: "h-9 w-9",
    icon: "h-4 w-4",
  },
};

/**
 * Plexify-inspired two-tone forest & lime pill button matching Uddokta Soft's
 * light and dark themes with animated color inversion and arrow motion on hover.
 */
export function ThemePillButton({
  href,
  children,
  size = "md",
  surface = "auto",
  className,
}: ThemePillButtonProps) {
  const s = sizeClasses[size];
  const isDarkSurface = surface === "dark";

  return (
    <Link
      href={href}
      className={cn(
        "group relative inline-flex items-center rounded-full border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B3E719] motion-reduce:transition-none",
        s.pill,
        isDarkSurface
          ? "border-[#B3E719] bg-[#B3E719] text-[#1B4C40] shadow-[0_12px_28px_-10px_rgba(179,231,25,0.45)] hover:border-[#B3E719] hover:bg-[#1B4C40] hover:text-[#B3E719] hover:shadow-[0_14px_30px_-10px_rgba(179,231,25,0.35)]"
          : "border-[#1B4C40] bg-[#1B4C40] text-white shadow-[0_12px_28px_-12px_rgba(27,76,64,0.45)] hover:border-[#1B4C40] hover:bg-[#B3E719] hover:text-[#1B4C40] hover:shadow-[0_14px_28px_-10px_rgba(179,231,25,0.55)] dark:border-[#B3E719] dark:bg-[#B3E719] dark:text-[#1B4C40] dark:hover:border-[#B3E719] dark:hover:bg-[#1B4C40] dark:hover:text-[#B3E719] dark:hover:shadow-[0_14px_28px_-10px_rgba(179,231,25,0.35)]",
        className
      )}
    >
      <span className="transition-colors duration-300 motion-reduce:transition-none">
        {children}
      </span>

      <span
        className={cn(
          "flex shrink-0 items-center justify-center rounded-full transition-all duration-300 group-hover:scale-105 motion-reduce:transition-none",
          s.badge,
          isDarkSurface
            ? "bg-[#1B4C40] text-[#B3E719] group-hover:bg-[#B3E719] group-hover:text-[#1B4C40]"
            : "bg-[#B3E719] text-[#1B4C40] group-hover:bg-[#1B4C40] group-hover:text-[#B3E719] dark:bg-[#1B4C40] dark:text-[#B3E719] dark:group-hover:bg-[#B3E719] dark:group-hover:text-[#1B4C40]"
        )}
      >
        <ArrowRight
          className={cn(
            s.icon,
            "-rotate-45 transition-transform duration-300 group-hover:rotate-0 group-hover:translate-x-0.5 motion-reduce:transition-none"
          )}
        />
      </span>
    </Link>
  );
}
