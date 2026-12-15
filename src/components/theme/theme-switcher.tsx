"use client";

import * as React from "react";
import { Monitor, Moon, Sun } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import { useTheme, type ThemeMode } from "./theme-provider";

interface ThemeOption {
  value: ThemeMode;
  label: string;
  Icon: React.ComponentType<{ size?: number; weight?: "regular" | "bold" | "fill"; "aria-hidden"?: boolean }>;
}

const THEME_OPTIONS: ThemeOption[] = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
  { value: "system", label: "System", Icon: Monitor },
];

export interface ThemeSwitcherProps {
  variant?: "segmented" | "compact";
  className?: string;
}

export function ThemeSwitcher({
  variant = "segmented",
  className,
}: ThemeSwitcherProps) {
  const { theme, mounted, setTheme } = useTheme();
  const activeMode: ThemeMode = mounted ? theme : "system";

  return (
    <div
      role="radiogroup"
      aria-label="Color theme"
      className={cn(
        "inline-flex items-center rounded-[var(--radius-md)] border border-border-default bg-subtle p-0.5",
        className,
      )}
    >
      {THEME_OPTIONS.map(({ value, label, Icon }) => {
        const isActive = activeMode === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={isActive}
            aria-label={variant === "compact" ? `${label} theme` : undefined}
            title={`${label} theme`}
            onClick={() => setTheme(value)}
            className={cn(
              "inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-[var(--radius-sm)] text-xs font-medium transition-[background-color,color,transform,box-shadow] duration-[160ms] ease-[var(--ease-tactile)] active:scale-95",
              variant === "compact" ? "h-7 w-7" : "h-7 px-2.5",
              isActive
                ? "bg-surface text-fg-primary shadow-[var(--shadow-xs)]"
                : "text-fg-muted hover:text-fg-primary",
            )}
          >
            <Icon
              size={15}
              weight={isActive ? "bold" : "regular"}
              aria-hidden={true}
            />
            {variant === "segmented" ? <span>{label}</span> : null}
          </button>
        );
      })}
    </div>
  );
}
