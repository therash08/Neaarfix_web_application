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
   * How to display English + Bengali when `mode === "both"`:
   * - "inline": single active-language text or compact separator (ideal for compact buttons/nav)
   * - "stacked": English primary + Bengali secondary underneath inside one semantic element (ideal for headings & cards)
   * - "nav": crisp compact two-line nav label (English + subtle Bengali sub-label)
   * - "primary-only": English in 'en'/'both', Bengali in 'bn' (ideal for paragraphs to avoid wall-of-text duplication)
   */
  bothLayout?: "inline" | "stacked" | "nav" | "primary-only";
  className?: string;
  enClassName?: string;
  bnClassName?: string;
}

/**
 * Reusable BilingualText component supporting all 3 NearFix language modes:
 * - 'both' (Default): English primary + readable Bengali secondary
 * - 'en': English only
 * - 'bn': Bengali only with proper Hind Siliguri typography & lang="bn"
 */
export function BilingualText({
  tKey,
  en: enProp,
  bn: bnProp,
  as = "span",
  bothLayout = "primary-only",
  className,
  enClassName,
  bnClassName,
}: BilingualTextProps) {
  const { mode } = useLanguage();
  const pair = tKey ? getTranslationPair(tKey) : null;
  const en = pair?.en ?? enProp ?? "";
  const bn = pair?.bn ?? bnProp ?? "";

  const Comp = as as React.ElementType;

  if (mode === "en") {
    return (
      <Comp
        lang="en"
        className={cn(
          "transition-opacity duration-200",
          className,
          enClassName,
        )}
      >
        {en}
      </Comp>
    );
  }

  if (mode === "bn") {
    return (
      <Comp
        lang="bn"
        className={cn(
          "font-bangla transition-opacity duration-200",
          className,
          bnClassName,
        )}
      >
        {bn}
      </Comp>
    );
  }

  // mode === "both"
  if (bothLayout === "primary-only" || en === bn) {
    return (
      <Comp
        lang="en"
        className={cn("transition-opacity duration-200", className, enClassName)}
      >
        {en}
      </Comp>
    );
  }

  if (bothLayout === "inline") {
    return (
      <Comp className={cn("inline-flex flex-wrap items-baseline gap-x-1.5", className)}>
        <span lang="en" className={enClassName}>
          {en}
        </span>
        <span
          aria-hidden="true"
          className="text-current opacity-40"
        >
          /
        </span>
        <span
          lang="bn"
          className={cn("font-bangla text-[0.92em] opacity-85", bnClassName)}
        >
          {bn}
        </span>
      </Comp>
    );
  }

  if (bothLayout === "nav") {
    return (
      <Comp className={cn("inline-flex flex-col leading-tight", className)}>
        <span lang="en" className={cn("leading-tight", enClassName)}>
          {en}
        </span>
        <span
          lang="bn"
          className={cn(
            "font-bangla text-[10px] font-medium leading-tight opacity-75",
            bnClassName,
          )}
        >
          {bn}
        </span>
      </Comp>
    );
  }

  // bothLayout === "stacked" (default for bilingual headings & service cards)
  return (
    <Comp className={cn("flex flex-col", className)}>
      <span lang="en" className={cn("block", enClassName)}>
        {en}
      </span>
      <span
        lang="bn"
        className={cn(
          "mt-1 block font-bangla text-[0.68em] font-medium leading-snug text-fg-secondary",
          bnClassName,
        )}
      >
        {bn}
      </span>
    </Comp>
  );
}
