"use client";

import * as React from "react";
import Link, { type LinkProps } from "next/link";
import { CircleNotch } from "@phosphor-icons/react";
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
    "bg-brand text-on-brand border border-transparent hover:bg-brand-hover hover:shadow-[var(--shadow-xs)] active:scale-[0.985]",
  secondary:
    "bg-subtle text-fg-primary border border-border-default hover:bg-muted hover:border-border-strong active:scale-[0.985]",
  outline:
    "bg-surface text-fg-primary border border-border-default hover:bg-subtle hover:border-border-strong active:scale-[0.985]",
  ghost:
    "bg-transparent text-fg-secondary border border-transparent hover:bg-subtle hover:text-fg-primary active:scale-[0.985]",
  destructive:
    "bg-danger-solid text-on-danger border border-transparent hover:opacity-92 active:scale-[0.985]",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-xs gap-1.5",
  md: "h-10 px-4 text-sm gap-2",
  lg: "h-11 px-5 text-sm gap-2",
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
    "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-md)] font-medium whitespace-nowrap transition-[background-color,border-color,color,transform,box-shadow] duration-[160ms] ease-[var(--ease-tactile)] select-none",
    "disabled:pointer-events-none disabled:opacity-50",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  );
}

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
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
          <CircleNotch
            size={size === "sm" ? 14 : 16}
            className="animate-spin"
            aria-hidden={true}
          />
        ) : (
          leftIcon
        )}
        <span>{children}</span>
        {!loading && rightIcon ? rightIcon : null}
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
 * Prevents invalid HTML5/WCAG nested interactive `<a href><button /></a >` controls.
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
        {rightIcon}
      </Link>
    );
  },
);

export interface IconButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "aria-label"> {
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
          "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-md)] transition-[background-color,border-color,color,transform] duration-[160ms] ease-[var(--ease-tactile)] select-none",
          "disabled:pointer-events-none disabled:opacity-50",
          VARIANT_CLASSES[variant],
          ICON_SIZE_CLASSES[size],
          className,
        )}
        {...props}
      >
        {loading ? (
          <CircleNotch
            size={size === "sm" ? 14 : 16}
            className="animate-spin"
            aria-hidden={true}
          />
        ) : (
          children
        )}
      </button>
    );
  },
);
