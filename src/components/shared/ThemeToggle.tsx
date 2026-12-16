"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/shared/ThemeProvider";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "relative flex h-10 w-10 items-center justify-center rounded-full border border-[#E2E8E5] bg-white text-[#091627] shadow-xs transition-all duration-300 hover:border-[#1B4C40] hover:bg-[#EEF8D0] dark:border-white/15 dark:bg-[#09221B] dark:text-[#B3E719] dark:hover:border-[#B3E719] dark:hover:bg-[#0D2B22] cursor-pointer",
        className
      )}
    >
      {isDark ? (
        <Sun className="h-4 w-4 transition-transform duration-300 rotate-0" />
      ) : (
        <Moon className="h-4 w-4 transition-transform duration-300 rotate-0" />
      )}
    </button>
  );
}
