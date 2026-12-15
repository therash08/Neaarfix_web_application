"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Check, Info, MapPin, Search } from "lucide-react";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { useLanguage } from "@/components/i18n/language-provider";
import { usePublicShell } from "@/components/layout/public-shell-context";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ServiceImage } from "@/components/shared/ServiceImage";
import { buttonClasses } from "@/components/ui";
import { DEFAULT_CITY_ID, getAreasByCity } from "@/data/mock-areas";
import { cn } from "@/lib/cn";

/**
 * Step 13 — Sylhet City Location Discovery Panel.
 * Uses existing bilingual Sylhet neighborhood data and stays ready for Phase 06 expansion.
 * Does not fabricate live provider pins or claim full-city guaranteed availability.
 */
export function SylhetCoverage() {
  const { mode, t } = useLanguage();
  const { selectedAreaId, setSelectedAreaId } = usePublicShell();
  const [areaFilter, setAreaFilter] = React.useState("");

  const areas = React.useMemo(() => getAreasByCity(DEFAULT_CITY_ID), []);

  const filteredAreas = React.useMemo(() => {
    const q = areaFilter.trim().toLowerCase();
    if (!q) return areas;
    return areas.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.nameBn.toLowerCase().includes(q),
    );
  }, [areas, areaFilter]);

  const activeArea =
    areas.find((a) => a.id === selectedAreaId) ?? areas[0];

  return (
    <AnimatedSection
      id="sylhet-coverage"
      className="border-b border-border-subtle bg-surface py-16 sm:py-20"
    >
      <div className="nf-container">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left: Authentic Sylhet Landscape Photograph */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[var(--radius-xl)] border border-border-subtle bg-subtle shadow-[var(--shadow-md)]">
              <div className="relative aspect-[4/3] w-full">
                <ServiceImage
                  assetKey="featureSylhet"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/80 to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 text-white">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-sky-300" aria-hidden="true" />
                    <BilingualText
                      tKey="locations.sylhetCity"
                      bothLayout="inline"
                      className="text-sm font-semibold"
                    />
                  </div>
                  <span className="rounded-[var(--radius-sm)] bg-white/15 px-2.5 py-1 text-xs font-medium backdrop-blur-xs">
                    {mode === "bn" ? activeArea.nameBn : activeArea.name}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Searchable Sylhet Neighborhood Discovery Panel */}
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrowKey="landing.sylhetEyebrow"
              titleKey="landing.sylhetTitle"
              subtitleKey="landing.sylhetSubtitle"
            />

            {/* Area Filter Input */}
            <div className="relative mt-6 max-w-md">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-muted"
                aria-hidden="true"
              />
              <input
                type="text"
                value={areaFilter}
                onChange={(e) => setAreaFilter(e.target.value)}
                placeholder={t("landing.sylhetSearchPlaceholder")}
                aria-label={t("landing.sylhetSearchPlaceholder")}
                className="min-h-11 w-full rounded-[var(--radius-md)] border border-border-default bg-canvas pl-10 pr-4 text-sm text-fg-primary placeholder:text-fg-muted focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
              />
            </div>

            {/* Bilingual Area Buttons */}
            <div className="mt-4 flex flex-wrap gap-2">
              {filteredAreas.map((area) => {
                const isSelected = area.id === selectedAreaId;
                return (
                  <button
                    key={area.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedAreaId(area.id)}
                    className={cn(
                      "inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-[var(--radius-md)] border px-3.5 py-2 text-sm font-medium transition-all duration-200",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring",
                      isSelected
                        ? "border-brand bg-brand-wash font-semibold text-brand-ink shadow-[var(--shadow-xs)]"
                        : "border-border-subtle bg-canvas text-fg-secondary hover:border-brand-border hover:text-fg-primary",
                    )}
                  >
                    {isSelected ? (
                      <Check className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                    ) : (
                      <MapPin className="h-3.5 w-3.5 text-fg-muted" aria-hidden="true" />
                    )}
                    <span>
                      {mode === "bn"
                        ? area.nameBn
                        : mode === "en"
                          ? area.name
                          : `${area.name} · ${area.nameBn}`}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 flex flex-col items-start justify-between gap-4 border-t border-border-subtle pt-5 sm:flex-row sm:items-center">
              <p className="flex max-w-md items-start gap-2 text-xs leading-relaxed text-fg-muted">
                <Info
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand"
                  aria-hidden="true"
                />
                <BilingualText
                  tKey="landing.sylhetSampleNotice"
                  bothLayout="inline"
                />
              </p>

              <Link
                href={`/services?area=${selectedAreaId}`}
                className={buttonClasses({ size: "md", className: "min-h-11 shrink-0" })}
              >
                <BilingualText
                  tKey="landing.sylhetExploreInArea"
                  bothLayout="inline"
                />
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
