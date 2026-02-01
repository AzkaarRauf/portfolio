"use client";

import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "secondary" | "outline";
}

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = "default", ...props }, ref) => {
    const variants = {
      default:
        "bg-zinc-900 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-900",
      secondary:
        "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100",
      outline:
        "border border-zinc-300 text-zinc-700 dark:border-zinc-700 dark:text-zinc-300",
    };

    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center rounded-full px-3 py-1 text-sm font-medium",
          variants[variant],
          className
        )}
        {...props}
      />
    );
  }
);

Badge.displayName = "Badge";

export { Badge };
export type { BadgeProps };
