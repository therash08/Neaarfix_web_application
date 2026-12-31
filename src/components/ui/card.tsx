import * as React from "react";
import { cn } from "@/lib/cn";

export type CardVariant =
  | "default"
  | "subtle"
  | "interactive"
  | "outline"
  | "plain"
  | "lavender"
  | "powder"
  | "indigo";

const CARD_VARIANTS: Record<CardVariant, string> = {
  default:
    "bg-surface border border-border-subtle shadow-[var(--shadow-xs)]",
  subtle:
    "bg-subtle border border-border-subtle/80",
  outline:
    "bg-transparent border border-border-default",
  interactive:
    "bg-surface border border-border-subtle shadow-[var(--shadow-xs)] transition-[border-color,box-shadow,transform] duration-[240ms] ease-[var(--ease-quiet)] hover:-translate-y-[3px] hover:border-brand-border hover:shadow-[var(--shadow-md)] motion-reduce:hover:translate-y-0",
  plain: "bg-surface",
  lavender:
    "border border-brand-border/80 bg-[linear-gradient(145deg,var(--bg-surface)_0%,var(--surface-soft-purple)_100%)] shadow-[var(--shadow-xs)]",
  powder:
    "border border-accent-sky-border/85 bg-[linear-gradient(145deg,var(--bg-surface)_0%,var(--surface-powder-blue)_100%)] shadow-[var(--shadow-xs)]",
  indigo:
    "border border-white/15 bg-[var(--grad-indigo-editorial)] text-white shadow-[var(--shadow-md)]",
};

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
}

export function Card({
  variant = "default",
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[16px] text-fg-primary",
        CARD_VARIANTS[variant],
        className,
      )}
      {...props}
    />
  );
}

export function CardHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex flex-col gap-1 px-5 pt-5 pb-3", className)}
      {...props}
    />
  );
}

export function CardTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn(
        "font-display text-lg font-semibold leading-snug tracking-[-0.01em] text-fg-primary",
        className,
      )}
      {...props}
    />
  );
}

export function CardDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("text-sm leading-relaxed text-fg-secondary", className)}
      {...props}
    />
  );
}

export function CardContent({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("px-5 pb-5", className)} {...props} />;
}

export function CardFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-3 border-t border-border-subtle px-5 py-3.5",
        className,
      )}
      {...props}
    />
  );
}
