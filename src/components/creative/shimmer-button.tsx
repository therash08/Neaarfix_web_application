"use client";

import * as React from "react";
import Link, { type LinkProps } from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

export interface ShimmerButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  withArrow?: boolean;
  tone?: "indigo" | "pearl";
}

const TONE_CLASSES = {
  indigo:
    "bg-[linear-gradient(135deg,#37307D_0%,#5A2EC0_55%,#6C3ED6_100%)] text-white shadow-[0_8px_22px_-6px_rgba(108,62,214,0.45)] hover:shadow-[0_12px_28px_-6px_rgba(108,62,214,0.58)]",
  pearl:
    "bg-white text-[#37307D] shadow-[0_8px_20px_-6px_rgba(20,16,46,0.28)] hover:bg-[#F4F0FF]",
};

/**
 * Magic UI-inspired editorial Shimmer CTA Button (48–52px height, 150–180ms tactile press,
 * hover light sweep, animated arrow).
 */
export const ShimmerButton = React.forwardRef<
  HTMLButtonElement,
  ShimmerButtonProps
>(function ShimmerButton(
  {
    children,
    className,
    withArrow = true,
    tone = "indigo",
    type = "button",
    ...props
  },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn(
        "group relative inline-flex min-h-12 shrink-0 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-[10px] px-6 text-[14.5px] font-semibold whitespace-nowrap select-none",
        "transition-[transform,box-shadow,background-color] duration-[170ms] ease-[var(--ease-quiet)]",
        "hover:-translate-y-[1.5px] active:scale-[0.98] active:translate-y-0 motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
        TONE_CLASSES[tone],
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="nf-shimmer-glint pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent motion-reduce:hidden"
      />
      <span className="relative z-10">{children}</span>
      {withArrow ? (
        <ArrowRight
          className="relative z-10 h-4 w-4 shrink-0 transition-transform duration-[170ms] ease-[var(--ease-quiet)] group-hover:translate-x-[3px] motion-reduce:group-hover:translate-x-0"
          aria-hidden="true"
        />
      ) : null}
    </button>
  );
});

export interface ShimmerLinkButtonProps
  extends LinkProps,
    Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> {
  withArrow?: boolean;
  tone?: "indigo" | "pearl";
}

export const ShimmerLinkButton = React.forwardRef<
  HTMLAnchorElement,
  ShimmerLinkButtonProps
>(function ShimmerLinkButton(
  { children, className, withArrow = true, tone = "indigo", ...props },
  ref,
) {
  return (
    <Link
      ref={ref}
      className={cn(
        "group relative inline-flex min-h-12 shrink-0 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-[10px] px-6 text-[14.5px] font-semibold whitespace-nowrap select-none",
        "transition-[transform,box-shadow,background-color] duration-[170ms] ease-[var(--ease-quiet)]",
        "hover:-translate-y-[1.5px] active:scale-[0.98] active:translate-y-0 motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
        TONE_CLASSES[tone],
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="nf-shimmer-glint pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent motion-reduce:hidden"
      />
      <span className="relative z-10">{children}</span>
      {withArrow ? (
        <ArrowRight
          className="relative z-10 h-4 w-4 shrink-0 transition-transform duration-[170ms] ease-[var(--ease-quiet)] group-hover:translate-x-[3px] motion-reduce:group-hover:translate-x-0"
          aria-hidden="true"
        />
      ) : null}
    </Link>
  );
});
