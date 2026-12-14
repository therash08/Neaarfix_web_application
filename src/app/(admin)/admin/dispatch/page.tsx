"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle, MapPin, UserCheck, Wrench } from "@phosphor-icons/react";
import {
  Badge,
  Button,
  Card,
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  EmptyState,
  SkeletonCard,
  useToast,
} from "@/components/ui";
import { cn } from "@/lib/cn";
import { useAdminPortal } from "@/components/admin/admin-portal-context";
import type { AdminTechnicianItem } from "@/types/admin";

function DispatchConsoleContent() {
  const searchParams = useSearchParams();
  const initialRef = searchParams.get("ref");
  const { bookings, technicians, assignTechnicianToBooking } = useAdminPortal();
  const { toast } = useToast();

  const queue = React.useMemo(
    () =>
      bookings.filter(
        (b) =>
          b.status === "requested" ||
          (b.status === "assigned" && !b.assignedTechnicianId),
      ),
    [bookings],
  );

  const [selectedRef, setSelectedRef] = React.useState<string>(
    initialRef ?? queue[0]?.reference ?? "",
  );
  const [confirmTech, setConfirmTech] =
    React.useState<AdminTechnicianItem | null>(null);

  React.useEffect(() => {
    if (!queue.some((q) => q.reference === selectedRef)) {
      setSelectedRef(queue[0]?.reference ?? "");
    }
  }, [queue, selectedRef]);

  const activeBooking =
    queue.find((b) => b.reference === selectedRef) ?? queue[0] ?? null;

  const rankedTechnicians = React.useMemo(() => {
    if (!activeBooking) return [];
    return technicians
      .filter((t) => t.verificationStatus === "verified")
      .map((tech) => {
        const tradeMatch = tech.trade === activeBooking.category;
        const zoneMatch = tech.zones.some(
          (z) => z.toLowerCase() === activeBooking.areaName.toLowerCase(),
        );
        const score =
          (tradeMatch ? 10 : 0) +
          (zoneMatch ? 5 : 0) +
          (tech.onDuty ? 3 : 0) -
          tech.activeJobsToday;
        return { tech, tradeMatch, zoneMatch, score };
      })
      .sort((a, b) => b.score - a.score);
  }, [activeBooking, technicians]);

  const handleConfirmAssign = () => {
    if (!activeBooking || !confirmTech) return;
    assignTechnicianToBooking(activeBooking.reference, confirmTech.id);
    toast({
      title: `Assigned ${confirmTech.name} to ${activeBooking.reference}`,
      description: "Booking moved to Assigned and logged to Audit Trail.",
      variant: "success",
    });
    setConfirmTech(null);
  };

  return (
    <div className="space-y-6">
      <header className="border-b border-border-subtle pb-5">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="font-display text-3xl font-medium text-fg-primary">
            Technician assignment
          </h1>
          <Badge variant={queue.length > 0 ? "warning" : "success"} dot>
            {queue.length} awaiting dispatch
          </Badge>
        </div>
        <p className="mt-1 text-sm text-fg-secondary">
          Match unassigned Sylhet bookings with verified on-duty providers by
          trade, neighborhood coverage, and daily workload.
        </p>
      </header>

      {queue.length === 0 ? (
        <EmptyState
          icon={<CheckCircle size={22} aria-hidden={true} />}
          title="Dispatch queue is clear"
          description="Every pending Sylhet booking currently has an assigned provider."
        />
      ) : (
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Left: Unassigned Bookings Queue (5 cols) */}
          <div className="space-y-3 lg:col-span-5">
            <h2 className="text-xs font-semibold text-fg-muted">
              Unassigned bookings ({queue.length})
            </h2>
            {queue.map((item) => {
              const isSelected = activeBooking?.reference === item.reference;
              return (
                <button
                  key={item.reference}
                  type="button"
                  onClick={() => setSelectedRef(item.reference)}
                  className={cn(
                    "w-full cursor-pointer rounded-[var(--radius-lg)] border p-4 text-left transition-colors duration-150",
                    isSelected
                      ? "border-brand bg-brand-subtle/40"
                      : "border-border-subtle bg-surface hover:border-border-strong",
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium text-brand-ink">
                      {item.reference}
                    </span>
                    <Badge variant="neutral">{item.areaName}</Badge>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-fg-primary">
                    {item.serviceTitle}
                  </p>
                  <p className="mt-1 text-xs text-fg-secondary">
                    {item.scheduledDate} · {item.timeWindow}
                  </p>
                  <p className="mt-1.5 line-clamp-2 text-xs text-fg-muted">
                    {item.issueSummary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: Recommended Technicians (7 cols) */}
          <div className="space-y-3 lg:col-span-7">
            <h2 className="text-xs font-semibold text-fg-muted">
              Recommended verified technicians for{" "}
              <span className="font-mono text-fg-primary">
                {activeBooking?.reference}
              </span>
            </h2>

            <div className="space-y-3">
              {rankedTechnicians.map(({ tech, tradeMatch, zoneMatch }) => (
                <Card
                  key={tech.id}
                  className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs text-fg-muted">
                        {tech.badgeCode}
                      </span>
                      <h3 className="text-sm font-semibold text-fg-primary">
                        {tech.name}
                      </h3>
                      {tradeMatch && zoneMatch ? (
                        <Badge variant="success" dot>
                          Best match
                        </Badge>
                      ) : tradeMatch ? (
                        <Badge variant="brand">Trade match</Badge>
                      ) : null}
                      {!tech.onDuty ? (
                        <Badge variant="neutral">Off Duty</Badge>
                      ) : null}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-fg-secondary">
                      <span className="inline-flex items-center gap-1">
                        <Wrench size={13} aria-hidden={true} />
                        {tech.tradeLabel} ({tech.experienceYears} yrs)
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin size={13} aria-hidden={true} />
                        {tech.zones.join(", ")}
                      </span>
                    </div>

                    <p className="text-[11px] text-fg-muted">
                      Active jobs today:{" "}
                      <strong className="font-mono text-fg-primary">
                        {tech.activeJobsToday}
                      </strong>
                    </p>
                  </div>

                  <Button
                    size="sm"
                    variant={tradeMatch ? "primary" : "outline"}
                    leftIcon={<UserCheck size={14} aria-hidden={true} />}
                    onClick={() => setConfirmTech(tech)}
                  >
                    Assign
                  </Button>
                </Card>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Confirm Assignment Dialog */}
      <Dialog
        open={confirmTech !== null}
        onOpenChange={(open) => {
          if (!open) setConfirmTech(null);
        }}
      >
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>Confirm technician assignment</DialogTitle>
            <DialogDescription>
              Assign {confirmTech?.name} ({confirmTech?.badgeCode}) to booking{" "}
              {activeBooking?.reference}?
            </DialogDescription>
          </DialogHeader>
          <DialogBody className="space-y-2 text-xs text-fg-secondary">
            <p>
              <strong className="text-fg-primary">Service:</strong>{" "}
              {activeBooking?.serviceTitle}
            </p>
            <p>
              <strong className="text-fg-primary">Area &amp; Slot:</strong>{" "}
              {activeBooking?.areaName} · {activeBooking?.scheduledDate},{" "}
              {activeBooking?.timeWindow}
            </p>
          </DialogBody>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button onClick={handleConfirmAssign}>Confirm assignment</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default function AdminDispatchPage() {
  return (
    <React.Suspense fallback={<SkeletonCard />}>
      <DispatchConsoleContent />
    </React.Suspense>
  );
}
