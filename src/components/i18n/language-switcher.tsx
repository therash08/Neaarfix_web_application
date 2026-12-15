"use client";

import * as React from "react";
import { Check, ChevronDown, Languages } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui";
import { cn } from "@/lib/cn";
import { useLanguage, type LanguageMode } from "./language-provider";

export interface LanguageSwitcherProps {
  /** "dropdown" (default compact navbar selector) or "drawer" (inline 3-option list for mobile menus). */
  variant?: "dropdown" | "drawer";
  className?: string;
}

const LANGUAGE_OPTIONS: Array<{
  value: LanguageMode;
  label: string;
  shortLabel: string;
  hint: string;
  langAttr?: "en" | "bn";
}> = [
  {
    value: "both",
    label: "English + বাংলা",
    shortLabel: "EN + বাংলা",
    hint: "Bilingual default",
  },
  {
    value: "en",
    label: "English",
    shortLabel: "EN",
    hint: "English only",
    langAttr: "en",
  },
  {
    value: "bn",
    label: "বাংলা",
    shortLabel: "বাংলা",
    hint: "শুধুমাত্র বাংলা",
    langAttr: "bn",
  },
];

export function LanguageSwitcher({
  variant = "dropdown",
  className,
}: LanguageSwitcherProps) {
  const { mode, mounted, setMode } = useLanguage();
  const activeMode: LanguageMode = mounted ? mode : "both";
  const currentOption =
    LANGUAGE_OPTIONS.find((opt) => opt.value === activeMode) ??
    LANGUAGE_OPTIONS[0];

  if (variant === "drawer") {
    return (
      <div
        role="radiogroup"
        aria-label="Language display mode"
        className={cn("grid grid-cols-3 gap-1.5", className)}
      >
        {LANGUAGE_OPTIONS.map((opt) => {
          const isActive = activeMode === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              role="radio"
              aria-checked={isActive}
              lang={opt.langAttr}
              onClick={() => setMode(opt.value)}
              className={cn(
                "flex cursor-pointer flex-col items-center justify-center rounded-[var(--radius-md)] border px-2 py-2 text-center text-xs font-semibold transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.98]",
                opt.value === "bn" && "font-bangla",
                isActive
                  ? "border-brand bg-brand-wash text-brand-ink shadow-[var(--shadow-xs)]"
                  : "border-border-default bg-surface text-fg-secondary hover:border-border-strong hover:text-fg-primary",
              )}
            >
              <span className="inline-flex items-center gap-1">
                {isActive ? (
                  <Check className="h-3 w-3 shrink-0 text-brand" aria-hidden="true" />
                ) : null}
                <span>{opt.shortLabel}</span>
              </span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label={`Language: ${currentOption.label}`}
          className={cn(
            "inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-[var(--radius-md)] border border-border-default bg-surface px-2.5 text-xs font-semibold text-fg-primary transition-[background-color,border-color,box-shadow] duration-150 hover:border-brand/50 hover:bg-brand-wash/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
            activeMode === "bn" && "font-bangla",
            className,
          )}
        >
          <Languages className="h-3.5 w-3.5 shrink-0 text-brand" aria-hidden="true" />
          <span className="whitespace-nowrap">{currentOption.shortLabel}</span>
          <ChevronDown
            className="h-3 w-3 shrink-0 text-fg-muted"
            aria-hidden="true"
          />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuLabel className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.06em] text-fg-muted">
          <span>Language / ভাষা</span>
        </DropdownMenuLabel>

        {LANGUAGE_OPTIONS.map((opt) => {
          const isActive = activeMode === opt.value;
          return (
            <DropdownMenuItem
              key={opt.value}
              onSelect={() => setMode(opt.value)}
              className={cn(
                "flex items-center justify-between gap-2 py-2",
                isActive && "bg-brand-wash/80 font-semibold text-brand-ink",
              )}
            >
              <span className="flex flex-col">
                <span
                  lang={opt.langAttr}
                  className={cn(
                    "text-sm leading-snug",
                    opt.value === "bn" && "font-bangla",
                  )}
                >
                  {opt.label}
                </span>
                <span className="text-[11px] font-normal text-fg-muted">
                  {opt.hint}
                </span>
              </span>
              {isActive ? (
                <Check
                  className="h-4 w-4 shrink-0 text-brand"
                  aria-hidden="true"
                />
              ) : (
                <span className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
