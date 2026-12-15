"use client";

import * as React from "react";
import { cn } from "@/lib/cn";
import { useLanguage, type LanguageMode } from "./language-provider";

export interface LanguageSwitcherProps {
  /** Compact segmented EN | বাংলা selector for navbar, drawer, or settings. */
  variant?: "compact" | "dropdown" | "drawer";
  className?: string;
}

const LANGUAGE_OPTIONS: ReadonlyArray<{
  value: LanguageMode;
  label: string;
  ariaLabel: string;
  langAttr: "en" | "bn";
}> = [
  {
    value: "en",
    label: "EN",
    ariaLabel: "Switch language to English",
    langAttr: "en",
  },
  {
    value: "bn",
    label: "বাংলা",
    ariaLabel: "ভাষা বাংলায় পরিবর্তন করুন",
    langAttr: "bn",
  },
];

/**
 * Compact segmented two-language switcher (EN | বাংলা).
 * Keeps fixed language choices, thin warm beige border, 6px radius,
 * accessible radio semantics, and 150ms calm transition.
 */
export function LanguageSwitcher({
  variant = "compact",
  className,
}: LanguageSwitcherProps) {
  const { mode, mounted, setMode } = useLanguage();
  const activeMode: LanguageMode = mounted ? mode : "en";
  const isDrawer = variant === "drawer";

  return (
    <div
      role="radiogroup"
      aria-label="Language"
      className={cn(
        "inline-flex shrink-0 items-center rounded-[6px] border border-border-default bg-subtle p-0.5",
        isDrawer ? "grid w-full grid-cols-2" : "h-9",
        className,
      )}
    >
      {LANGUAGE_OPTIONS.map((opt) => {
        const isActive = activeMode === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={isActive}
            aria-label={opt.ariaLabel}
            lang={opt.langAttr}
            onClick={() => setMode(opt.value)}
            className={cn(
              "inline-flex cursor-pointer items-center justify-center rounded-[4px] font-medium whitespace-nowrap transition-[background-color,color,box-shadow] duration-150 ease-[var(--ease-quiet)]",
              "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus-ring",
              isDrawer ? "h-9 px-3 text-sm" : "h-full px-2.5 text-xs",
              opt.value === "bn" && "font-bangla",
              isActive
                ? "bg-surface text-brand-ink shadow-[var(--shadow-xs)]"
                : "bg-transparent text-fg-secondary hover:text-fg-primary",
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
