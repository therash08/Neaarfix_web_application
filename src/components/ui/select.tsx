"use client";

import * as React from "react";
import * as SelectPrimitive from "@radix-ui/react-select";
import { CaretDown, Check } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps {
  id?: string;
  label?: string;
  hint?: string;
  error?: string;
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  options: SelectOption[];
  disabled?: boolean;
  required?: boolean;
  className?: string;
  containerClassName?: string;
  "aria-label"?: string;
}

export function Select({
  id,
  label,
  hint,
  error,
  placeholder = "Select an option",
  value,
  defaultValue,
  onValueChange,
  options,
  disabled,
  required,
  className,
  containerClassName,
  "aria-label": ariaLabel,
}: SelectProps) {
  const generatedId = React.useId();
  const triggerId = id ?? generatedId;
  const hintId = hint ? `${triggerId}-hint` : undefined;
  const errorId = error ? `${triggerId}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cn("flex flex-col gap-1.5", containerClassName)}>
      {label ? (
        <label
          htmlFor={triggerId}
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

      <SelectPrimitive.Root
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange}
        disabled={disabled}
        required={required}
      >
        <SelectPrimitive.Trigger
          id={triggerId}
          aria-label={label ? undefined : ariaLabel}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            "inline-flex h-10 w-full cursor-pointer items-center justify-between gap-2 whitespace-nowrap rounded-[var(--radius-md)] border bg-surface px-3 text-left text-sm text-fg-primary transition-colors duration-150 [&>span]:truncate",
            "hover:border-border-strong data-[placeholder]:text-fg-muted",
            "disabled:cursor-not-allowed disabled:bg-subtle disabled:text-fg-muted disabled:opacity-70",
            error ? "border-danger-solid" : "border-border-default",
            className,
          )}
        >
          <SelectPrimitive.Value placeholder={placeholder} />
          <SelectPrimitive.Icon asChild>
            <CaretDown
              size={15}
              className="shrink-0 text-fg-muted"
              aria-hidden={true}
            />
          </SelectPrimitive.Icon>
        </SelectPrimitive.Trigger>

        <SelectPrimitive.Portal>
          <SelectPrimitive.Content
            position="popper"
            sideOffset={6}
            className={cn(
              "z-50 max-h-72 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[var(--radius-lg)] border border-border-default bg-surface p-1 text-fg-primary shadow-[var(--shadow-md)]",
            )}
          >
            <SelectPrimitive.Viewport className="p-0.5">
              {options.map((opt) => (
                <SelectPrimitive.Item
                  key={opt.value}
                  value={opt.value}
                  disabled={opt.disabled}
                  className={cn(
                    "relative flex w-full cursor-pointer items-center justify-between rounded-[var(--radius-sm)] py-2 pr-8 pl-2.5 text-sm text-fg-primary outline-none select-none",
                    "data-[highlighted]:bg-subtle data-[highlighted]:text-fg-primary",
                    "data-[state=checked]:font-medium data-[state=checked]:text-brand-ink",
                    "data-[disabled]:pointer-events-none data-[disabled]:opacity-45",
                  )}
                >
                  <SelectPrimitive.ItemText>{opt.label}</SelectPrimitive.ItemText>
                  <SelectPrimitive.ItemIndicator className="absolute right-2.5 inline-flex items-center text-brand">
                    <Check size={15} weight="bold" aria-hidden={true} />
                  </SelectPrimitive.ItemIndicator>
                </SelectPrimitive.Item>
              ))}
            </SelectPrimitive.Viewport>
          </SelectPrimitive.Content>
        </SelectPrimitive.Portal>
      </SelectPrimitive.Root>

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
