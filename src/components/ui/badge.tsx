import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide transition-colors",
  {
    variants: {
      variant: {
        lime: "bg-[#EEF8D0] text-[#1B4C40] border border-[#B3E719]/50",
        forest: "bg-[#1B4C40] text-white",
        dark: "bg-[#091627] text-white",
        coral: "bg-[#FDF2F0] text-[#9B4B3F] border border-[#EAA79C]/50",
        neutral: "bg-[#F1F4F2] text-[#4A5D58] border border-[#E4E7E5]",
        outline: "border border-[#E4E7E5] text-[#4A5D58] bg-white",
      },
    },
    defaultVariants: {
      variant: "neutral",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
