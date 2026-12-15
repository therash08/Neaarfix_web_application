"use client";

import * as React from "react";
import { BilingualText } from "@/components/i18n/bilingual-text";
import type { TranslationKey } from "@/i18n";
import { cn } from "@/lib/cn";

export interface SectionHeadingProps {
  eyebrowKey?: TranslationKey;
  titleKey: TranslationKey;
  subtitleKey?: TranslationKey;
  align?: "left" | "center";
  action?: React.ReactNode;
  className?: string;
}

export function SectionHeading({
  eyebrowKey,
  titleKey,
  subtitleKey,
  align = "left",
  action,
  className,
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        !isCentered && action && "md:flex-row md:items-end md:justify-between",
        isCentered && "mx-auto max-w-3xl items-center text-center",
        className,
      )}
    >
      <div className={cn("max-w-2xl", isCentered && "mx-auto")}>
        {eyebrowKey ? (
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-brand">
            <BilingualText tKey={eyebrowKey} bothLayout="inline" />
          </p>
        ) : null}

        <BilingualText
          as="h2"
          tKey={titleKey}
          bothLayout="stacked"
          className="nf-h2 mt-2 text-fg-primary"
          bnClassName="mt-1.5 font-display text-lg font-medium leading-snug text-fg-secondary sm:text-xl"
        />

        {subtitleKey ? (
          <p className="mt-3 text-base leading-relaxed text-fg-secondary">
            <BilingualText
              tKey={subtitleKey}
              bothLayout="stacked"
              bnClassName="mt-1 text-sm text-fg-muted"
            />
          </p>
        ) : null}
      </div>

      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
