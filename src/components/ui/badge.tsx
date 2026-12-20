import * as React from "react";
import { cn } from "@/lib/cn";

export type BadgeVariant =
  | "neutral"
  | "brand"
  | "secondary"
  | "sky"
  | "emerald"
  | "amber"
  | "lavender"
  | "coral"
  | "success"
  | "warning"
  | "danger";

const BADGE_CLASSES: Record<BadgeVariant, string> = {
  neutral: "bg-subtle text-fg-secondary",
  brand: "bg-brand-subtle text-brand-ink",
  secondary: "bg-accent-secondary-subtle text-accent-secondary",
  sky: "bg-accent-sky-bg text-accent-sky-fg border border-accent-sky-border/80",
  emerald:
    "bg-accent-emerald-bg text-accent-emerald-fg border border-accent-emerald-border/80",
  amber:
    "bg-accent-amber-bg text-accent-amber-fg border border-accent-amber-border/80",
  lavender:
    "bg-accent-lavender-bg text-accent-lavender-fg border border-accent-lavender-border/80",
  coral:
    "bg-accent-coral-bg text-accent-coral-fg border border-accent-coral-border/80",
  success: "bg-success-bg text-success-fg",
  warning: "bg-warning-bg text-warning-fg",
  danger: "bg-danger-bg text-danger-fg",
};

const DOT_CLASSES: Record<BadgeVariant, string> = {
  neutral: "bg-fg-muted",
  brand: "bg-brand",
  secondary: "bg-accent-secondary",
  sky: "bg-accent-sky",
  emerald: "bg-accent-emerald",
  amber: "bg-accent-amber",
  lavender: "bg-accent-lavender",
  coral: "bg-accent-coral",
  success: "bg-success-solid",
  warning: "bg-warning-solid",
  danger: "bg-danger-solid",
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  dot?: boolean;
}

export function Badge({
  variant = "neutral",
  dot = false,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] px-2 py-0.5 text-xs font-medium leading-5 whitespace-nowrap",
        BADGE_CLASSES[variant],
        className,
      )}
      {...props}
    >
      {dot ? (
        <span
          className={cn(
            "h-1.5 w-1.5 shrink-0 rounded-full",
            DOT_CLASSES[variant],
          )}
          aria-hidden="true"
        />
      ) : null}
      {children}
    </span>
  );
}
