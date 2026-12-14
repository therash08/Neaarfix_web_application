"use client";

import * as React from "react";
import { Clock } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import { useLanguage } from "@/components/i18n/language-provider";
import { useTechnicianPortal } from "@/components/technician/technician-portal-context";
import { Badge, Button, Card, Checkbox, LinkButton, useToast } from "@/components/ui";
import type { WorkDaySchedule } from "@/types/technician";

export default function ProviderWorkSchedulePage() {
  const { pick } = useLanguage();
  const { schedule, updateSchedule } = useTechnicianPortal();
  const { toast } = useToast();
  const [draft, setDraft] = React.useState<WorkDaySchedule[]>(schedule);

  const toggleDay = (idx: number) => {
    setDraft((prev) =>
      prev.map((d, i) =>
        i === idx
          ? {
              ...d,
              enabled: !d.enabled,
              morning: !d.enabled ? true : false,
              afternoon: !d.enabled ? true : false,
              evening: false,
            }
          : d,
      ),
    );
  };

  const toggleShift = (
    idx: number,
    shift: "morning" | "afternoon" | "evening",
  ) => {
    setDraft((prev) =>
      prev.map((d, i) => {
        if (i !== idx) return d;
        const next = { ...d, [shift]: !d[shift] };
        next.enabled = next.morning || next.afternoon || next.evening;
        return next;
      }),
    );
  };

  const activeDaysCount = draft.filter((d) => d.enabled).length;
  const activeShiftsCount = draft.reduce(
    (sum, d) =>
      sum + (d.morning ? 1 : 0) + (d.afternoon ? 1 : 0) + (d.evening ? 1 : 0),
    0,
  );

  const handleSave = () => {
    updateSchedule(draft);
    toast({
      title: pick(
        "Weekly Sylhet schedule saved (Demo)",
        "সাপ্তাহিক কাজের সময়সূচি সংরক্ষিত হয়েছে (ডেমো)",
      ),
      description: pick(
        `${activeDaysCount} active days (${activeShiftsCount} shifts) stored in local session.`,
        `${activeDaysCount} দিন (${activeShiftsCount} টি শিফট) সিমুলেটেড সেশনে সংরক্ষিত হয়েছে।`,
      ),
      variant: "success",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 border-b border-border-subtle pb-5 sm:flex-row sm:items-end">
        <div>
          <Badge variant="neutral">
            {activeDaysCount} {pick("days", "দিন")} · {activeShiftsCount}{" "}
            {pick("shifts/week", "শিফট/সপ্তাহ")}
          </Badge>
          <h1 className="mt-2 font-display text-3xl font-medium leading-tight text-fg-primary">
            {pick("Work Schedule", "কাজের সময়সূচি")}
          </h1>
          <p className="mt-1 text-sm text-fg-secondary">
            {pick(
              "Set your weekly Sylhet work windows. You can adjust live dispatch mode under Availability anytime.",
              "সিলেটে আপনার সাপ্তাহিক কাজের সময় নির্ধারণ করুন। যেকোনো সময় প্রাপ্যতা পাতায় পরিবর্তন করতে পারবেন।",
            )}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <LinkButton href="/provider/availability" variant="outline" size="lg" className="h-11">
            {pick("Manage Availability", "প্রাপ্যতা পরিচালনা")}
          </LinkButton>
          <Button size="lg" className="h-11" onClick={handleSave}>
            {pick("Save schedule (Demo)", "সময়সূচি সংরক্ষণ (ডেমো)")}
          </Button>
        </div>
      </div>

      <div className="space-y-3">
        {draft.map((day, idx) => (
          <Card
            key={day.day}
            className={cn(
              "p-4 transition-colors",
              !day.enabled && "bg-subtle/40 opacity-80",
            )}
          >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <Clock
                  size={18}
                  className={day.enabled ? "text-brand" : "text-fg-muted"}
                  aria-hidden={true}
                />
                <div>
                  <p className="text-sm font-semibold text-fg-primary">
                    {pick(day.day, day.dayBn)}
                  </p>
                  <p className="text-xs text-fg-muted">
                    {day.enabled
                      ? pick(
                          "Available for Sylhet assignments",
                          "সিলেটের কাজের জন্য সক্রিয়",
                        )
                      : pick("Off day", "ছুটির দিন")}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Checkbox
                  label={pick("Morning (9–1)", "সকাল (৯–১)")}
                  checked={day.morning}
                  onCheckedChange={() => toggleShift(idx, "morning")}
                />
                <Checkbox
                  label={pick("Afternoon (2–5)", "বিকাল (২–৫)")}
                  checked={day.afternoon}
                  onCheckedChange={() => toggleShift(idx, "afternoon")}
                />
                <Checkbox
                  label={pick("Evening (5–8)", "সন্ধ্যা (৫–৮)")}
                  checked={day.evening}
                  onCheckedChange={() => toggleShift(idx, "evening")}
                />
                <Button
                  variant={day.enabled ? "outline" : "secondary"}
                  size="sm"
                  onClick={() => toggleDay(idx)}
                >
                  {day.enabled
                    ? pick("Set off", "বন্ধ করুন")
                    : pick("Enable day", "চালু করুন")}
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
