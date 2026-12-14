"use client";

import * as React from "react";
import { EnvelopeSimple, House, Info, Phone, User } from "@phosphor-icons/react";
import { Input, Select } from "@/components/ui";
import { DEFAULT_CITY_ID, getAreasByCity } from "@/data/mock-areas";
import type { BookingDraft } from "@/types/booking";

export interface StepContactErrors {
  customerName?: string;
  customerPhone?: string;
  customerEmail?: string;
  areaId?: string;
  streetAddress?: string;
  flatFloor?: string;
}

export interface StepContactAddressProps {
  draft: BookingDraft;
  errors: StepContactErrors;
  onChange: (patch: Partial<BookingDraft>) => void;
}

export function StepContactAddress({
  draft,
  errors,
  onChange,
}: StepContactAddressProps) {
  const sylhetAreas = React.useMemo(() => getAreasByCity(DEFAULT_CITY_ID), []);

  const areaOptions = React.useMemo(
    () =>
      sylhetAreas.map((area) => ({
        value: area.id,
        label: `${area.name} (${area.nameBn}), Sylhet · ${area.postalRange}`,
      })),
    [sylhetAreas],
  );

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-2xl font-medium text-fg-primary sm:text-3xl">
          Contact and Sylhet service address
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-fg-secondary">
          Enter where the visit would take place in Sylhet City and how
          coordination updates should reach you. No account registration is
          required.
        </p>
      </div>

      {/* Contact Section */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-fg-primary">
          Customer contact
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            id="booking-customer-name"
            label="Full name"
            placeholder="e.g., Nadia Rahman"
            required
            value={draft.customerName}
            onChange={(e) => onChange({ customerName: e.target.value })}
            error={errors.customerName}
            leftAdornment={<User size={16} aria-hidden={true} />}
            autoComplete="name"
          />

          <Input
            id="booking-customer-phone"
            label="Bangladesh mobile number"
            placeholder="017XX-XXXXXX"
            required
            type="tel"
            value={draft.customerPhone}
            onChange={(e) => onChange({ customerPhone: e.target.value })}
            error={errors.customerPhone}
            hint="Used for arrival coordination preview."
            leftAdornment={<Phone size={16} aria-hidden={true} />}
            autoComplete="tel"
          />
        </div>

        <Input
          id="booking-customer-email"
          label="Email address (optional)"
          placeholder="name@example.com"
          type="email"
          value={draft.customerEmail}
          onChange={(e) => onChange({ customerEmail: e.target.value })}
          error={errors.customerEmail}
          hint="Optional copy of your demo booking summary."
          leftAdornment={<EnvelopeSimple size={16} aria-hidden={true} />}
          autoComplete="email"
        />
      </div>

      {/* Sylhet Service Address Section */}
      <div className="space-y-4 border-t border-border-subtle pt-6">
        <h3 className="text-sm font-semibold text-fg-primary">
          Service address (Sylhet City, Sylhet)
        </h3>

        <Select
          id="booking-area"
          label="Sylhet neighborhood (sample option)"
          required
          value={draft.areaId}
          onValueChange={(value) => onChange({ areaId: value })}
          options={areaOptions}
          error={errors.areaId}
        />

        <div className="flex items-start gap-2.5 rounded-[var(--radius-md)] border border-border-subtle bg-subtle/70 p-3.5 text-xs leading-relaxed text-fg-secondary">
          <Info
            size={16}
            className="mt-0.5 shrink-0 text-accent-secondary"
            aria-hidden={true}
          />
          <span>
            Neighborhood choices in Sylhet are initial editable sample options
            for this frontend flow and do not confirm verified live coverage.
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
          <Input
            id="booking-street"
            label="House & road address"
            placeholder="e.g., House 14, East Zindabazar"
            required
            value={draft.streetAddress}
            onChange={(e) => onChange({ streetAddress: e.target.value })}
            error={errors.streetAddress}
            leftAdornment={<House size={16} aria-hidden={true} />}
            containerClassName="sm:col-span-8"
            autoComplete="street-address"
          />

          <Input
            id="booking-flat"
            label="Flat / Floor"
            placeholder="e.g., Flat 4B, 4th Floor"
            required
            value={draft.flatFloor}
            onChange={(e) => onChange({ flatFloor: e.target.value })}
            error={errors.flatFloor}
            containerClassName="sm:col-span-4"
          />
        </div>

        <Input
          id="booking-landmark"
          label="Nearby landmark or gate instruction (optional)"
          placeholder="e.g., Near Al-Hamra Shopping City, call intercom 402 at gate"
          value={draft.landmarkNote}
          onChange={(e) => onChange({ landmarkNote: e.target.value })}
          hint="Helpful for Sylhet residential gates and lane directions."
        />
      </div>
    </div>
  );
}
