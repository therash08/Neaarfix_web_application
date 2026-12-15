"use client";

import * as React from "react";
import { useLanguage } from "@/components/i18n/language-provider";
import { cn } from "@/lib/cn";

export interface BilingualTextProps {
  en: string;
  bn: string;
  as?: "span" | "p" | "h1" | "h2" | "h3" | "h4" | "div";
  className?: string;
}

/**
 * Reusable bilingual text component for NearFix (English + Bengali).
 * Ensures one consistent active-language output with proper `lang="bn"`
 * typography attributes when Bengali is selected.
 */
export function BilingualText({
  en,
  bn,
  as = "span",
  className,
}: BilingualTextProps) {
  const { locale } = useLanguage();
  const isBn = locale === "bn";
  const Comp = as as React.ElementType;

  return (
    <Comp
      lang={isBn ? "bn" : "en"}
      className={cn(isBn && "font-bangla", className)}
    >
      {isBn ? bn : en}
    </Comp>
  );
}
