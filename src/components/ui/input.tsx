"use client";

import * as React from "react";
import { MagnifyingGlass, X } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  hint?: string;
  error?: string;
  leftAdornment?: React.ReactNode;
  rightAdornment?: React.ReactNode;
  containerClassName?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  function Input(
    {
      id,
      label,
      hint,
      error,
      leftAdornment,
      rightAdornment,
      className,
      containerClassName,
      required,
      disabled,
      ...props
    },
    ref,
  ) {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const hintId = hint ? `${inputId}-hint` : undefined;
    const errorId = error ? `${inputId}-error` : undefined;
    const describedBy =
      [errorId, hintId].filter(Boolean).join(" ") || undefined;

    return (
      <div className={cn("flex flex-col gap-1.5", containerClassName)}>
        {label ? (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-fg-primary"
          >
            {label}
            {required ? (
              <span className="ml-1 text-danger-fg" aria-hidden="true">
                *
              </span>
            ) : null}
          </label>
        ) : null}

        <div className="relative flex items-center">
          {leftAdornment ? (
            <span className="pointer-events-none absolute left-3 inline-flex items-center text-fg-muted">
              {leftAdornment}
            </span>
          ) : null}

          <input
            ref={ref}
            id={inputId}
            required={required}
            disabled={disabled}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            className={cn(
              "h-10 w-full rounded-[var(--radius-md)] border bg-surface px-3 text-sm text-fg-primary placeholder:text-fg-muted transition-[border-color,box-shadow,background-color] duration-[180ms] ease-[var(--ease-quiet)]",
              "hover:border-border-strong focus:border-brand focus:shadow-[0_0_0_3px_var(--brand-subtle)] focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
              "disabled:cursor-not-allowed disabled:bg-subtle disabled:text-fg-muted disabled:opacity-70",
              error ? "border-danger-solid" : "border-border-default",
              leftAdornment ? "pl-9" : "",
              rightAdornment ? "pr-9" : "",
              className,
            )}
            {...props}
          />

          {rightAdornment ? (
            <span className="absolute right-2.5 inline-flex items-center text-fg-muted">
              {rightAdornment}
            </span>
          ) : null}
        </div>

        {error ? (
          <p id={errorId} role="alert" className="nearfix-step-enter text-xs text-danger-fg">
            {error}
          </p>
        ) : hint ? (
          <p id={hintId} className="text-xs text-fg-muted">
            {hint}
          </p>
        ) : null}
      </div>
    );
  },
);

export interface SearchFieldProps
  extends Omit<InputProps, "type" | "leftAdornment" | "rightAdornment"> {
  onClear?: () => void;
}

export const SearchField = React.forwardRef<HTMLInputElement, SearchFieldProps>(
  function SearchField({ value, onClear, placeholder = "Search services...", ...props }, ref) {
    const hasValue = typeof value === "string" ? value.length > 0 : Boolean(value);

    return (
      <Input
        ref={ref}
        type="search"
        value={value}
        placeholder={placeholder}
        leftAdornment={<MagnifyingGlass size={16} aria-hidden={true} />}
        rightAdornment={
          hasValue && onClear ? (
            <button
              type="button"
              onClick={onClear}
              aria-label="Clear search"
              className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] text-fg-muted hover:bg-subtle hover:text-fg-primary"
            >
              <X size={14} aria-hidden={true} />
            </button>
          ) : undefined
        }
        {...props}
      />
    );
  },
);
