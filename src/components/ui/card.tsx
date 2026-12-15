import * as React from "react";
import { cn } from "@/lib/cn";

export type CardVariant =
  | "default"
  | "subtle"
  | "interactive"
  | "outline"
  | "plain";

const CARD_VARIANTS: Record<CardVariant, string> = {
  default: "bg-surface border border-border-subtle",
  subtle: "bg-subtle border border-border-subtle/70",
  outline: "bg-transparent border border-border-default",
  interactive:
    "bg-surface border border-border-subtle transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-[2px] hover:border-border-strong hover:shadow-[var(--shadow-xs)]",
  plain: "bg-surface",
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
        "rounded-[var(--radius-lg)] text-fg-primary",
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
        "font-display text-lg font-medium leading-snug text-fg-primary",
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
