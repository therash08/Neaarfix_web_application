"use client";

import * as React from "react";
import {
  CheckCircle,
  CreditCard,
  DeviceMobile,
  Money,
  ShieldCheck,
} from "@phosphor-icons/react";
import { Badge, Checkbox } from "@/components/ui";
import { cn } from "@/lib/cn";
import { PAYMENT_PREFERENCES } from "@/data/mock-booking";
import type { BookingDraft, PaymentPreferenceId } from "@/types/booking";

const PAYMENT_ICONS: Record<
  PaymentPreferenceId,
  React.ComponentType<{ size?: number; "aria-hidden"?: boolean }>
> = {
  "cash-after": Money,
  "mfs-after": DeviceMobile,
  "card-preview": CreditCard,
};

export interface StepPaymentPreferenceProps {
  draft: BookingDraft;
  termsError?: string;
  simulateError: boolean;
  onSimulateErrorChange: (next: boolean) => void;
  onChange: (patch: Partial<BookingDraft>) => void;
}

export function StepPaymentPreference({
  draft,
  termsError,
  simulateError,
  onSimulateErrorChange,
  onChange,
}: StepPaymentPreferenceProps) {
  return (
    <div className="space-y-8">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="font-display text-2xl font-medium text-fg-primary sm:text-3xl">
            Payment preference
          </h2>
          <Badge variant="neutral">Frontend Prototype</Badge>
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-fg-secondary">
          Let us know how you expect to settle after service completion. No real
          payment, card input, or online charge takes place in this prototype.
        </p>
      </div>

      {/* Payment Preference Radio Cards */}
      <fieldset>
        <legend className="text-sm font-semibold text-fg-primary">
          Preferred payment method
        </legend>
        <div
          role="radiogroup"
          aria-label="Select payment preference"
          className="mt-3 space-y-3"
        >
          {PAYMENT_PREFERENCES.map((option) => {
            const Icon = PAYMENT_ICONS[option.id];
            const isSelected = draft.paymentPreference === option.id;

            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onChange({ paymentPreference: option.id })}
                className={cn(
                  "flex w-full cursor-pointer items-start justify-between gap-4 rounded-[var(--radius-lg)] border p-4 text-left transition-colors duration-150",
                  isSelected
                    ? "border-brand bg-brand-subtle/40"
                    : "border-border-subtle bg-surface hover:border-border-strong",
                )}
              >
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-border-subtle bg-subtle text-brand-ink">
                    <Icon size={18} aria-hidden={true} />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-fg-primary">
                        {option.title}
                      </span>
                      <Badge variant={isSelected ? "brand" : "neutral"}>
                        {option.prototypeBadge}
                      </Badge>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-fg-secondary">
                      {option.subtitle}
                    </p>
                    <p className="mt-1 text-[11px] text-fg-muted">
                      {option.note}
                    </p>
                  </div>
                </div>

                {isSelected ? (
                  <CheckCircle
                    size={19}
                    weight="fill"
                    className="mt-1 shrink-0 text-brand"
                    aria-hidden={true}
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Prototype Security Notice */}
      <div className="flex items-start gap-3 rounded-[var(--radius-md)] border border-border-subtle bg-subtle/70 p-4 text-xs leading-relaxed text-fg-secondary">
        <ShieldCheck
          size={18}
          className="mt-0.5 shrink-0 text-brand"
          aria-hidden={true}
        />
        <p>
          <strong className="font-medium text-fg-primary">
            No online charge:
          </strong>{" "}
          Submitting this step records a local demo booking reference only. No
          payment gateway or external backend API is called.
        </p>
      </div>

      {/* Estimate & Policy Acknowledgement */}
      <div className="space-y-4 border-t border-border-subtle pt-5">
        <Checkbox
          id="booking-accept-terms"
          label="I understand that prices shown are sample BDT estimates and final scope is confirmed on site before repair begins."
          description="Also acknowledges Nearfix's free pre-dispatch cancellation and rescheduling policy."
          checked={draft.acceptedEstimateTerms}
          onCheckedChange={(checked) =>
            onChange({ acceptedEstimateTerms: checked === true })
          }
          error={termsError}
          required
        />

        {/* Optional Prototype Error State Tester */}
        <div className="rounded-[var(--radius-md)] border border-dashed border-border-default bg-subtle/40 px-4 py-3">
          <Checkbox
            id="booking-simulate-error"
            label="Prototype test: simulate a temporary submission error"
            description="Optional QA toggle to verify the booking error and retry state without losing your form entries."
            checked={simulateError}
            onCheckedChange={(checked) =>
              onSimulateErrorChange(checked === true)
            }
          />
        </div>
      </div>
    </div>
  );
}
