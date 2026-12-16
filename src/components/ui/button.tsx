import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B3E719] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-[#B3E719] text-[#091627] hover:bg-[#a2d60d] shadow-[0_10px_28px_-10px_rgba(179,231,25,0.65)] hover:-translate-y-0.5",
        dark:
          "bg-[#091627] text-white hover:bg-[#1B4C40] shadow-[0_12px_30px_-12px_rgba(9,22,39,0.45)] hover:-translate-y-0.5",
        forest:
          "bg-[#1B4C40] text-white hover:bg-[#13382f] shadow-[0_12px_30px_-12px_rgba(27,76,64,0.45)] hover:-translate-y-0.5",
        outline:
          "border border-[#091627]/15 bg-white text-[#091627] hover:border-[#1B4C40] hover:bg-[#F1F4F2]",
        "outline-light":
          "border border-white/25 bg-white/5 text-white hover:bg-white/15 hover:border-[#B3E719]",
        ghost: "text-[#091627] hover:bg-[#F1F4F2]",
      },
      size: {
        sm: "h-9 px-4 text-xs",
        md: "h-11 px-6 text-sm",
        lg: "h-12 px-7 text-sm sm:text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
