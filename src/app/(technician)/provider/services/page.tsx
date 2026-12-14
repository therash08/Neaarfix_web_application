"use client";

import * as React from "react";
import { Briefcase, Check } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import { useLanguage } from "@/components/i18n/language-provider";
import { useTechnicianPortal } from "@/components/technician/technician-portal-context";
import {
  Badge,
  Card,
  EmptyState,
  LinkButton,
  SearchField,
  Select,
  useToast,
} from "@/components/ui";
import {
  MOCK_SAMPLE_SERVICES,
  MOCK_SERVICE_CATEGORIES,
} from "@/data/mock-services";
import { formatBDTRange } from "@/lib/format";

export default function ProviderMyServicesPage() {
  const { pick } = useLanguage();
  const { profile, toggleOfferedService } = useTechnicianPortal();
  const { toast } = useToast();
  const [categoryFilter, setCategoryFilter] = React.useState("all");
  const [query, setQuery] = React.useState("");

  const filteredServices = MOCK_SAMPLE_SERVICES.filter((svc) => {
    const matchesCat =
      categoryFilter === "all" || svc.category === categoryFilter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      svc.title.toLowerCase().includes(q) ||
      svc.titleBn.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const handleToggle = (serviceId: string, title: string) => {
    const exists = profile.offeredServiceIds.includes(serviceId);
    toggleOfferedService(serviceId);
    toast({
      title: exists
        ? pick(`Disabled: ${title}`, `সার্ভিস বন্ধ করা হয়েছে: ${title}`)
        : pick(`Enabled: ${title}`, `সার্ভিস সক্রিয় হয়েছে: ${title}`),
      description: pick(
        "Updated your active Nearfix service catalog (Demo).",
        "আপনার সক্রিয় সার্ভিস তালিকা আপডেট হয়েছে (ডেমো)।",
      ),
      variant: exists ? "info" : "success",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 border-b border-border-subtle pb-5 sm:flex-row sm:items-end">
        <div>
          <Badge variant="brand">
            {profile.offeredServiceIds.length} {pick("services enabled", "টি সার্ভিস সক্রিয়")}
          </Badge>
          <h1 className="mt-2 font-display text-3xl font-medium leading-tight text-fg-primary">
            {pick("My Services", "আমার সার্ভিসসমূহ")}
          </h1>
          <p className="mt-1 text-sm text-fg-secondary">
            {pick(
              "Enable the Nearfix services you are equipped and qualified to perform in Sylhet.",
              "সিলেটে যে সার্ভিসগুলো দিতে আপনি দক্ষ ও সরঞ্জামসমৃদ্ধ তা চালু রাখুন।",
            )}
          </p>
        </div>

        <LinkButton href="/provider/pricing" size="lg" className="h-11">
          {pick("Manage pricing", "মূল্য তালিকা দেখুন")}
        </LinkButton>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <SearchField
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onClear={() => setQuery("")}
          placeholder={pick("Search Nearfix services...", "সার্ভিস খুঁজুন...")}
          className="flex-1"
          aria-label={pick("Search services", "সার্ভিস খুঁজুন")}
        />
        <div className="w-full sm:w-64">
          <Select
            aria-label={pick("Filter by category", "ক্যাটাগরি ফিল্টার")}
            value={categoryFilter}
            onValueChange={setCategoryFilter}
            options={[
              {
                value: "all",
                label: pick("All 8 categories", "সব ৮টি ক্যাটাগরি"),
              },
              ...MOCK_SERVICE_CATEGORIES.map((cat) => ({
                value: cat.slug,
                label: pick(cat.name, cat.nameBn),
              })),
            ]}
          />
        </div>
      </div>

      {filteredServices.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredServices.map((svc) => {
            const enabled = profile.offeredServiceIds.includes(svc.id);
            const title = pick(svc.title, svc.titleBn);
            const category = MOCK_SERVICE_CATEGORIES.find(
              (c) => c.slug === svc.category,
            );
            return (
              <Card
                key={svc.id}
                className={cn(
                  "p-4 transition-colors",
                  enabled
                    ? "border-brand bg-brand-subtle/30"
                    : "border-border-default bg-surface",
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-[11px] font-semibold tracking-wide text-fg-muted uppercase">
                      {category
                        ? pick(category.name, category.nameBn)
                        : svc.category}
                    </span>
                    <h2 className="mt-1 text-base font-semibold text-fg-primary">
                      {title}
                    </h2>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-fg-secondary">
                      {svc.summary}
                    </p>
                    <p className="mt-2 font-mono text-xs text-fg-muted">
                      {pick("Platform sample:", "প্ল্যাটফর্ম নমুনা:")}{" "}
                      {formatBDTRange(svc.estimatedMinBDT, svc.estimatedMaxBDT)}{" "}
                      · ~{svc.durationMinutes} {pick("mins", "মিনিট")}
                    </p>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={enabled}
                    aria-label={title}
                    onClick={() => handleToggle(svc.id, title)}
                    className={cn(
                      "inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-[var(--radius-md)] border px-3 text-xs font-semibold transition-colors",
                      enabled
                        ? "border-brand bg-brand text-on-brand"
                        : "border-border-default bg-subtle text-fg-secondary hover:text-fg-primary",
                    )}
                  >
                    {enabled ? <Check size={14} weight="bold" aria-hidden={true} /> : null}
                    <span>
                      {enabled
                        ? pick("Offered", "সক্রিয়")
                        : pick("Add", "যুক্ত করুন")}
                    </span>
                  </button>
                </div>
              </Card>
            );
          })}
        </div>
      ) : (
        <EmptyState
          icon={<Briefcase size={22} aria-hidden={true} />}
          title={pick("No matching services", "কোনো সার্ভিস মেলেনি")}
          description={pick(
            "Reset filters to browse all 8 Nearfix service categories.",
            "সব সার্ভিস দেখতে ফিল্টার রিসেট করুন।",
          )}
        />
      )}
    </div>
  );
}
