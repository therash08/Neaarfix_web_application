"use client";

import * as React from "react";
import { cn } from "@/lib/cn";
import { useLanguage, type Locale } from "./language-provider";

export interface LanguageSwitcherProps {
  className?: string;
}

const OPTIONS: Array<{ value: Locale; label: string; ariaLabel: string }> = [
  { value: "en", label: "EN", ariaLabel: "Switch language to English" },
  { value: "bn", label: "বাংলা", ariaLabel: "ভাষা বাংলায় পরিবর্তন করুন" },
];

export function LanguageSwitcher({ className }: LanguageSwitcherProps) {
  const { locale, mounted, setLocale } = useLanguage();
  const active: Locale = mounted ? locale : "en";

  return (
    <div
      role="radiogroup"
      aria-label="Language"
      className={cn(
        "inline-flex items-center rounded-[var(--radius-md)] border border-border-default bg-subtle p-0.5",
        className,
      )}
    >
      {OPTIONS.map((opt) => {
        const isActive = active === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={isActive}
            aria-label={opt.ariaLabel}
            lang={opt.value}
            onClick={() => setLocale(opt.value)}
            className={cn(
              "inline-flex h-7 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] px-2 text-xs font-medium transition-colors duration-150",
              opt.value === "bn" && "font-bangla",
              isActive
                ? "bg-surface text-fg-primary shadow-[var(--shadow-xs)]"
                : "text-fg-muted hover:text-fg-primary",
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
