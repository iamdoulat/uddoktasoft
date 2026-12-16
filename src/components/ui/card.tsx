import * as React from "react";
import { cn } from "@/lib/utils";

export function Card({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-[#E4E7E5] bg-white shadow-[0_10px_36px_-12px_rgba(9,22,39,0.07)]",
        className
      )}
      {...props}
    />
  );
}
