import * as React from "react";
import { Check, Clock, X } from "@phosphor-icons/react/dist/ssr";
import { cn } from "@/lib/cn";
import type { BookingTimelineEvent } from "@/types/dashboard";

export function BookingTimeline({
  events,
}: {
  events: BookingTimelineEvent[];
}) {
  return (
    <ol aria-label="Booking progress timeline" className="space-y-0">
      {events.map((event, idx) => {
        const isLast = idx === events.length - 1;

        return (
          <li key={event.id} className="relative flex gap-4 pb-6 last:pb-0">
            {/* Vertical connector line */}
            {!isLast ? (
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-6 left-[11px] h-[calc(100%-1.25rem)] w-px",
                  event.state === "completed"
                    ? "bg-brand/45"
                    : "bg-border-subtle",
                )}
              />
            ) : null}

            {/* Node indicator */}
            <span
              aria-hidden="true"
              className={cn(
                "relative z-10 mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs",
                event.state === "completed" &&
                  "border-brand bg-brand text-on-brand",
                event.state === "current" &&
                  "border-brand bg-brand-subtle text-brand-ink",
                event.state === "upcoming" &&
                  "border-border-default bg-surface text-fg-muted",
                event.state === "cancelled" &&
                  "border-danger-solid bg-danger-bg text-danger-fg",
              )}
            >
              {event.state === "completed" ? (
                <Check size={12} weight="bold" aria-hidden={true} />
              ) : event.state === "cancelled" ? (
                <X size={12} weight="bold" aria-hidden={true} />
              ) : (
                <Clock size={12} aria-hidden={true} />
              )}
            </span>

            {/* Content */}
            <div className="min-w-0 flex-1 pt-0.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p
                  className={cn(
                    "text-sm font-medium",
                    event.state === "upcoming"
                      ? "text-fg-muted"
                      : "text-fg-primary",
                  )}
                >
                  {event.label}
                </p>
                <span className="font-mono text-[11px] text-fg-muted">
                  {event.timestamp}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-fg-secondary">
                {event.description}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
