import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  dark = false,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl text-left",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "mb-4 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em]",
            dark
              ? "border-white/15 bg-white/10 text-[#B3E719]"
              : "border-[#1B4C40]/15 bg-[#EEF8D0] text-[#1B4C40] dark:border-[#B3E719]/25 dark:bg-[#B3E719]/15 dark:text-[#B3E719]"
          )}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#B3E719]" />
          {eyebrow}
        </div>
      )}
      <h2
        className={cn(
          "text-3xl font-bold tracking-tight sm:text-4xl lg:text-[44px] lg:leading-[1.12]",
          dark ? "text-white" : "text-[#091627] dark:text-[#F4F8F6]"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            dark ? "text-white/75" : "text-[#4A5D58] dark:text-[#B5C9C2]"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
