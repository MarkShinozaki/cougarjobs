import { cn } from "@/lib/cn";
import type { HTMLAttributes } from "react";

const variants = {
  default: "bg-surface-muted text-ink-muted border-border",
  crimson: "bg-crimson-muted text-crimson-text border-crimson-text/20",
  sample: "bg-sample-bg text-sample-fg border-sample-border",
  success: "bg-success-bg text-success-fg border-success-border",
} as const;

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: keyof typeof variants;
};

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
