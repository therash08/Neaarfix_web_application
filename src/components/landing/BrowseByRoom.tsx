"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import { MEDIA_REGISTRY, type MediaAssetKey } from "@/data/media-registry";
import type { TranslationKey } from "@/i18n";
import { cn } from "@/lib/cn";
import type { RoomId } from "@/types/domain";

interface RoomCardDef {
  id: RoomId;
  mediaKey: MediaAssetKey;
  titleKey: TranslationKey;
  hintsEn: string;
  hintsBn: string;
}

const ROOM_CARDS: readonly RoomCardDef[] = [
  {
    id: "kitchen",
    mediaKey: "roomKitchen",
    titleKey: "landing.roomKitchen",
    hintsEn: "Sink · Cleaning · Appliances",
    hintsBn: "সিঙ্ক · ক্লিনিং · যন্ত্রপাতি",
  },
  {
    id: "bathroom",
    mediaKey: "roomBathroom",
    titleKey: "landing.roomBathroom",
    hintsEn: "Plumbing · Shower · Cleaning",
    hintsBn: "প্লাম্বিং · শাওয়ার · ক্লিনিং",
  },
  {
    id: "bedroom",
    mediaKey: "roomBedroom",
    titleKey: "landing.roomBedroom",
    hintsEn: "AC · Fan · Lighting",
    hintsBn: "এসি · ফ্যান · লাইটিং",
  },
  {
    id: "living-room",
    mediaKey: "roomLiving",
    titleKey: "landing.roomLiving",
    hintsEn: "Electrical · Painting · Furniture",
    hintsBn: "বৈদ্যুতিক · রং · আসবাব",
  },
];

/**
 * Phase 1 "Browse by room" section.
 * Desktop: 4 compact horizontal photo cards in one row.
 * Mobile: 2 cards per row with dark bottom overlay and white room labels.
 */
export function BrowseByRoom() {
  const { mode, t } = useLanguage();
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="browse-by-room"
      aria-labelledby="browse-by-room-heading"
      className="border-b border-border-subtle bg-canvas py-10 sm:py-13 lg:py-15"
    >
      <div className="nf-container">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <h2
              id="browse-by-room-heading"
              lang={mode}
              className={cn(
                "nf-h2 text-fg-primary",
                mode === "bn" && "leading-[1.3]",
              )}
            >
              {t("landing.browseByRoomTitle")}
            </h2>
            <p
              lang={mode}
              className={cn(
                "mt-1.5 max-w-[54ch] text-[15px] text-fg-secondary",
                mode === "bn" && "font-bangla",
              )}
            >
              {t("landing.browseByRoomSubtitle")}
            </p>
          </div>

          <Link
            href="/services/rooms"
            lang={mode}
            className={cn(
              "group inline-flex items-center gap-1.5 text-sm font-semibold text-brand-button transition-colors duration-150 hover:text-brand dark:text-brand-ink",
              mode === "bn" && "font-bangla",
            )}
          >
            <span>{t("landing.browseByRoomViewAll")}</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-[180ms] group-hover:translate-x-[3px]"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3.5 sm:gap-5 lg:mt-8 lg:grid-cols-4">
          {ROOM_CARDS.map((room, index) => {
            const media = MEDIA_REGISTRY[room.mediaKey];
            return (
              <motion.div
                key={room.id}
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.35,
                  delay: prefersReduced ? 0 : index * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Link
                  href={`/services?room=${room.id}`}
                  className="group relative block h-[162px] w-full overflow-hidden rounded-[16px] border border-border-subtle bg-subtle shadow-[var(--shadow-xs)] transition-[border-color,box-shadow,transform] duration-[240ms] ease-[var(--ease-quiet)] hover:-translate-y-[3px] hover:border-brand-border hover:shadow-[var(--shadow-md)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring motion-reduce:hover:translate-y-0 sm:h-[192px] lg:h-[214px]"
                >
                  <Image
                    src={media.localPath}
                    alt={mode === "bn" ? media.altBn : media.altEn}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    style={{ objectPosition: media.objectPosition }}
                    className="object-cover transition-transform duration-300 ease-[var(--ease-tactile)] group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E184A]/90 via-[#37307D]/28 to-transparent"
                  />

                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3.5 sm:p-4">
                    <div className="min-w-0">
                      <h3
                        lang={mode}
                        className={cn(
                          "font-display text-[17px] font-semibold leading-snug text-white sm:text-[19px]",
                          mode === "bn" && "leading-[1.3]",
                        )}
                      >
                        {t(room.titleKey)}
                      </h3>
                      <p
                        lang={mode}
                        className={cn(
                          "mt-0.5 truncate text-[11.5px] text-white/85 sm:text-[12px]",
                          mode === "bn" && "font-bangla",
                        )}
                      >
                        {mode === "bn" ? room.hintsBn : room.hintsEn}
                      </p>
                    </div>

                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/18 text-white backdrop-blur-xs transition-transform duration-[180ms] group-hover:translate-x-[3px] group-hover:bg-white/28">
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
