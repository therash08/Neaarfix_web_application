"use client";

import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { Check, Minus } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";

export interface CheckboxProps {
  id?: string;
  label: string;
  description?: string;
  error?: string;
  checked?: CheckboxPrimitive.CheckedState;
  defaultChecked?: CheckboxPrimitive.CheckedState;
  onCheckedChange?: (checked: CheckboxPrimitive.CheckedState) => void;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  className?: string;
}

export function Checkbox({
  id,
  label,
  description,
  error,
  checked,
  defaultChecked,
  onCheckedChange,
  disabled,
  required,
  name,
  className,
}: CheckboxProps) {
  const generatedId = React.useId();
  const checkboxId = id ?? generatedId;
  const descId = description ? `${checkboxId}-desc` : undefined;
  const errorId = error ? `${checkboxId}-error` : undefined;
  const describedBy = [errorId, descId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <div className="flex items-start gap-2.5">
        <CheckboxPrimitive.Root
          id={checkboxId}
          name={name}
          checked={checked}
          defaultChecked={defaultChecked}
          onCheckedChange={onCheckedChange}
          disabled={disabled}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            "mt-0.5 inline-flex h-[18px] w-[18px] shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] border bg-surface transition-[background-color,border-color,transform] duration-[160ms] ease-[var(--ease-tactile)] active:scale-95",
            "data-[state=checked]:border-brand data-[state=checked]:bg-brand data-[state=checked]:text-on-brand",
            "data-[state=indeterminate]:border-brand data-[state=indeterminate]:bg-brand data-[state=indeterminate]:text-on-brand",
            "hover:border-border-strong disabled:cursor-not-allowed disabled:opacity-50",
            error ? "border-danger-solid" : "border-border-default",
          )}
        >
          <CheckboxPrimitive.Indicator className="nearfix-check-pop inline-flex items-center justify-center">
            {checked === "indeterminate" ? (
              <Minus size={12} weight="bold" aria-hidden={true} />
            ) : (
              <Check size={12} weight="bold" aria-hidden={true} />
            )}
          </CheckboxPrimitive.Indicator>
        </CheckboxPrimitive.Root>

        <div className="flex flex-col gap-0.5">
          <label
            htmlFor={checkboxId}
            className={cn(
              "cursor-pointer text-sm font-medium leading-snug text-fg-primary select-none",
              disabled && "cursor-not-allowed opacity-60",
            )}
          >
            {label}
          </label>
          {description ? (
            <p id={descId} className="text-xs leading-relaxed text-fg-muted">
              {description}
            </p>
          ) : null}
        </div>
      </div>

      {error ? (
        <p id={errorId} role="alert" className="pl-7 text-xs text-danger-fg">
          {error}
        </p>
      ) : null}
    </div>
  );
}
