"use client";

import * as React from "react";
import { useLanguage } from "@/components/i18n/language-provider";
import { getTranslationPair, type TranslationKey } from "@/i18n";
import { cn } from "@/lib/cn";

export interface BilingualTextProps {
  /** Optional typed translation key from centralized dictionary */
  tKey?: TranslationKey;
  /** Direct English string (used when tKey is omitted) */
  en?: string;
  /** Direct Bengali string (used when tKey is omitted) */
  bn?: string;
  as?: "span" | "p" | "h1" | "h2" | "h3" | "h4" | "div";
  /**
   * Deprecated legacy prop retained for API compatibility.
   * R02 displays strictly one active language at a time ('en' or 'bn').
   */
  bothLayout?: "inline" | "stacked" | "nav" | "primary-only";
  className?: string;
  enClassName?: string;
  /** Deprecated subordinate Bengali class from legacy mixed mode (ignored in single-language display). */
  bnClassName?: string;
}

const HEADING_TAGS = new Set(["h1", "h2", "h3", "h4"]);

/**
 * Single-language translation presenter for NearFix ('en' or 'bn').
 * Renders strictly the selected language directly without hidden duplicates.
 */
export function BilingualText({
  tKey,
  en: enProp,
  bn: bnProp,
  as = "span",
  className,
  enClassName,
}: BilingualTextProps) {
  const { mode } = useLanguage();
  const pair = tKey ? getTranslationPair(tKey) : null;
  const en = pair?.en ?? enProp ?? "";
  const bn = pair?.bn ?? bnProp ?? "";

  const Comp = as as React.ElementType;

  if (mode === "bn") {
    const isHeading = HEADING_TAGS.has(as);
    return (
      <Comp
        lang="bn"
        className={cn(
          !isHeading && "font-bangla",
          className,
        )}
      >
        {bn}
      </Comp>
    );
  }

  return (
    <Comp lang="en" className={cn(className, enClassName)}>
      {en}
    </Comp>
  );
}
