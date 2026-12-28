"use client";

import * as React from "react";
import { motion } from "motion/react";
import { Monitor, Moon, Sun } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import { cn } from "@/lib/cn";
import { MOTION_EASE } from "@/lib/motion/tokens";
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
 * Compact segmented theme selector (Light / Dark / System) with smooth spring
 * indicator pill and subtle icon response.
 */
export function ThemeSwitcher({
  variant = "segmented",
  className,
}: ThemeSwitcherProps) {
  const { theme, mounted, setTheme } = useTheme();
  const { pick } = useLanguage();
  const indicatorId = React.useId();
  const activeMode: ThemeMode = mounted ? theme : "light";

  return (
    <div
      role="radiogroup"
      aria-label={pick("Color theme", "রঙের থিম")}
      className={cn(
        "inline-flex shrink-0 items-center rounded-[8px] bg-subtle p-0.5",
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
              "relative inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-[6px] text-xs font-medium transition-colors duration-150 ease-[var(--ease-quiet)]",
              "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus-ring",
              variant === "compact" ? "h-full w-8" : "h-9 px-2.5",
              isActive
                ? "text-brand-ink"
                : "text-fg-muted hover:text-fg-primary",
            )}
          >
            {isActive ? (
              <motion.span
                layoutId={`theme-pill-${indicatorId}`}
                transition={MOTION_EASE.springIndicator}
                aria-hidden="true"
                className="absolute inset-0 rounded-[6px] bg-surface shadow-[var(--shadow-xs)]"
              />
            ) : null}
            <Icon
              className={cn(
                "relative z-10 h-3.5 w-3.5 shrink-0 transition-transform duration-200 ease-[var(--ease-quiet)]",
                isActive ? "scale-105" : "scale-100",
              )}
              aria-hidden={true}
            />
            {variant === "segmented" ? (
              <span className="relative z-10">{label}</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
