"use client";

import * as React from "react";
import { Eye, EyeSlash } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";

export interface PasswordInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
  hint?: string;
  error?: string;
  containerClassName?: string;
}

/**
 * Accessible password input with visibility toggle, paste support,
 * and password-manager friendly autocomplete attributes.
 */
export const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(
  function PasswordInput(
    {
      id,
      label,
      hint,
      error,
      required,
      disabled,
      className,
      containerClassName,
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

    const [visible, setVisible] = React.useState(false);

    return (
      <div className={cn("flex flex-col gap-1.5", containerClassName)}>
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

        <div className="relative flex items-center">
          <input
            ref={ref}
            id={inputId}
            type={visible ? "text" : "password"}
            required={required}
            disabled={disabled}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            className={cn(
              "h-10 w-full rounded-[var(--radius-md)] border bg-surface py-2 pr-11 pl-3 text-sm text-fg-primary placeholder:text-fg-muted transition-colors duration-150",
              "hover:border-border-strong focus:border-brand focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
              "disabled:cursor-not-allowed disabled:bg-subtle disabled:text-fg-muted disabled:opacity-70",
              error ? "border-danger-solid" : "border-border-default",
              className,
            )}
            {...props}
          />

          <button
            type="button"
            disabled={disabled}
            aria-label={visible ? "Hide password" : "Show password"}
            aria-pressed={visible}
            onClick={() => setVisible((prev) => !prev)}
            className="absolute right-1.5 inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] text-fg-muted transition-colors duration-150 hover:bg-subtle hover:text-fg-primary disabled:pointer-events-none disabled:opacity-50"
          >
            {visible ? (
              <EyeSlash size={16} aria-hidden={true} />
            ) : (
              <Eye size={16} aria-hidden={true} />
            )}
          </button>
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
  },
);
