"use client";

import * as React from "react";
import { CalendarBlank, CheckCircle, Clock, Info } from "@phosphor-icons/react";
import { Badge } from "@/components/ui";
import { cn } from "@/lib/cn";
import type {
  BookingDateOption,
  BookingDraft,
  SimulatedTimeSlot,
} from "@/types/booking";

export interface StepScheduleProps {
  draft: BookingDraft;
  dates: BookingDateOption[];
  slots: SimulatedTimeSlot[];
  error?: string;
  onChange: (patch: Partial<BookingDraft>) => void;
}

export function StepSchedule({
  draft,
  dates,
  slots,
  error,
  onChange,
}: StepScheduleProps) {
  const selectedDate = dates.find((d) => d.isoDate === draft.selectedDateIso);

  const handleDateChange = (isoDate: string) => {
    onChange({
      selectedDateIso: isoDate,
      selectedSlotId: "",
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-2xl font-medium text-fg-primary sm:text-3xl">
          Choose a convenient date and time
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-fg-secondary">
          Select an upcoming day and two-hour Sylhet arrival window. Simulated
          slot availability updates per day.
        </p>
      </div>

      {/* Date Picker Radio Grid */}
      <fieldset>
        <legend className="flex items-center gap-2 text-sm font-semibold text-fg-primary">
          <CalendarBlank size={16} className="text-brand" aria-hidden={true} />
          <span>1. Preferred date</span>
        </legend>

        <div
          role="radiogroup"
          aria-label="Select preferred date"
          className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-5"
        >
          {dates.map((dateOpt) => {
            const isSelected = dateOpt.isoDate === draft.selectedDateIso;
            return (
              <button
                key={dateOpt.isoDate}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => handleDateChange(dateOpt.isoDate)}
                className={cn(
                  "flex cursor-pointer flex-col items-center rounded-[var(--radius-md)] border px-3 py-3 text-center transition-colors duration-150",
                  isSelected
                    ? "border-brand bg-brand-subtle text-brand-ink"
                    : "border-border-subtle bg-surface text-fg-primary hover:border-border-strong",
                )}
              >
                <span className="text-[11px] font-medium text-fg-muted">
                  {dateOpt.weekdayShort}
                </span>
                <span className="mt-0.5 font-mono text-lg font-semibold leading-tight">
                  {dateOpt.dayNumber}
                </span>
                <span className="text-[11px] text-fg-secondary">
                  {dateOpt.monthShort}
                </span>
                {dateOpt.isFriday ? (
                  <span className="mt-1 text-[10px] font-medium text-warning-fg">
                    Limited
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Time Slot Selector */}
      <fieldset className="border-t border-border-subtle pt-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <legend className="flex items-center gap-2 text-sm font-semibold text-fg-primary">
            <Clock size={16} className="text-brand" aria-hidden={true} />
            <span>
              2. Arrival window
              {selectedDate ? ` · ${selectedDate.fullLabel}` : ""}
            </span>
          </legend>
          <span className="text-xs text-fg-muted">Sylhet local time (BST)</span>
        </div>

        <div
          role="radiogroup"
          aria-label="Select arrival time slot"
          className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2"
        >
          {slots.map((slot) => {
            const isBooked = slot.status === "booked";
            const isSelected = draft.selectedSlotId === slot.id;

            return (
              <button
                key={slot.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                disabled={isBooked}
                onClick={() => onChange({ selectedSlotId: slot.id })}
                className={cn(
                  "flex items-center justify-between gap-3 rounded-[var(--radius-lg)] border p-4 text-left transition-colors duration-150",
                  isBooked
                    ? "cursor-not-allowed border-border-subtle bg-subtle/60 opacity-55"
                    : isSelected
                      ? "cursor-pointer border-brand bg-brand-subtle/40"
                      : "cursor-pointer border-border-subtle bg-surface hover:border-border-strong",
                )}
              >
                <div>
                  <p className="text-sm font-semibold text-fg-primary">
                    {slot.label}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-fg-secondary">
                    {slot.windowRange}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {slot.status === "booked" ? (
                    <Badge variant="neutral">Full</Badge>
                  ) : slot.status === "limited" ? (
                    <Badge variant="warning" dot>
                      Limited
                    </Badge>
                  ) : (
                    <Badge variant="success" dot>
                      Available
                    </Badge>
                  )}
                  {isSelected ? (
                    <CheckCircle
                      size={18}
                      weight="fill"
                      className="text-brand"
                      aria-hidden={true}
                    />
                  ) : null}
                </div>
              </button>
            );
          })}
        </div>

        {error ? (
          <p role="alert" className="mt-3 text-xs text-danger-fg">
            {error}
          </p>
        ) : null}
      </fieldset>

      {/* Friday / Dispatch Note */}
      <div className="flex items-start gap-2.5 rounded-[var(--radius-md)] border border-border-subtle bg-subtle/70 p-4 text-xs leading-relaxed text-fg-secondary">
        <Info
          size={16}
          className="mt-0.5 shrink-0 text-brand"
          aria-hidden={true}
        />
        <p>
          Standard dispatch runs Saturday–Thursday, 8:00 AM – 9:00 PM (limited
          afternoon slots on Fridays). Nearfix will assign a technician and
          confirm arrival timing ahead of your two-hour window.
        </p>
      </div>
    </div>
  );
}
