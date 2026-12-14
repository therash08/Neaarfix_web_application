"use client";

import * as React from "react";
import { Check } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import { BOOKING_STEPS } from "@/data/mock-booking";

export interface BookingProgressProps {
  currentStep: number;
  maxReachedStep: number;
  onSelectStep?: (stepNumber: number) => void;
}

export function BookingProgress({
  currentStep,
  maxReachedStep,
  onSelectStep,
}: BookingProgressProps) {
  const activeStepMeta =
    BOOKING_STEPS.find((s) => s.number === currentStep) ?? BOOKING_STEPS[0];
  const progressPct = Math.round((currentStep / BOOKING_STEPS.length) * 100);

  return (
    <div aria-label="Booking progress" className="w-full">
      {/* Mobile / Tablet Compact Progress Header */}
      <div className="lg:hidden">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-xs font-medium text-brand-ink">
            Step {currentStep} of {BOOKING_STEPS.length}
          </p>
          <p className="text-sm font-semibold text-fg-primary">
            {activeStepMeta.title}
          </p>
        </div>
        <div
          role="progressbar"
          aria-valuenow={currentStep}
          aria-valuemin={1}
          aria-valuemax={BOOKING_STEPS.length}
          aria-label={`Step ${currentStep} of ${BOOKING_STEPS.length}: ${activeStepMeta.title}`}
          className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted"
        >
          <div
            className="h-full bg-brand transition-[width] duration-200"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Desktop 7-Step Horizontal Rail */}
      <nav aria-label="Booking steps" className="hidden lg:block">
        <ol className="grid grid-cols-7 gap-2">
          {BOOKING_STEPS.map((step) => {
            const isCompleted = step.number < currentStep;
            const isCurrent = step.number === currentStep;
            const isClickable =
              Boolean(onSelectStep) &&
              step.number <= maxReachedStep &&
              step.number < 7 &&
              currentStep < 7;

            const inner = (
              <div
                className={cn(
                  "flex flex-col gap-1.5 border-t-2 pt-3 text-left transition-colors duration-150",
                  isCurrent
                    ? "border-brand"
                    : isCompleted
                      ? "border-brand/50"
                      : "border-border-subtle",
                )}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-medium",
                      isCurrent
                        ? "bg-brand text-on-brand"
                        : isCompleted
                          ? "bg-brand-subtle text-brand-ink"
                          : "bg-subtle text-fg-muted",
                    )}
                  >
                    {isCompleted ? (
                      <Check size={11} weight="bold" aria-hidden={true} />
                    ) : (
                      step.number
                    )}
                  </span>
                  <span
                    className={cn(
                      "truncate text-xs font-medium",
                      isCurrent
                        ? "text-fg-primary"
                        : isCompleted
                          ? "text-fg-secondary"
                          : "text-fg-muted",
                    )}
                  >
                    {step.shortLabel}
                  </span>
                </div>
              </div>
            );

            return (
              <li
                key={step.number}
                aria-current={isCurrent ? "step" : undefined}
              >
                {isClickable ? (
                  <button
                    type="button"
                    onClick={() => onSelectStep?.(step.number)}
                    className="w-full cursor-pointer rounded-[var(--radius-sm)] text-left hover:opacity-85"
                  >
                    {inner}
                  </button>
                ) : (
                  inner
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
}
