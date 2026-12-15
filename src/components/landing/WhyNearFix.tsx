"use client";

import * as React from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { MEDIA_REGISTRY } from "@/data/media-registry";
import type { TranslationKey } from "@/i18n";
import { cn } from "@/lib/cn";

const WHY_PHOTO = MEDIA_REGISTRY.featureWhyNearfix;

const WHY_FEATURES: ReadonlyArray<{
  id: string;
  titleKey: TranslationKey;
  descKey: TranslationKey;
}> = [
  {
    id: "discovery",
    titleKey: "landing.whyFeature1Title",
    descKey: "landing.whyFeature1Desc",
  },
  {
    id: "local",
    titleKey: "landing.whyFeature3Title",
    descKey: "landing.whyFeature3Desc",
  },
  {
    id: "languages",
    titleKey: "landing.whyFeature2Title",
    descKey: "landing.whyFeature2Desc",
  },
  {
    id: "booking",
    titleKey: "landing.whyFeature4Title",
    descKey: "landing.whyFeature4Desc",
  },
];

/**
 * Redesign Phase R03 — Compact two-column Why NearFix section.
 * Left: one natural residential photograph. Right: heading + 4 factual supported features.
 */
export function WhyNearFix() {
  const { mode, t } = useLanguage();

  return (
    <AnimatedSection
      id="about"
      className="scroll-mt-20 border-b border-border-subtle bg-canvas py-10 sm:py-14 lg:py-16"
    >
      <div className="nf-container">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Medium-sized Natural Residential Photograph */}
          <div className="lg:col-span-5">
            <div className="relative h-[220px] w-full overflow-hidden rounded-[12px] border border-border-subtle bg-subtle sm:h-[290px] lg:h-[340px]">
              <Image
                src={WHY_PHOTO.localPath}
                alt={mode === "bn" ? WHY_PHOTO.altBn : WHY_PHOTO.altEn}
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 42vw"
                style={{ objectPosition: WHY_PHOTO.objectPosition }}
                className="object-cover"
              />
            </div>
          </div>

          {/* Right: Heading + 4 Concise Factual Features */}
          <div className="lg:col-span-7">
            <h2 lang={mode} className="nf-h2 text-fg-primary">
              {t("landing.whyTitle")}
            </h2>
            <p
              lang={mode}
              className={cn(
                "mt-2 max-w-[54ch] text-sm leading-relaxed text-fg-secondary sm:text-[15px]",
                mode === "bn" && "font-bangla",
              )}
            >
              {t("landing.whySubtitle")}
            </p>

            <ul className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {WHY_FEATURES.map((item) => (
                <li key={item.id} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] border border-brand-border bg-brand-wash text-brand">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.25} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3
                      lang={mode}
                      className={cn(
                        "text-[15px] font-medium text-fg-primary",
                        mode === "bn" && "font-bangla",
                      )}
                    >
                      {t(item.titleKey)}
                    </h3>
                    <p
                      lang={mode}
                      className={cn(
                        "mt-1 text-[13.5px] leading-relaxed text-fg-secondary",
                        mode === "bn" && "font-bangla",
                      )}
                    >
                      {t(item.descKey)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
