"use client";

import * as React from "react";
import { Check, Info, MapPin } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import { useLanguage } from "@/components/i18n/language-provider";
import { useTechnicianPortal } from "@/components/technician/technician-portal-context";
import { Badge, Card, EmptyState, SearchField, useToast } from "@/components/ui";
import { DEFAULT_CITY_ID, getAreasByCity, getCityById } from "@/data/mock-areas";

export default function ProviderServiceAreasPage() {
  const { pick } = useLanguage();
  const { profile, toggleActiveZone } = useTechnicianPortal();
  const { toast } = useToast();
  const [query, setQuery] = React.useState("");

  const city = getCityById(DEFAULT_CITY_ID);
  const sylhetAreas = getAreasByCity(DEFAULT_CITY_ID);

  const filteredAreas = sylhetAreas.filter((area) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      area.name.toLowerCase().includes(q) ||
      area.nameBn.toLowerCase().includes(q) ||
      area.postalRange.includes(q)
    );
  });

  const handleToggle = (areaId: string, label: string) => {
    const wasSelected = profile.activeZones.includes(areaId);
    toggleActiveZone(areaId);
    toast({
      title: wasSelected
        ? pick(`Removed ${label}`, `${label} তালিকা থেকে সরানো হয়েছে`)
        : pick(`Added ${label}`, `${label} এলাকায় যুক্ত হয়েছে`),
      description: pick(
        "Updated your preferred Sylhet sample service areas (Demo).",
        "সিলেটের নমুনা সার্ভিস এলাকা আপডেট হয়েছে (ডেমো)।",
      ),
      variant: wasSelected ? "info" : "success",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 border-b border-border-subtle pb-5 sm:flex-row sm:items-end">
        <div>
          <Badge variant="neutral">
            {pick(city.name, city.nameBn)} · {profile.activeZones.length}/
            {sylhetAreas.length} {pick("selected", "টি নির্বাচিত")}
          </Badge>
          <h1 className="mt-2 font-display text-3xl font-medium leading-tight text-fg-primary">
            {pick("Sylhet Service Areas", "সিলেটের সার্ভিস এলাকা")}
          </h1>
          <p className="mt-1 text-sm text-fg-secondary">
            {pick(
              "Choose the Sylhet neighborhoods where you prefer to accept field assignments.",
              "সিলেটের কোন কোন এলাকায় কাজ করতে আগ্রহী তা নির্বাচন করুন।",
            )}
          </p>
        </div>

        <SearchField
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onClear={() => setQuery("")}
          placeholder={pick(
            "Filter Sylhet area (e.g., Zindabazar)...",
            "সিলেটের এলাকা খুঁজুন (যেমন: জিন্দাবাজার)...",
          )}
          className="w-full sm:w-72"
          aria-label={pick("Filter Sylhet areas", "সিলেট এলাকা খুঁজুন")}
        />
      </div>

      {/* Honest Sample Area Disclaimer */}
      <div className="flex items-start gap-3 rounded-[var(--radius-md)] border border-border-subtle bg-subtle/60 p-4 text-xs leading-relaxed text-fg-secondary">
        <Info
          size={18}
          className="mt-0.5 shrink-0 text-role-provider-fg"
          aria-hidden={true}
        />
        <p>
          {pick(
            "Editable Sylhet sample neighborhood options: selecting areas here updates your frontend preference state only and does not claim live city-wide dispatch coverage.",
            "এগুলো সিলেটের পরিবর্তনযোগ্য নমুনা এলাকার তালিকা। এখানে নির্বাচন করলে শুধু ফ্রন্টএন্ড প্রিভিউ পরিবর্তন হয়।",
          )}
        </p>
      </div>

      {filteredAreas.length > 0 ? (
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredAreas.map((area) => {
            const active = profile.activeZones.includes(area.id);
            return (
              <Card
                key={area.id}
                className={cn(
                  "p-4 transition-colors",
                  active
                    ? "border-brand bg-brand-subtle/35"
                    : "border-border-default bg-surface",
                )}
              >
                <button
                  type="button"
                  role="switch"
                  aria-checked={active}
                  onClick={() =>
                    handleToggle(area.id, pick(area.name, area.nameBn))
                  }
                  className="flex w-full cursor-pointer items-start justify-between gap-3 text-left"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <MapPin
                        size={15}
                        className={active ? "text-brand" : "text-fg-muted"}
                        aria-hidden={true}
                      />
                      <span className="text-sm font-semibold text-fg-primary">
                        {pick(area.name, area.nameBn)}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-xs text-fg-muted">
                      {pick(area.city, area.cityBn)} · {area.postalRange} ·{" "}
                      {pick("Sample option", "নমুনা এলাকা")}
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className={cn(
                      "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border",
                      active
                        ? "border-brand bg-brand text-on-brand"
                        : "border-border-default bg-subtle text-transparent",
                    )}
                  >
                    <Check size={14} weight="bold" />
                  </span>
                </button>
              </Card>
            );
          })}
        </div>
      ) : (
        <EmptyState
          icon={<MapPin size={22} aria-hidden={true} />}
          title={pick("No matching Sylhet area", "কোনো এলাকা পাওয়া যায়নি")}
          description={pick(
            "Clear your filter to view all sample Sylhet neighborhoods.",
            "সব নমুনা এলাকা দেখতে অনুসন্ধান মুছুন।",
          )}
        />
      )}
    </div>
  );
}
