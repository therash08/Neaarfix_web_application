"use client";

import * as React from "react";
import {
  Badge,
  Button,
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  SearchField,
  Select,
  useToast,
  LinkButton,
} from "@/components/ui";
import {
  AdminDataTable,
  type AdminColumn,
} from "@/components/admin/admin-data-table";
import { useAdminPortal } from "@/components/admin/admin-portal-context";
import { BookingStatusBadge } from "@/components/dashboard/booking-status-badge";
import { formatBDT } from "@/lib/format";
import type { AdminBookingItem } from "@/types/admin";
import type { BookingStatus } from "@/types/domain";

const STATUS_OPTIONS = [
  { value: "all", label: "All statuses" },
  { value: "requested", label: "Requested" },
  { value: "assigned", label: "Assigned" },
  { value: "in-progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
];

export default function AdminBookingsPage() {
  const { bookings, areas, updateBookingStatus } = useAdminPortal();
  const { toast } = useToast();

  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState("all");
  const [areaFilter, setAreaFilter] = React.useState("all");
  const [uiState, setUiState] = React.useState<"normal" | "loading" | "error">(
    "normal",
  );
  const [selectedRef, setSelectedRef] = React.useState<string | null>(null);
  const [cancelConfirmOpen, setCancelConfirmOpen] = React.useState(false);

  const selectedBooking = React.useMemo(
    () => bookings.find((b) => b.reference === selectedRef) ?? null,
    [bookings, selectedRef],
  );

  const filteredRows = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return bookings.filter((b) => {
      if (statusFilter !== "all" && b.status !== statusFilter) return false;
      if (areaFilter !== "all" && b.areaName.toLowerCase() !== areaFilter) {
        return false;
      }
      if (q) {
        const hay =
          `${b.reference} ${b.customerName} ${b.serviceTitle} ${b.areaName} ${b.assignedTechnicianName ?? ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [bookings, search, statusFilter, areaFilter]);

  const columns: AdminColumn<AdminBookingItem>[] = [
    {
      key: "reference",
      header: "Reference",
      sortable: true,
      sortValue: (r) => r.reference,
      render: (r) => (
        <span className="font-mono text-xs font-medium text-brand-ink">
          {r.reference}
        </span>
      ),
    },
    {
      key: "service",
      header: "Service & Area",
      sortable: true,
      sortValue: (r) => r.serviceTitle,
      render: (r) => (
        <div>
          <p className="font-medium text-fg-primary">{r.serviceTitle}</p>
          <p className="text-xs text-fg-muted">
            {r.areaName} · {r.scheduledDate}
          </p>
        </div>
      ),
    },
    {
      key: "customer",
      header: "Customer",
      sortable: true,
      sortValue: (r) => r.customerName,
      render: (r) => (
        <div>
          <p className="text-fg-primary">{r.customerName}</p>
          <p className="font-mono text-[11px] text-fg-muted">
            {r.customerPhoneMasked}
          </p>
        </div>
      ),
    },
    {
      key: "technician",
      header: "Assigned Technician",
      render: (r) =>
        r.assignedTechnicianName ? (
          <span className="text-xs text-fg-primary">
            {r.assignedTechnicianName}
          </span>
        ) : (
          <Badge variant="warning">Unassigned</Badge>
        ),
    },
    {
      key: "status",
      header: "Status",
      sortable: true,
      sortValue: (r) => r.status,
      render: (r) => <BookingStatusBadge status={r.status} />,
    },
    {
      key: "estimate",
      header: "Estimate",
      align: "right",
      sortable: true,
      sortValue: (r) => r.estimatedBDT,
      render: (r) => (
        <span className="font-mono text-xs font-medium tabular-nums text-fg-primary">
          {formatBDT(r.estimatedBDT)}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-5 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-3xl font-medium text-fg-primary">
            Booking management
          </h1>
          <p className="mt-1 text-sm text-fg-secondary">
            Search, sort, filter, and inspect every Sylhet home service booking.
            Click a row to open the operational detail drawer.
          </p>
        </div>

        <LinkButton href="/admin/dispatch" size="sm">Open Dispatch Console</LinkButton>
      </header>

      {/* Filters Toolbar */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SearchField
            aria-label="Search bookings"
            placeholder="Search ref, customer, service, or technician..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onClear={() => setSearch("")}
          />
        </div>
        <div className="lg:col-span-2">
          <Select
            aria-label="Filter by status"
            value={statusFilter}
            onValueChange={setStatusFilter}
            options={STATUS_OPTIONS}
          />
        </div>
        <div className="lg:col-span-3">
          <Select
            aria-label="Filter by Sylhet area"
            value={areaFilter}
            onValueChange={setAreaFilter}
            options={[
              { value: "all", label: "All Sylhet areas" },
              ...areas.map((a) => ({
                value: a.name.toLowerCase(),
                label: a.name,
              })),
            ]}
          />
        </div>
        <div className="lg:col-span-2">
          <Select
            aria-label="Preview table state"
            value={uiState}
            onValueChange={(v) =>
              setUiState(v as "normal" | "loading" | "error")
            }
            options={[
              { value: "normal", label: "View: Live data" },
              { value: "loading", label: "View: Loading" },
              { value: "error", label: "View: Error" },
            ]}
          />
        </div>
      </div>

      <AdminDataTable
        caption="Nearfix bookings table"
        rows={filteredRows}
        rowKey={(r) => r.reference}
        columns={columns}
        pageSize={6}
        loading={uiState === "loading"}
        error={
          uiState === "error"
            ? "Simulated API error preview. Click Retry to restore mock bookings."
            : undefined
        }
        onRetry={() => setUiState("normal")}
        onRowClick={(row) => setSelectedRef(row.reference)}
        emptyTitle="No matching bookings"
        emptyDescription="Clear your filters or search keyword to view all Sylhet bookings."
        emptyAction={
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setSearch("");
              setStatusFilter("all");
              setAreaFilter("all");
            }}
          >
            Reset filters
          </Button>
        }
      />

      {/* Booking Detail Drawer */}
      <Drawer
        open={selectedBooking !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedRef(null);
        }}
      >
        <DrawerContent side="right">
          {selectedBooking ? (
            <>
              <DrawerHeader>
                <div className="flex items-center gap-2">
                  <DrawerTitle className="font-mono">
                    {selectedBooking.reference}
                  </DrawerTitle>
                  <BookingStatusBadge status={selectedBooking.status} />
                </div>
                <DrawerDescription>
                  {selectedBooking.serviceTitle} · {selectedBooking.areaName},
                  Sylhet
                </DrawerDescription>
              </DrawerHeader>

              <DrawerBody className="space-y-5 text-sm">
                <dl className="space-y-2.5 rounded-[var(--radius-md)] border border-border-subtle bg-subtle/50 p-4 text-xs">
                  <div className="flex justify-between gap-2">
                    <dt className="text-fg-muted">Customer</dt>
                    <dd className="font-medium text-fg-primary">
                      {selectedBooking.customerName} (
                      {selectedBooking.customerPhoneMasked})
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-fg-muted">Schedule</dt>
                    <dd className="font-medium text-fg-primary">
                      {selectedBooking.scheduledDate} ·{" "}
                      {selectedBooking.timeWindow}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-fg-muted">Assigned technician</dt>
                    <dd className="font-medium text-fg-primary">
                      {selectedBooking.assignedTechnicianName ?? "Unassigned"}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-fg-muted">Sample estimate</dt>
                    <dd className="font-mono font-semibold tabular-nums text-fg-primary">
                      {formatBDT(selectedBooking.estimatedBDT)}
                    </dd>
                  </div>
                </dl>

                <div>
                  <p className="text-xs font-medium text-fg-muted">
                    Issue summary
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-fg-secondary">
                    {selectedBooking.issueSummary}
                  </p>
                </div>

                <div className="space-y-3 border-t border-border-subtle pt-4">
                  <Select
                    label="Update operational status (demo)"
                    value={selectedBooking.status}
                    onValueChange={(next) => {
                      updateBookingStatus(
                        selectedBooking.reference,
                        next as BookingStatus,
                      );
                      toast({
                        title: `${selectedBooking.reference} → ${next}`,
                        description: "Logged to Admin Audit Trail.",
                        variant: "success",
                      });
                    }}
                    options={[
                      { value: "requested", label: "Requested" },
                      { value: "assigned", label: "Assigned" },
                      { value: "in-progress", label: "In Progress" },
                      { value: "completed", label: "Completed" },
                      { value: "cancelled", label: "Cancelled" },
                    ]}
                  />

                  {!selectedBooking.assignedTechnicianId ? (
                    <LinkButton
                      href={`/admin/dispatch?ref=${selectedBooking.reference}`}
                     variant="primary" size="md" className="block w-full">
                        Assign technician in Dispatch
                      </LinkButton>
                  ) : null}
                </div>
              </DrawerBody>

              <DrawerFooter className="justify-between">
                {selectedBooking.status !== "cancelled" &&
                selectedBooking.status !== "completed" ? (
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => setCancelConfirmOpen(true)}
                  >
                    Cancel booking
                  </Button>
                ) : (
                  <span />
                )}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedRef(null)}
                >
                  Close
                </Button>
              </DrawerFooter>
            </>
          ) : null}
        </DrawerContent>
      </Drawer>

      {/* Destructive Cancel Confirmation */}
      <Dialog open={cancelConfirmOpen} onOpenChange={setCancelConfirmOpen}>
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>
              Cancel {selectedBooking?.reference} as admin?
            </DialogTitle>
            <DialogDescription>
              This marks the demo booking as cancelled and appends an entry to
              the Audit Log.
            </DialogDescription>
          </DialogHeader>
          <DialogBody className="text-xs text-fg-secondary">
            In production, both the customer and any assigned technician would
            receive an immediate cancellation notification.
          </DialogBody>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Keep active</Button>
            </DialogClose>
            <Button
              variant="destructive"
              onClick={() => {
                if (selectedBooking) {
                  updateBookingStatus(selectedBooking.reference, "cancelled");
                  toast({
                    title: `Cancelled ${selectedBooking.reference} (demo)`,
                    variant: "warning",
                  });
                }
                setCancelConfirmOpen(false);
              }}
            >
              Confirm cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
