"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
  containerClassName?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea(
    {
      id,
      label,
      hint,
      error,
      className,
      containerClassName,
      required,
      disabled,
      rows = 3,
      ...props
    },
    ref,
  ) {
    const generatedId = React.useId();
    const textareaId = id ?? generatedId;
    const hintId = hint ? `${textareaId}-hint` : undefined;
    const errorId = error ? `${textareaId}-error` : undefined;
    const describedBy =
      [errorId, hintId].filter(Boolean).join(" ") || undefined;

    return (
      <div className={cn("flex flex-col gap-1.5", containerClassName)}>
        {label ? (
          <label
            htmlFor={textareaId}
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

        <textarea
          ref={ref}
          id={textareaId}
          rows={rows}
          required={required}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            "w-full rounded-[var(--radius-md)] border bg-surface px-3 py-2 text-sm text-fg-primary placeholder:text-fg-muted transition-colors duration-150",
            "hover:border-border-strong focus:border-brand focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
            "disabled:cursor-not-allowed disabled:bg-subtle disabled:text-fg-muted disabled:opacity-70",
            error ? "border-danger-solid" : "border-border-default",
            className,
          )}
          {...props}
        />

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
  },
);
