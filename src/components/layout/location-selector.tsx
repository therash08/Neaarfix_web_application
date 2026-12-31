"use client";

import * as React from "react";
import { ChevronDown, MapPin } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import { cn } from "@/lib/cn";
import { usePublicShell } from "./public-shell-context";

export interface LocationSelectorProps {
  /** "compact" for desktop navbar, "mobile-inline" for mobile top bar, "full" for drawers. */
  variant?: "compact" | "mobile-inline" | "full";
  className?: string;
}

/**
 * Navbar & Drawer trigger for the unified Urban Company-style LocationPickerModal.
 * Preserves existing compact / mobile-inline / full layouts and displays the active
 * Sylhet neighborhood with zero duplicate location modals.
 */
export function LocationSelector({
  variant = "compact",
  className,
}: LocationSelectorProps) {
  const { mode, pick } = useLanguage();
  const {
    selectedAreaName,
    selectedAreaNameBn,
    locationModalOpen,
    openLocationModal,
  } = usePublicShell();

  const activeName = mode === "bn" ? selectedAreaNameBn : selectedAreaName;
  const triggerText =
    variant === "mobile-inline"
      ? activeName
      : mode === "bn"
        ? `${activeName}, সিলেট`
        : `${activeName}, Sylhet`;

  const isCompact = variant === "compact";
  const isMobileInline = variant === "mobile-inline";

  return (
    <button
      type="button"
      onClick={() => openLocationModal({ onboarding: false })}
      aria-haspopup="dialog"
      aria-expanded={locationModalOpen}
      aria-label={pick(
        `Change Sylhet location, currently ${activeName}`,
        `সিলেটের এলাকা পরিবর্তন করুন, বর্তমানে ${activeName}`,
      )}
      className={cn(
        "group inline-flex shrink-0 cursor-pointer items-center justify-between gap-1.5 text-left transition-[background-color,border-color] duration-150 ease-[var(--ease-quiet)]",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
        isCompact
          ? "h-10 max-w-[205px] rounded-[10px] border border-border-default bg-input px-3 text-[13px] font-medium text-fg-primary hover:border-brand-border hover:bg-soft-purple/55"
          : isMobileInline
            ? "min-h-11 max-w-[165px] rounded-[8px] px-2 text-[13px] font-medium text-fg-primary hover:bg-soft-purple/60"
            : "h-11 w-full rounded-[10px] border border-border-default bg-input px-3.5 text-sm font-medium text-fg-primary hover:border-brand-border hover:bg-soft-purple/55",
        mode === "bn" && "font-bangla",
        className,
      )}
    >
      <span className="flex min-w-0 items-center gap-1.5">
        <MapPin
          className="h-3.5 w-3.5 shrink-0 text-brand"
          aria-hidden="true"
        />
        <span className="truncate">{triggerText}</span>
      </span>
      <ChevronDown
        className={cn(
          "h-3.5 w-3.5 shrink-0 text-fg-muted transition-transform duration-180",
          locationModalOpen && "rotate-180",
        )}
        aria-hidden="true"
      />
    </button>
  );
}
