"use client";

import * as React from "react";
import {
  Badge,
  type BadgeVariant,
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
  Input,
  SearchField,
  Select,
  useToast,
} from "@/components/ui";
import {
  AdminDataTable,
  type AdminColumn,
} from "@/components/admin/admin-data-table";
import { useAdminPortal } from "@/components/admin/admin-portal-context";
import { formatBDT } from "@/lib/format";
import type { AdminPaymentItem } from "@/types/admin";

const PAY_BADGE: Record<
  AdminPaymentItem["status"],
  { label: string; variant: BadgeVariant }
> = {
  settled: { label: "Settled", variant: "success" },
  pending: { label: "Pending", variant: "warning" },
  refunded: { label: "Refunded", variant: "brand" },
  void: { label: "Void", variant: "neutral" },
};

export default function AdminPaymentsRefundsPage() {
  const { payments, issueDemoRefund } = useAdminPortal();
  const { toast } = useToast();

  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState("all");
  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [refundOpen, setRefundOpen] = React.useState(false);
  const [refundAmount, setRefundAmount] = React.useState("");
  const [refundReason, setRefundReason] = React.useState("");
  const [refundError, setRefundError] = React.useState<string | undefined>();

  const selected = payments.find((p) => p.invoiceId === selectedId) ?? null;

  const filtered = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return payments.filter((p) => {
      if (statusFilter !== "all" && p.status !== statusFilter) return false;
      if (q) {
        const hay = `${p.invoiceId} ${p.bookingRef} ${p.customerName} ${p.serviceTitle}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [payments, search, statusFilter]);

  const handleOpenRefund = () => {
    if (!selected) return;
    setRefundAmount(String(selected.amountBDT));
    setRefundReason("");
    setRefundError(undefined);
    setRefundOpen(true);
  };

  const handleConfirmRefund = (event: React.FormEvent) => {
    event.preventDefault();
    if (!selected) return;
    const amt = Number(refundAmount);
    if (!Number.isFinite(amt) || amt <= 0 || amt > selected.amountBDT) {
      setRefundError(`Enter an amount between ৳1 and ${formatBDT(selected.amountBDT)}.`);
      return;
    }
    if (refundReason.trim().length < 5) {
      setRefundError("Provide a brief reason for the audit trail.");
      return;
    }
    issueDemoRefund(selected.invoiceId, Math.round(amt), refundReason.trim());
    toast({
      title: `Demo refund recorded for ${selected.invoiceId}`,
      description: `৳${Math.round(amt)} logged in Audit Trail (no real money moved).`,
      variant: "success",
    });
    setRefundOpen(false);
  };

  const columns: AdminColumn<AdminPaymentItem>[] = [
    {
      key: "invoice",
      header: "Invoice / Ref",
      sortable: true,
      sortValue: (r) => r.invoiceId,
      render: (r) => (
        <div>
          <p className="font-mono text-xs font-medium text-brand-ink">
            {r.invoiceId}
          </p>
          <p className="font-mono text-[11px] text-fg-muted">{r.bookingRef}</p>
        </div>
      ),
    },
    {
      key: "customer",
      header: "Customer & Service",
      sortable: true,
      sortValue: (r) => r.customerName,
      render: (r) => (
        <div>
          <p className="font-medium text-fg-primary">{r.customerName}</p>
          <p className="text-xs text-fg-muted">{r.serviceTitle}</p>
        </div>
      ),
    },
    {
      key: "method",
      header: "Method",
      render: (r) => <span className="text-xs text-fg-secondary">{r.method}</span>,
    },
    {
      key: "status",
      header: "Status",
      sortable: true,
      sortValue: (r) => r.status,
      render: (r) => (
        <Badge variant={PAY_BADGE[r.status].variant} dot>
          {PAY_BADGE[r.status].label}
        </Badge>
      ),
    },
    {
      key: "amount",
      header: "Amount (BDT)",
      align: "right",
      sortable: true,
      sortValue: (r) => r.amountBDT,
      render: (r) => (
        <div className="font-mono text-xs tabular-nums">
          <p className="font-semibold text-fg-primary">
            {formatBDT(r.amountBDT)}
          </p>
          {r.refundedBDT > 0 ? (
            <p className="text-[11px] text-danger-fg">
              −{formatBDT(r.refundedBDT)} refunded
            </p>
          ) : null}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <header className="border-b border-border-subtle pb-5">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="font-display text-3xl font-medium text-fg-primary">
            Payments &amp; refunds
          </h1>
          <Badge variant="neutral">Demo Ledger</Badge>
        </div>
        <p className="mt-1 text-sm text-fg-secondary">
          Track sample settlements and simulate customer refund adjustments.
          Click any row to inspect or record a demo refund.
        </p>
      </header>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="max-w-md flex-1">
          <SearchField
            aria-label="Search payments"
            placeholder="Search invoice, booking ref, customer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onClear={() => setSearch("")}
          />
        </div>
        <div className="w-full sm:w-44">
          <Select
            aria-label="Filter payment status"
            value={statusFilter}
            onValueChange={setStatusFilter}
            options={[
              { value: "all", label: "All statuses" },
              { value: "settled", label: "Settled" },
              { value: "pending", label: "Pending" },
              { value: "refunded", label: "Refunded" },
              { value: "void", label: "Void" },
            ]}
          />
        </div>
      </div>

      <AdminDataTable
        caption="Payments and refunds table"
        rows={filtered}
        rowKey={(r) => r.invoiceId}
        columns={columns}
        onRowClick={(r) => setSelectedId(r.invoiceId)}
      />

      <Drawer
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedId(null);
        }}
      >
        <DrawerContent side="right">
          {selected ? (
            <>
              <DrawerHeader>
                <div className="flex items-center gap-2">
                  <DrawerTitle className="font-mono">
                    {selected.invoiceId}
                  </DrawerTitle>
                  <Badge variant={PAY_BADGE[selected.status].variant} dot>
                    {PAY_BADGE[selected.status].label}
                  </Badge>
                </div>
                <DrawerDescription>
                  {selected.bookingRef} · {selected.dateLabel}
                </DrawerDescription>
              </DrawerHeader>
              <DrawerBody className="space-y-4 text-xs">
                <dl className="space-y-2.5 rounded-[var(--radius-md)] border border-border-subtle bg-subtle/50 p-4">
                  <div className="flex justify-between gap-2">
                    <dt className="text-fg-muted">Customer</dt>
                    <dd className="font-medium text-fg-primary">
                      {selected.customerName}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-fg-muted">Service</dt>
                    <dd className="font-medium text-fg-primary">
                      {selected.serviceTitle}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-fg-muted">Payment method</dt>
                    <dd className="text-fg-primary">{selected.method}</dd>
                  </div>
                  <div className="flex justify-between gap-2 border-t border-border-subtle pt-2">
                    <dt className="text-fg-muted">Amount (BDT)</dt>
                    <dd className="font-mono font-semibold text-fg-primary">
                      {formatBDT(selected.amountBDT)}
                    </dd>
                  </div>
                  {selected.refundedBDT > 0 ? (
                    <div className="flex justify-between gap-2 text-danger-fg">
                      <dt>Demo refunded</dt>
                      <dd className="font-mono font-semibold">
                        −{formatBDT(selected.refundedBDT)}
                      </dd>
                    </div>
                  ) : null}
                </dl>
              </DrawerBody>
              <DrawerFooter className="justify-between">
                {selected.status === "settled" ? (
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={handleOpenRefund}
                  >
                    Issue demo refund
                  </Button>
                ) : (
                  <span />
                )}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedId(null)}
                >
                  Close
                </Button>
              </DrawerFooter>
            </>
          ) : null}
        </DrawerContent>
      </Drawer>

      <Dialog open={refundOpen} onOpenChange={setRefundOpen}>
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>Issue demo refund ({selected?.invoiceId})</DialogTitle>
            <DialogDescription>
              Simulated finance adjustment only — no payment gateway is called.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleConfirmRefund} noValidate>
            <DialogBody className="space-y-4">
              <Input
                label="Refund amount (BDT)"
                type="number"
                min={1}
                max={selected?.amountBDT}
                value={refundAmount}
                onChange={(e) => {
                  setRefundAmount(e.target.value);
                  setRefundError(undefined);
                }}
              />
              <Input
                label="Reason for refund"
                placeholder="e.g., Partial adjustment for delayed arrival"
                required
                value={refundReason}
                onChange={(e) => {
                  setRefundReason(e.target.value);
                  setRefundError(undefined);
                }}
                error={refundError}
              />
            </DialogBody>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button type="submit" variant="destructive">
                Confirm demo refund
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
