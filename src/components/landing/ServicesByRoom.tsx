"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { useLanguage } from "@/components/i18n/language-provider";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { LocalizedPrice } from "@/components/shared/localized-price";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ServiceImage } from "@/components/shared/ServiceImage";
import {
  ROOM_DISCOVERY_ITEMS,
  type RoomId,
} from "@/data/landing-config";
import { getServiceBySlug } from "@/data/mock-services";
import type { TranslationKey } from "@/i18n";
import { cn } from "@/lib/cn";
import type { ServiceItem } from "@/types/domain";

const ROOM_TITLE_KEYS: Partial<Record<RoomId, TranslationKey>> = {
  kitchen: "landing.roomKitchen",
  bathroom: "landing.roomBathroom",
  bedroom: "landing.roomBedroom",
  "living-room": "landing.roomLiving",
  balcony: "landing.roomBalcony",
  "entire-home": "landing.roomEntireHome",
};

/**
 * Step 9 — Bento-style real residential room discovery mapped to real existing services.
 * Selecting a room updates the accessible companion service strip right beneath the Bento grid.
 */
export function ServicesByRoom() {
  const { mode, t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [selectedRoomId, setSelectedRoomId] = React.useState<RoomId>("kitchen");

  const activeRoom = React.useMemo(
    () =>
      ROOM_DISCOVERY_ITEMS.find((r) => r.id === selectedRoomId) ??
      ROOM_DISCOVERY_ITEMS[0],
    [selectedRoomId],
  );

  const activeServices = React.useMemo(
    () =>
      activeRoom.serviceSlugs
        .map((slug) => getServiceBySlug(slug))
        .filter((item): item is ServiceItem => Boolean(item)),
    [activeRoom],
  );

  return (
    <AnimatedSection
      id="services-by-room"
      className="border-b border-border-subtle bg-surface py-16 sm:py-20"
    >
      <div className="nf-container">
        <SectionHeading
          eyebrowKey="landing.roomsEyebrow"
          titleKey="landing.roomsTitle"
          subtitleKey="landing.roomsSubtitle"
          action={
            <Link
              href="/services/rooms"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-[var(--radius-md)] border border-border-default bg-surface px-4 text-sm font-semibold text-fg-primary transition-colors hover:border-brand-border hover:bg-brand-wash hover:text-brand"
            >
              <BilingualText
                en="Browse all 11 rooms"
                bn="সকল ১১টি ঘর দেখুন"
                bothLayout="inline"
              />
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />

        {/* Bento Photography Grid */}
        <div
          role="tablist"
          aria-label={t("landing.roomsTitle")}
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12"
        >
          {ROOM_DISCOVERY_ITEMS.map((room) => {
            const isSelected = room.id === selectedRoomId;
            const titleKey = ROOM_TITLE_KEYS[room.id] ?? "landing.roomEntireHome";

            return (
              <button
                key={room.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="room-services-panel"
                onClick={() => setSelectedRoomId(room.id)}
                className={cn(
                  "group relative flex cursor-pointer flex-col justify-end overflow-hidden rounded-[var(--radius-xl)] border text-left transition-all duration-300",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
                  room.bentoSpanClass,
                  isSelected
                    ? "border-brand ring-2 ring-brand/35 shadow-[var(--shadow-lg)]"
                    : "border-border-subtle/80 shadow-[var(--shadow-sm)] hover:border-brand-border hover:shadow-[var(--shadow-md)]",
                )}
              >
                <ServiceImage
                  assetKey={room.mediaKey}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 45vw"
                  className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />

                {/* Readable bottom gradient overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-slate-950/5"
                />

                {/* Active indicator badge */}
                <div className="absolute right-3.5 top-3.5">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 rounded-[var(--radius-sm)] px-2.5 py-1 text-[11px] font-semibold backdrop-blur-xs transition-colors",
                      isSelected
                        ? "bg-brand text-white"
                        : "bg-slate-950/55 text-white/90 group-hover:bg-brand/90",
                    )}
                  >
                    {isSelected ? (
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>
                      {mode === "bn"
                        ? `${room.serviceSlugs.length}টি সেবা`
                        : `${room.serviceSlugs.length} services`}
                    </span>
                  </span>
                </div>

                {/* Room Label */}
                <div className="relative z-10 p-4 sm:p-5">
                  <span
                    className="mb-2 block h-1 w-8 rounded-full"
                    style={{ backgroundColor: room.accentHex }}
                    aria-hidden="true"
                  />
                  <BilingualText
                    as="span"
                    tKey={titleKey}
                    bothLayout="stacked"
                    className="block text-lg font-bold text-white sm:text-xl"
                    bnClassName="mt-0.5 text-sm font-medium text-slate-200"
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Matching Services Panel for Selected Room */}
        <motion.div
          key={activeRoom.id}
          id="room-services-panel"
          role="tabpanel"
          initial={prefersReduced ? false : { opacity: 0.85, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 rounded-[var(--radius-xl)] border border-border-subtle bg-canvas p-5 sm:p-6"
        >
          <div className="flex flex-col justify-between gap-3 border-b border-border-subtle pb-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <span
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: activeRoom.accentHex }}
                aria-hidden="true"
              />
              <div>
                <p className="text-xs font-semibold text-fg-muted">
                  {t("landing.roomSelectedServicesTitle")}
                </p>
                <BilingualText
                  as="h3"
                  tKey={ROOM_TITLE_KEYS[activeRoom.id] ?? "landing.roomEntireHome"}
                  bothLayout="inline"
                  className="text-lg font-bold text-fg-primary"
                />
              </div>
            </div>

            <Link
              href={`/services/category/${activeRoom.primaryCategory}`}
              className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
            >
              <BilingualText
                tKey="landing.roomExploreCategory"
                bothLayout="inline"
              />
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {activeServices.map((service) => (
              <Link
                key={service.id}
                href={`/services/${service.slug}`}
                className="group flex flex-col justify-between rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand hover:shadow-[var(--shadow-sm)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                <div>
                  <BilingualText
                    as="h4"
                    en={service.title}
                    bn={service.titleBn}
                    bothLayout="stacked"
                    className="text-sm font-bold text-fg-primary group-hover:text-brand"
                    bnClassName="mt-0.5 text-xs font-medium text-fg-secondary"
                  />
                </div>
                <div className="mt-3 flex items-end justify-between gap-2 pt-2">
                  <LocalizedPrice
                    pricingModel={service.pricingModel}
                    minBDT={service.estimatedMinBDT}
                    maxBDT={service.estimatedMaxBDT}
                  />
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-fg-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
