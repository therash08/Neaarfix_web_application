"use client";

import * as React from "react";
import { cn } from "@/lib/cn";
import { formatBDSubscriberInput } from "@/lib/phone";

export interface BDPhoneInputProps {
  id?: string;
  label?: string;
  value: string;
  onChange: (formattedValue: string) => void;
  hint?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  autoFocus?: boolean;
  className?: string;
}

/**
 * Bangladesh (+880) mobile input that formats 10-digit subscriber numbers
 * cleanly as "1711-234567" while supporting paste with "+880" or leading "0".
 */
export function BDPhoneInput({
  id,
  label = "Bangladesh mobile number",
  value,
  onChange,
  hint = "Enter an 11-digit BD number (013–019), e.g. 01711-234567.",
  error,
  required,
  disabled,
  autoFocus,
  className,
}: BDPhoneInputProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={inputId} className="text-sm font-medium text-fg-primary">
        {label}
        {required ? (
          <span className="ml-1 text-danger-fg" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>

      <div
        className={cn(
          "flex h-10 w-full items-center overflow-hidden rounded-[var(--radius-md)] border bg-surface transition-colors duration-150 focus-within:border-brand focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-focus-ring",
          error
            ? "border-danger-solid"
            : "border-border-default hover:border-border-strong",
          disabled && "bg-subtle opacity-70",
        )}
      >
        <span
          aria-hidden="true"
          className="inline-flex h-full shrink-0 items-center gap-1.5 border-r border-border-subtle bg-subtle/70 px-3 font-mono text-xs font-medium text-fg-secondary select-none"
        >
          <span>BD</span>
          <span className="text-fg-primary">+880</span>
        </span>

        <input
          id={inputId}
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          autoFocus={autoFocus}
          required={required}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          placeholder="1711-234567"
          value={value}
          onChange={(e) => onChange(formatBDSubscriberInput(e.target.value))}
          className="h-full w-full bg-transparent px-3 font-mono text-sm text-fg-primary placeholder:font-sans placeholder:text-fg-muted focus:outline-none disabled:cursor-not-allowed"
        />
      </div>

      {error ? (
        <p id={errorId} role="alert" className="text-xs text-danger-fg">
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="text-xs text-fg-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
