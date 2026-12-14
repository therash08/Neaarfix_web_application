"use client";

import * as React from "react";
import {
  Button,
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Select,
  useToast,
} from "@/components/ui";
import {
  CANCELLATION_POLICY_POINTS,
  generateUpcomingDates,
  getSimulatedSlotsForDate,
} from "@/data/mock-booking";
import { useCustomerPortal } from "./customer-portal-context";

const CANCEL_REASONS = [
  { value: "Plans changed / not available at home", label: "Plans changed / not available at home" },
  { value: "Issue resolved on its own", label: "Issue resolved on its own" },
  { value: "Found brand warranty coverage", label: "Found brand warranty coverage" },
  { value: "Need to book a different service", label: "Need to book a different service" },
];

export interface RescheduleDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  bookingRef: string;
  serviceTitle: string;
}

export function RescheduleDialog({
  open,
  onOpenChange,
  bookingRef,
  serviceTitle,
}: RescheduleDialogProps) {
  const { rescheduleBooking } = useCustomerPortal();
  const { toast } = useToast();

  const dates = React.useMemo(() => generateUpcomingDates(7), []);
  const [dateIso, setDateIso] = React.useState(dates[1]?.isoDate ?? dates[0].isoDate);
  const slots = React.useMemo(() => getSimulatedSlotsForDate(dateIso), [dateIso]);
  const [slotId, setSlotId] = React.useState("");
  const [error, setError] = React.useState<string | undefined>();

  React.useEffect(() => {
    const firstAvailable = slots.find((s) => s.status !== "booked");
    setSlotId(firstAvailable?.id ?? "");
    setError(undefined);
  }, [slots]);

  const handleConfirm = (event: React.FormEvent) => {
    event.preventDefault();
    const chosenDate = dates.find((d) => d.isoDate === dateIso);
    const chosenSlot = slots.find((s) => s.id === slotId && s.status !== "booked");
    if (!chosenDate || !chosenSlot) {
      setError("Choose an available arrival window.");
      return;
    }

    rescheduleBooking(bookingRef, chosenDate.fullLabel, chosenSlot.windowRange);
    onOpenChange(false);
    toast({
      title: `Booking ${bookingRef} rescheduled`,
      description: `Updated to ${chosenDate.fullLabel}, ${chosenSlot.windowRange}.`,
      variant: "success",
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>Reschedule {bookingRef}</DialogTitle>
          <DialogDescription>
            Choose a new Sylhet arrival window for {serviceTitle}. Rescheduling
            is free before technician dispatch.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleConfirm}>
          <DialogBody className="space-y-4">
            <Select
              label="New date"
              value={dateIso}
              onValueChange={setDateIso}
              options={dates.map((d) => ({
                value: d.isoDate,
                label: d.isFriday ? `${d.fullLabel} (Limited)` : d.fullLabel,
              }))}
            />
            <Select
              label="Available arrival window"
              value={slotId}
              onValueChange={(v) => {
                setSlotId(v);
                setError(undefined);
              }}
              error={error}
              options={slots.map((s) => ({
                value: s.id,
                label:
                  s.status === "booked"
                    ? `${s.windowRange} (Full)`
                    : `${s.label} · ${s.windowRange}`,
                disabled: s.status === "booked",
              }))}
            />
          </DialogBody>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Keep current slot</Button>
            </DialogClose>
            <Button type="submit">Confirm new slot</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export interface CancelBookingDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  bookingRef: string;
  serviceTitle: string;
}

export function CancelBookingDialog({
  open,
  onOpenChange,
  bookingRef,
  serviceTitle,
}: CancelBookingDialogProps) {
  const { cancelBooking } = useCustomerPortal();
  const { toast } = useToast();
  const [reason, setReason] = React.useState(CANCEL_REASONS[0].value);

  const handleCancelConfirm = () => {
    cancelBooking(bookingRef, reason);
    onOpenChange(false);
    toast({
      title: `Booking ${bookingRef} cancelled`,
      description: "Cancelled free of charge before dispatch (demo state updated).",
      variant: "warning",
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>Cancel booking {bookingRef}?</DialogTitle>
          <DialogDescription>
            Cancel your scheduled {serviceTitle} visit prior to technician
            dispatch.
          </DialogDescription>
        </DialogHeader>
        <DialogBody className="space-y-4">
          <Select
            label="Reason for cancellation"
            value={reason}
            onValueChange={setReason}
            options={CANCEL_REASONS}
          />
          <ul className="list-disc space-y-1.5 rounded-[var(--radius-md)] border border-border-subtle bg-subtle/60 p-3.5 pl-7 text-xs text-fg-secondary">
            {CANCELLATION_POLICY_POINTS.slice(0, 2).map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Keep booking</Button>
          </DialogClose>
          <Button variant="destructive" onClick={handleCancelConfirm}>
            Confirm cancellation
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
