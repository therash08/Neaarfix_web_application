"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { useLanguage } from "@/components/i18n/language-provider";
import { Breadcrumbs, LinkButton } from "@/components/ui";
import {
  CATALOG_ROOMS,
  getRoomMedia,
  type CatalogRoomDefinition,
} from "@/data/catalog/rooms";
import { getServicesForRoom } from "@/data/mock-services";
import { cn } from "@/lib/cn";
import { formatLocalizedNumber } from "@/lib/format";
import type { RoomId } from "@/types/domain";
import { ServiceCard } from "./service-card";

export function RoomBrowserClient({ initialRoomId }: { initialRoomId?: RoomId }) {
  const { mode, pick } = useLanguage();
  const [selectedRoomId, setSelectedRoomId] = React.useState<RoomId>(
    initialRoomId && CATALOG_ROOMS.some((r) => r.id === initialRoomId)
      ? initialRoomId
      : "kitchen",
  );
  const [activeHotspotId, setActiveHotspotId] = React.useState<string | null>(null);

  const activeRoom: CatalogRoomDefinition =
    CATALOG_ROOMS.find((r) => r.id === selectedRoomId) ?? CATALOG_ROOMS[0];
  const activeMedia = getRoomMedia(activeRoom);

  const mappedServices = React.useMemo(
    () => getServicesForRoom(activeRoom.id),
    [activeRoom.id],
  );

  const filteredByHotspot = React.useMemo(() => {
    if (!activeHotspotId) return mappedServices;
    const spot = activeRoom.hotspots.find((h) => h.id === activeHotspotId);
    if (!spot) return mappedServices;
    const narrowed = mappedServices.filter(
      (s) =>
        s.category === spot.categorySlug ||
        (s.secondaryCategories?.includes(spot.categorySlug) ?? false),
    );
    return narrowed.length > 0 ? narrowed : mappedServices;
  }, [mappedServices, activeRoom, activeHotspotId]);

  const selectRoom = (roomId: RoomId) => {
    setSelectedRoomId(roomId);
    setActiveHotspotId(null);
  };

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <Breadcrumbs
        items={[
          { label: pick("Home", "হোম"), href: "/" },
          { label: pick("Services", "সেবাসমূহ"), href: "/services" },
          { label: pick("Services by Room", "ঘর অনুযায়ী সেবা") },
        ]}
      />

      <header className="mt-5 rounded-[var(--radius-xl)] border border-brand-border/60 bg-gradient-to-br from-[#EFF6FF] via-surface to-surface p-6 dark:from-[#0F2442]/60 dark:via-surface sm:p-8">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-wash px-3 py-1 text-xs font-bold text-brand-ink">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <BilingualText
            en={`${CATALOG_ROOMS.length} Household Spaces`}
            bn={`${formatLocalizedNumber(CATALOG_ROOMS.length, "bn")}টি ঘরের অংশ`}
            bothLayout="inline"
          />
        </span>

        <BilingualText
          as="h1"
          en="Explore Services by Room"
          bn="ঘরের প্রতিটি অংশ অনুযায়ী সেবা খুঁজুন"
          bothLayout="stacked"
          className="nf-h1 mt-3 text-fg-primary"
          bnClassName="mt-1 text-xl font-bold text-brand-ink"
        />

        <p className="mt-2.5 max-w-[64ch] text-sm leading-relaxed text-fg-secondary sm:text-base">
          <BilingualText
            en="Select any room or outdoor space in your Sylhet home—from Kitchen and Bathroom to Rooftop, Balcony, and Garage—to inspect real mapped services and interactive room hotspots."
            bn="আপনার বাসার রান্নাঘর, বাথরুম, শোবার ঘর, বারান্দা, ছাদ বা গ্যারেজ বেছে নিন এবং প্রতিটি স্থানের জন্য উপযুক্ত সেবা ও হটস্পট দেখুন।"
          />
        </p>
      </header>

      {/* Interactive 11-Room Selector Tabs */}
      <div
        role="tablist"
        aria-label={pick("Select a home room", "বাসার ঘর নির্বাচন করুন")}
        className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
      >
        {CATALOG_ROOMS.map((room) => {
          const isSelected = room.id === activeRoom.id;
          const count = getServicesForRoom(room.id).length;
          return (
            <button
              key={room.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => selectRoom(room.id)}
              className={cn(
                "flex min-h-14 cursor-pointer flex-col justify-between rounded-[var(--radius-lg)] border p-3 text-left transition-all",
                isSelected
                  ? "border-brand bg-brand-wash/70 shadow-xs ring-2 ring-brand/25"
                  : "border-border-subtle bg-surface hover:border-brand-border",
              )}
            >
              <div className="flex items-center justify-between gap-1">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: room.accentHex }}
                  aria-hidden="true"
                />
                {isSelected ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                ) : (
                  <span className="font-mono text-[11px] text-fg-muted">{count}</span>
                )}
              </div>
              <BilingualText
                as="span"
                en={room.nameEn}
                bn={room.nameBn}
                bothLayout="stacked"
                className="mt-1.5 text-xs font-bold text-fg-primary"
                bnClassName="text-[11px] font-medium text-fg-secondary"
              />
            </button>
          );
        })}
      </div>

      {/* Selected Room Interactive Photography + Keyboard-Accessible Hotspots */}
      <section
        role="tabpanel"
        aria-label={mode === "bn" ? activeRoom.nameBn : activeRoom.nameEn}
        className="mt-8 grid grid-cols-1 gap-6 rounded-[var(--radius-xl)] border border-border-subtle bg-surface p-5 shadow-[var(--shadow-xs)] sm:p-6 lg:grid-cols-12"
      >
        <div className="lg:col-span-7">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-lg)] bg-subtle">
            <Image
              src={activeMedia.localPath}
              alt={mode === "bn" ? activeMedia.altBn : activeMedia.altEn}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"
            />

            {/* Accessible Interactive Hotspot Pins */}
            {activeRoom.hotspots.map((spot, idx) => {
              const isSpotActive = activeHotspotId === spot.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() =>
                    setActiveHotspotId(isSpotActive ? null : spot.id)
                  }
                  aria-pressed={isSpotActive}
                  aria-label={mode === "bn" ? spot.labelBn : spot.labelEn}
                  style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                  className={cn(
                    "absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full border-2 border-white px-2.5 py-1 text-[11px] font-bold shadow-md transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white",
                    isSpotActive
                      ? "scale-110 bg-brand text-white"
                      : "bg-slate-900/80 text-white hover:scale-105 hover:bg-brand",
                  )}
                >
                  <span className="mr-1 font-mono opacity-80">{idx + 1}.</span>
                  <span>{mode === "bn" ? spot.labelBn : spot.labelEn}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <span
              className="inline-block h-1.5 w-10 rounded-full"
              style={{ backgroundColor: activeRoom.accentHex }}
              aria-hidden="true"
            />
            <BilingualText
              as="h2"
              en={activeRoom.nameEn}
              bn={activeRoom.nameBn}
              bothLayout="stacked"
              className="mt-2.5 text-2xl font-extrabold text-fg-primary"
              bnClassName="mt-0.5 text-base font-semibold text-fg-secondary"
            />
            <p className="mt-2.5 text-sm leading-relaxed text-fg-secondary">
              {mode === "bn"
                ? activeRoom.descriptionBn
                : activeRoom.descriptionEn}
            </p>

            {/* Keyboard-Accessible Hotspot Filter Buttons (Mobile & Screen Reader Friendly) */}
            <div className="mt-5">
              <p className="text-xs font-bold uppercase tracking-wider text-fg-muted">
                {pick("Focus area inside this room", "এই ঘরের নির্দিষ্ট অংশ বাছাই করুন")}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setActiveHotspotId(null)}
                  className={cn(
                    "min-h-9 cursor-pointer rounded-full border px-3 text-xs font-semibold transition-colors",
                    activeHotspotId === null
                      ? "border-brand bg-brand text-white"
                      : "border-border-subtle bg-canvas text-fg-secondary hover:border-brand",
                  )}
                >
                  {pick(`All (${mappedServices.length})`, `সকল (${formatLocalizedNumber(mappedServices.length, "bn")})`)}
                </button>
                {activeRoom.hotspots.map((spot) => {
                  const isSpotActive = activeHotspotId === spot.id;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() =>
                        setActiveHotspotId(isSpotActive ? null : spot.id)
                      }
                      className={cn(
                        "min-h-9 cursor-pointer rounded-full border px-3 text-xs font-semibold transition-colors",
                        isSpotActive
                          ? "border-brand bg-brand text-white"
                          : "border-border-subtle bg-canvas text-fg-secondary hover:border-brand",
                      )}
                    >
                      {mode === "bn" ? spot.labelBn : spot.labelEn}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border-subtle pt-4">
            <LinkButton
              href={`/services?room=${activeRoom.id}`}
              variant="primary"
              size="sm"
              rightIcon={<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
            >
              {pick("Open in Marketplace", "মার্কেটপ্লেসে দেখুন")}
            </LinkButton>
            <Link
              href={`/services/category/${activeRoom.primaryCategory}`}
              className="text-xs font-semibold text-brand hover:underline"
            >
              {pick("Primary category", "মূল বিভাগ দেখুন")}
            </Link>
          </div>
        </div>
      </section>

      {/* Mapped Real Catalog Services for Selected Room */}
      <section className="mt-10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <BilingualText
            as="h3"
            en={`${activeRoom.nameEn} Services (${filteredByHotspot.length})`}
            bn={`${activeRoom.nameBn} সেবাসমূহ (${formatLocalizedNumber(filteredByHotspot.length, "bn")}টি)`}
            bothLayout="inline"
            className="text-xl font-extrabold text-fg-primary"
          />
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredByHotspot.map((svc) => (
            <ServiceCard key={svc.id} service={svc} />
          ))}
        </div>
      </section>
    </div>
  );
}
