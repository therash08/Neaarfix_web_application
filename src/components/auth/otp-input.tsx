"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

export interface OtpInputProps {
  length?: number;
  value: string;
  onChange: (nextValue: string) => void;
  disabled?: boolean;
  error?: string;
  label?: string;
}

/**
 * Paste-friendly, keyboard-accessible OTP input supporting 6-digit verification codes.
 * Handles paste of formatted/unformatted digits, Backspace navigation, and Arrow keys.
 */
export function OtpInput({
  length = 6,
  value,
  onChange,
  disabled = false,
  error,
  label = "6-digit verification code",
}: OtpInputProps) {
  const inputRefs = React.useRef<Array<HTMLInputElement | null>>([]);
  const errorId = React.useId();

  const digits = React.useMemo(() => {
    const cleaned = value.replace(/\D/g, "").slice(0, length);
    return Array.from({ length }, (_, idx) => cleaned[idx] ?? "");
  }, [value, length]);

  const updateDigitAt = (index: number, char: string) => {
    const next = [...digits];
    next[index] = char;
    onChange(next.join(""));
  };

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    index: number,
  ) => {
    const rawDigits = event.target.value.replace(/\D/g, "");
    if (!rawDigits) {
      updateDigitAt(index, "");
      return;
    }

    // Handle autofill or multi-character input into a single box
    if (rawDigits.length > 1) {
      const next = [...digits];
      for (let i = 0; i < rawDigits.length && index + i < length; i += 1) {
        next[index + i] = rawDigits[i];
      }
      onChange(next.join(""));
      const focusIdx = Math.min(length - 1, index + rawDigits.length);
      inputRefs.current[focusIdx]?.focus();
      return;
    }

    updateDigitAt(index, rawDigits[0]);
    if (index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    if (event.key === "Backspace") {
      if (digits[index]) {
        event.preventDefault();
        updateDigitAt(index, "");
      } else if (index > 0) {
        event.preventDefault();
        updateDigitAt(index - 1, "");
        inputRefs.current[index - 1]?.focus();
      }
    } else if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      inputRefs.current[index - 1]?.focus();
    } else if (event.key === "ArrowRight" && index < length - 1) {
      event.preventDefault();
      inputRefs.current[index + 1]?.focus();
    } else if (event.key === "Home") {
      event.preventDefault();
      inputRefs.current[0]?.focus();
    } else if (event.key === "End") {
      event.preventDefault();
      inputRefs.current[length - 1]?.focus();
    }
  };

  const handlePaste = (event: React.ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();
    const pasted = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, length);
    if (!pasted) return;
    onChange(pasted);
    const focusIdx = Math.min(length - 1, pasted.length - 1);
    inputRefs.current[Math.max(0, focusIdx)]?.focus();
  };

  return (
    <fieldset className="space-y-2">
      <legend className="text-sm font-medium text-fg-primary">{label}</legend>

      <div
        className="grid grid-cols-6 gap-2 sm:gap-2.5"
        aria-describedby={error ? errorId : undefined}
      >
        {digits.map((digit, index) => (
          <input
            key={index}
            ref={(el) => {
              inputRefs.current[index] = el;
            }}
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={length}
            autoComplete={index === 0 ? "one-time-code" : "off"}
            disabled={disabled}
            value={digit}
            aria-label={`Digit ${index + 1} of ${length}`}
            aria-invalid={error ? true : undefined}
            onChange={(e) => handleChange(e, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            onPaste={handlePaste}
            onFocus={(e) => e.currentTarget.select()}
            className={cn(
              "h-12 w-full rounded-[var(--radius-md)] border bg-surface text-center font-mono text-lg font-semibold text-fg-primary transition-colors duration-150",
              "hover:border-border-strong focus:border-brand focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
              "disabled:cursor-not-allowed disabled:bg-subtle disabled:opacity-60",
              error ? "border-danger-solid" : "border-border-default",
            )}
          />
        ))}
      </div>

      {error ? (
        <p id={errorId} role="alert" className="text-xs text-danger-fg">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}
