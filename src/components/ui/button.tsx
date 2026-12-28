"use client";

import * as React from "react";
import Link, { type LinkProps } from "next/link";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/cn";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "destructive"
  | "success";

export type ButtonSize = "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-button text-white border border-transparent shadow-[0_2px_6px_rgba(23,61,101,0.16)] hover:bg-brand-button-hover hover:shadow-[0_6px_14px_rgba(23,61,101,0.2)]",
  secondary:
    "bg-surface text-fg-primary border border-border-default shadow-[var(--shadow-xs)] hover:bg-subtle hover:border-border-strong",
  outline:
    "bg-surface text-fg-primary border border-border-default hover:bg-brand-wash hover:border-brand-border hover:text-brand-navy dark:hover:text-brand-ink",
  ghost:
    "bg-transparent text-fg-secondary border border-transparent hover:bg-muted hover:text-fg-primary",
  destructive:
    "bg-danger-solid text-on-danger border border-transparent shadow-[var(--shadow-xs)] hover:opacity-92",
  success:
    "bg-success-solid text-white border border-transparent shadow-[var(--shadow-xs)] hover:opacity-92",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-10 px-3.5 text-[13px] gap-1.5",
  md: "min-h-11 px-4.5 text-[14px] gap-2",
  lg: "min-h-11 px-5.5 text-[15px] gap-2",
};

const ICON_SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-10 w-10",
  md: "h-11 w-11",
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
    "group inline-flex shrink-0 cursor-pointer items-center justify-center rounded-[11px] font-semibold whitespace-nowrap select-none",
    "transition-[background-color,border-color,color,transform,box-shadow,opacity] duration-[180ms] ease-[var(--ease-quiet)]",
    "hover:-translate-y-[2px] active:scale-[0.97] active:translate-y-0 motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100",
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
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-busy={loading || undefined}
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
          <span className="inline-flex transition-transform duration-[180ms] ease-[var(--ease-quiet)] group-hover:translate-x-[3px] motion-reduce:group-hover:translate-x-0">
            {rightIcon}
          </span>
        ) : null}
      </button>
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
 * Semantic anchor styled identically to Button.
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
        className={buttonClasses({ variant, size, className })}
        {...props}
      >
        {leftIcon}
        <span>{children}</span>
        {rightIcon ? (
          <span className="inline-flex transition-transform duration-150 group-hover:translate-x-0.5">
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
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        className={cn(
          "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-md)] transition-[background-color,border-color,color,opacity] duration-150 select-none",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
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
      </button>
    );
  },
);
