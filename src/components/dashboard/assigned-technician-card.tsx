"use client";

import * as React from "react";
import {
  IdentificationCard,
  MapPin,
  Phone,
  ShieldCheck,
  Translate,
  UserCircle,
  Wrench,
} from "@phosphor-icons/react";
import { Badge, Button, useToast, LinkButton } from "@/components/ui";
import type { AssignedTechnician } from "@/types/dashboard";
import type { BookingStatus } from "@/types/domain";

export interface AssignedTechnicianCardProps {
  technician?: AssignedTechnician;
  bookingRef: string;
  status: BookingStatus;
}

export function AssignedTechnicianCard({
  technician,
  bookingRef,
  status,
}: AssignedTechnicianCardProps) {
  const { toast } = useToast();

  if (!technician) {
    return (
      <div className="rounded-[var(--radius-lg)] border border-dashed border-border-default bg-subtle/40 p-5">
        <div className="flex items-start gap-3">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-border-subtle bg-surface text-fg-muted">
            <Wrench size={18} aria-hidden={true} />
          </span>
          <div>
            <h3 className="text-sm font-semibold text-fg-primary">
              {status === "cancelled"
                ? "No technician dispatched"
                : "Nearfix dispatch is assigning your technician"}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-fg-secondary">
              {status === "cancelled"
                ? "This booking was cancelled prior to technician dispatch."
                : "You will receive the assigned technician's name, badge ID, and arrival confirmation ahead of your scheduled Sylhet window."}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-5">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border-subtle pb-4">
        <div className="flex items-start gap-3.5">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border-default bg-subtle text-brand-ink">
            <UserCircle size={26} aria-hidden={true} />
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-semibold text-fg-primary">
                {technician.name}
              </h3>
              <Badge variant="brand">Assigned by Nearfix</Badge>
            </div>
            <p className="mt-0.5 text-xs text-fg-secondary">
              {technician.tradeTitle} · {technician.experienceYears} yrs field
              experience
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-border-subtle bg-subtle px-2.5 py-1 font-mono text-xs text-fg-secondary">
          <IdentificationCard size={14} aria-hidden={true} />
          {technician.badgeCode}
        </span>
      </div>

      <dl className="mt-4 grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
        <div className="flex items-start gap-2">
          <MapPin size={15} className="mt-0.5 shrink-0 text-fg-muted" aria-hidden={true} />
          <div>
            <dt className="text-fg-muted">Dispatch hub</dt>
            <dd className="font-medium text-fg-primary">
              {technician.dispatchZone}
            </dd>
          </div>
        </div>

        <div className="flex items-start gap-2">
          <Translate size={15} className="mt-0.5 shrink-0 text-fg-muted" aria-hidden={true} />
          <div>
            <dt className="text-fg-muted">Languages</dt>
            <dd className="font-medium text-fg-primary">
              {technician.languages.join(", ")}
            </dd>
          </div>
        </div>
      </dl>

      <div className="mt-4 flex items-start gap-2 rounded-[var(--radius-md)] border border-border-subtle bg-subtle/70 p-3 text-xs text-fg-secondary">
        <ShieldCheck
          size={16}
          className="mt-0.5 shrink-0 text-brand"
          aria-hidden={true}
        />
        <span>{technician.arrivalNote}</span>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        <Button
          variant="outline"
          size="sm"
          leftIcon={<Phone size={14} aria-hidden={true} />}
          onClick={() =>
            toast({
              title: "Simulated dispatch desk contact",
              description: `In production, this connects to Nearfix coordination for ${bookingRef}.`,
              variant: "info",
            })
          }
        >
          Contact dispatch desk
        </Button>
        <LinkButton href={`/customer/support?booking=${encodeURIComponent(bookingRef)}`} variant="ghost" size="sm">
            Report an issue
          </LinkButton>
      </div>
    </div>
  );
}
