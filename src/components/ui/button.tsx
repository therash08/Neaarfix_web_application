"use client";

import * as React from "react";
import Link, { type LinkProps } from "next/link";
import { Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/cn";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "destructive";

export type ButtonSize = "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-[#2D6CDF] to-[#1D54BC] text-[#FFFFFF] border border-transparent shadow-[0_4px_14px_rgba(45,108,223,0.24)] hover:from-[#235EC9] hover:to-[#123B67] hover:shadow-[0_6px_20px_rgba(18,59,103,0.28)] dark:from-[#5B9BFF] dark:to-[#2D6CDF] dark:text-[#0B1220] dark:hover:from-[#7EB2FF] dark:hover:to-[#4585F2]",
  secondary:
    "bg-brand-wash text-brand-ink border border-brand-border hover:bg-brand-subtle hover:border-brand/40",
  outline:
    "bg-surface text-fg-primary border border-border-default hover:bg-subtle hover:border-border-strong",
  ghost:
    "bg-transparent text-fg-secondary border border-transparent hover:bg-subtle hover:text-fg-primary",
  destructive:
    "bg-danger-solid text-on-danger border border-transparent hover:opacity-92 shadow-xs",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-8 px-3.5 text-xs gap-1.5",
  md: "h-10 px-4.5 text-sm gap-2",
  lg: "h-11 px-5.5 text-sm gap-2",
};

const ICON_SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-11 w-11",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(
    "group inline-flex shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-md)] font-semibold whitespace-nowrap transition-[background-color,border-color,color,transform,box-shadow] duration-200 ease-[var(--ease-tactile)] select-none",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
    "disabled:pointer-events-none disabled:opacity-50",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  );
}

export interface ButtonProps
  extends Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    "onAnimationStart" | "onDragStart" | "onDragEnd" | "onDrag"
  > {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      className,
      variant = "primary",
      size = "md",
      loading = false,
      disabled,
      leftIcon,
      rightIcon,
      type = "button",
      children,
      ...props
    },
    ref,
  ) {
    const isDisabled = disabled || loading;

    return (
      <motion.button
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        whileHover={isDisabled ? undefined : { y: -1 }}
        whileTap={isDisabled ? undefined : { scale: 0.975, y: 0 }}
        transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
        className={buttonClasses({ variant, size, className })}
        {...props}
      >
        {loading ? (
          <Loader2
            className={cn(
              "animate-spin",
              size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4",
            )}
            aria-hidden="true"
          />
        ) : (
          leftIcon
        )}
        <span>{children}</span>
        {!loading && rightIcon ? (
          <span className="inline-flex transition-transform duration-200 group-hover:translate-x-0.5">
            {rightIcon}
          </span>
        ) : null}
      </motion.button>
    );
  },
);

export interface LinkButtonProps
  extends LinkProps,
    Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

/**
 * Semantic anchor styled identically to Button with smooth Motion-matched hover & press states.
 * Prevents invalid HTML5/WCAG nested interactive `<a href><button /></a>` controls.
 */
export const LinkButton = React.forwardRef<HTMLAnchorElement, LinkButtonProps>(
  function LinkButton(
    {
      className,
      variant = "primary",
      size = "md",
      leftIcon,
      rightIcon,
      children,
      ...props
    },
    ref,
  ) {
    return (
      <Link
        ref={ref}
        className={cn(
          buttonClasses({ variant, size, className }),
          "hover:-translate-y-[1px] active:scale-[0.975] active:translate-y-0",
        )}
        {...props}
      >
        {leftIcon}
        <span>{children}</span>
        {rightIcon ? (
          <span className="inline-flex transition-transform duration-200 group-hover:translate-x-0.5">
            {rightIcon}
          </span>
        ) : null}
      </Link>
    );
  },
);

export interface IconButtonProps
  extends Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    "aria-label" | "onAnimationStart" | "onDragStart" | "onDragEnd" | "onDrag"
  > {
  "aria-label": string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
}

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  function IconButton(
    {
      className,
      variant = "outline",
      size = "md",
      loading = false,
      disabled,
      type = "button",
      children,
      ...props
    },
    ref,
  ) {
    const isDisabled = disabled || loading;

    return (
      <motion.button
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        whileHover={isDisabled ? undefined : { y: -1 }}
        whileTap={isDisabled ? undefined : { scale: 0.95, y: 0 }}
        transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-md)] transition-[background-color,border-color,color,box-shadow] duration-150 select-none",
          "disabled:pointer-events-none disabled:opacity-50",
          VARIANT_CLASSES[variant],
          ICON_SIZE_CLASSES[size],
          className,
        )}
        {...props}
      >
        {loading ? (
          <Loader2
            className={cn(
              "animate-spin",
              size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4",
            )}
            aria-hidden="true"
          />
        ) : (
          children
        )}
      </motion.button>
    );
  },
);
