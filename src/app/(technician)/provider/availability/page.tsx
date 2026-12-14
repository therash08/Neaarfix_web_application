"use client";

import * as React from "react";
import { CheckCircle, Clock, PauseCircle, SlidersHorizontal } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import { useLanguage } from "@/components/i18n/language-provider";
import { useTechnicianPortal } from "@/components/technician/technician-portal-context";
import {
  Badge,
  Button,
  Card,
  Checkbox,
  LinkButton,
  Select,
  useToast,
} from "@/components/ui";
import type { ProviderAvailabilityMode } from "@/types/technician";

export default function ProviderAvailabilityPage() {
  const { pick } = useLanguage();
  const { profile, schedule, updateAvailability } = useTechnicianPortal();
  const { toast } = useToast();

  const [mode, setMode] = React.useState<ProviderAvailabilityMode>(
    profile.availabilityMode,
  );
  const [maxDaily, setMaxDaily] = React.useState(
    String(profile.maxDailyJobs),
  );
  const [sameDay, setSameDay] = React.useState(profile.sameDayRequests);
  const [emergency, setEmergency] = React.useState(profile.emergencySlots);

  const activeDays = schedule.filter((d) => d.enabled);

  const modes: Array<{
    value: ProviderAvailabilityMode;
    title: string;
    titleBn: string;
    desc: string;
    descBn: string;
    Icon: React.ComponentType<{ size?: number; className?: string; "aria-hidden"?: boolean }>;
  }> = [
    {
      value: "available",
      title: "Available for Sylhet assignments",
      titleBn: "সিলেটের নতুন কাজের জন্য প্রস্তুত",
      desc: "Receive new requests matching your selected Sylhet neighborhoods and schedule shifts.",
      descBn:
        "আপনার নির্বাচিত সিলেট এলাকা ও সময়সূচি অনুযায়ী নতুন কাজের অনুরোধ পাবেন।",
      Icon: CheckCircle,
    },
    {
      value: "busy",
      title: "Busy — finish active jobs only",
      titleBn: "ব্যস্ত — শুধু চলমান কাজ শেষ করবেন",
      desc: "Keep existing accepted appointments open while pausing new same-day dispatch.",
      descBn: "গৃহীত কাজগুলো চলবে, তবে আজকের নতুন অনুরোধ সাময়িকভাবে বন্ধ থাকবে।",
      Icon: Clock,
    },
    {
      value: "time-off",
      title: "Time off / Paused",
      titleBn: "ছুটি / সাময়িক বিরতি",
      desc: "Switch Off Duty across Sylhet until you turn availability back on.",
      descBn: "আপনি পুনরায় চালু না করা পর্যন্ত সব নতুন অনুরোধ বন্ধ থাকবে।",
      Icon: PauseCircle,
    },
  ];

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    updateAvailability({
      availabilityMode: mode,
      maxDailyJobs: Number(maxDaily) || 4,
      sameDayRequests: sameDay,
      emergencySlots: emergency,
    });
    toast({
      title: pick(
        "Availability preferences updated (Demo)",
        "প্রাপ্যতা সেটিংস আপডেট হয়েছে (ডেমো)",
      ),
      variant: "success",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 border-b border-border-subtle pb-5 sm:flex-row sm:items-end">
        <div>
          <Badge variant={mode === "available" ? "success" : "warning"} dot>
            {mode === "available"
              ? pick("Open for Sylhet dispatch", "সিলেট ডিসপ্যাচের জন্য প্রস্তুত")
              : mode === "busy"
                ? pick("Busy · Active jobs only", "ব্যস্ত · চলমান কাজ")
                : pick("Paused / Time off", "বিরতিতে")}
          </Badge>
          <h1 className="mt-2 font-display text-3xl font-medium leading-tight text-fg-primary">
            {pick("Availability", "প্রাপ্যতা")}
          </h1>
          <p className="mt-1 text-sm text-fg-secondary">
            {pick(
              "Control real-time duty status, daily job cap, and same-day request preferences (prototype state).",
              "তাৎক্ষণিক কাজের অবস্থা, দৈনিক কাজের সংখ্যা ও একই দিনের অনুরোধ নিয়ন্ত্রণ করুন।",
            )}
          </p>
        </div>

        <LinkButton href="/provider/schedule" variant="outline" size="lg" className="h-11">
          {pick("Edit weekly hours", "সাপ্তাহিক সময়সূচি")}
        </LinkButton>
      </div>

      <form onSubmit={handleSave} className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <h2 className="text-sm font-semibold text-fg-primary">
            {pick("Current field status", "বর্তমান ফিল্ড অবস্থা")}
          </h2>

          {modes.map((item) => {
            const selected = mode === item.value;
            const Icon = item.Icon;
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => setMode(item.value)}
                aria-pressed={selected}
                className={cn(
                  "flex w-full cursor-pointer items-start gap-3.5 rounded-[var(--radius-lg)] border p-4 text-left transition-colors",
                  selected
                    ? "border-brand bg-brand-subtle/40"
                    : "border-border-default bg-surface hover:bg-subtle/60",
                )}
              >
                <Icon
                  size={22}
                  className={cn(
                    "mt-0.5 shrink-0",
                    selected ? "text-brand-ink" : "text-fg-muted",
                  )}
                  aria-hidden={true}
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-fg-primary">
                    {pick(item.title, item.titleBn)}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-fg-secondary">
                    {pick(item.desc, item.descBn)}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="space-y-5 lg:col-span-5">
          <Card className="space-y-5 p-5">
            <div className="flex items-center gap-2">
              <SlidersHorizontal
                size={18}
                className="text-role-provider-fg"
                aria-hidden={true}
              />
              <h2 className="text-sm font-semibold text-fg-primary">
                {pick("Daily capacity & dispatch rules", "দৈনিক কাজের সীমা")}
              </h2>
            </div>

            <Select
              label={pick(
                "Maximum jobs per day",
                "প্রতিদিন সর্বোচ্চ কাজের সংখ্যা",
              )}
              value={maxDaily}
              onValueChange={setMaxDaily}
              options={[
                { value: "2", label: pick("2 jobs / day (Light)", "২টি কাজ / দিন") },
                { value: "3", label: pick("3 jobs / day (Balanced)", "৩টি কাজ / দিন") },
                { value: "4", label: pick("4 jobs / day (Standard)", "৪টি কাজ / দিন") },
                { value: "5", label: pick("5 jobs / day (High)", "৫টি কাজ / দিন") },
                { value: "6", label: pick("6 jobs / day (Max)", "৬টি কাজ / দিন") },
              ]}
            />

            <div className="space-y-3 border-t border-border-subtle pt-4">
              <Checkbox
                label={pick(
                  "Accept same-day Sylhet requests (within 3 hours)",
                  "একই দিনে সিলেটের জরুরি অনুরোধ গ্রহণ করবেন",
                )}
                checked={sameDay}
                onCheckedChange={(v) => setSameDay(Boolean(v))}
              />
              <Checkbox
                label={pick(
                  "Open for evening urgent inspection window (6–8 PM)",
                  "সন্ধ্যা ৬–৮ টার জরুরি পরিদর্শন স্লট খোলা রাখুন",
                )}
                checked={emergency}
                onCheckedChange={(v) => setEmergency(Boolean(v))}
              />
            </div>

            <div className="border-t border-border-subtle pt-4 text-xs text-fg-secondary">
              <p className="font-medium text-fg-primary">
                {pick("Active schedule summary:", "সক্রিয় সপ্তাহ:")}{" "}
                {activeDays.map((d) => pick(d.shortDay, d.shortDayBn)).join(", ")}
              </p>
            </div>

            <Button type="submit" size="lg" className="h-12 w-full">
              {pick("Save availability (Demo)", "প্রাপ্যতা সংরক্ষণ (ডেমো)")}
            </Button>
          </Card>
        </div>
      </form>
    </div>
  );
}
