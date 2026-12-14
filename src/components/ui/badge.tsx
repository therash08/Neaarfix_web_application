import * as React from "react";
import { cn } from "@/lib/cn";

export type BadgeVariant =
  | "neutral"
  | "brand"
  | "secondary"
  | "success"
  | "warning"
  | "danger";

const BADGE_CLASSES: Record<BadgeVariant, string> = {
  neutral: "bg-subtle text-fg-secondary",
  brand: "bg-brand-subtle text-brand-ink",
  secondary: "bg-accent-secondary-subtle text-accent-secondary",
  success: "bg-success-bg text-success-fg",
  warning: "bg-warning-bg text-warning-fg",
  danger: "bg-danger-bg text-danger-fg",
};

const DOT_CLASSES: Record<BadgeVariant, string> = {
  neutral: "bg-fg-muted",
  brand: "bg-brand",
  secondary: "bg-accent-secondary",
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
