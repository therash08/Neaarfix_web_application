"use client";

import * as React from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import { cn } from "@/lib/cn";
import { useTheme, type ThemeMode } from "./theme-provider";

interface ThemeOption {
  value: ThemeMode;
  labelEn: string;
  labelBn: string;
  Icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
}

const THEME_OPTIONS: readonly ThemeOption[] = [
  { value: "light", labelEn: "Light", labelBn: "লাইট", Icon: Sun },
  { value: "dark", labelEn: "Dark", labelBn: "ডার্ক", Icon: Moon },
  { value: "system", labelEn: "System", labelBn: "সিস্টেম", Icon: Monitor },
];

export interface ThemeSwitcherProps {
  variant?: "segmented" | "compact";
  className?: string;
}

/**
 * Compact segmented theme selector using Lucide React icons (Sun, Moon, Monitor).
 * Defaults to Light for new visitors while preserving Light, Dark, and System modes.
 */
export function ThemeSwitcher({
  variant = "segmented",
  className,
}: ThemeSwitcherProps) {
  const { theme, mounted, setTheme } = useTheme();
  const { pick } = useLanguage();
  const activeMode: ThemeMode = mounted ? theme : "light";

  return (
    <div
      role="radiogroup"
      aria-label={pick("Color theme", "রঙের থিম")}
      className={cn(
        "inline-flex shrink-0 items-center rounded-[6px] border border-border-default bg-subtle p-0.5",
        variant === "compact" ? "h-9" : "grid w-full grid-cols-3",
        className,
      )}
    >
      {THEME_OPTIONS.map(({ value, labelEn, labelBn, Icon }) => {
        const isActive = activeMode === value;
        const label = pick(labelEn, labelBn);
        const ariaTitle = pick(`${labelEn} theme`, `${labelBn} থিম`);

        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={isActive}
            aria-label={variant === "compact" ? ariaTitle : undefined}
            title={ariaTitle}
            onClick={() => setTheme(value)}
            className={cn(
              "inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-[4px] text-xs font-medium transition-[background-color,color,box-shadow] duration-150 ease-[var(--ease-quiet)]",
              "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus-ring",
              variant === "compact" ? "h-full w-8" : "h-9 px-2.5",
              isActive
                ? "bg-surface text-brand-ink shadow-[var(--shadow-xs)]"
                : "text-fg-muted hover:text-fg-primary",
            )}
          >
            <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden={true} />
            {variant === "segmented" ? <span>{label}</span> : null}
          </button>
        );
      })}
    </div>
  );
}
