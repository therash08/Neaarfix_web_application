"use client";

import * as React from "react";
import { Info, WarningOctagon } from "@phosphor-icons/react";
import {
  Badge,
  Button,
  Card,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  Input,
  LinkButton,
  SearchField,
  Select,
  Textarea,
  useToast,
} from "@/components/ui";
import {
  AdminDataTable,
  type AdminColumn,
} from "@/components/admin/admin-data-table";
import { useAdminPortal } from "@/components/admin/admin-portal-context";
import { formatBDT } from "@/lib/format";
import type { AdminComplaintItem } from "@/types/admin";

const STATUS_BADGES: Record<
  AdminComplaintItem["status"],
  { label: string; variant: "warning" | "brand" | "success" | "neutral" }
> = {
  new: { label: "New", variant: "warning" },
  investigating: { label: "Investigating", variant: "brand" },
  "action-proposed": { label: "Action Proposed", variant: "neutral" },
  resolved: { label: "Resolved", variant: "success" },
};

const SEVERITY_BADGES: Record<
  AdminComplaintItem["severity"],
  { label: string; variant: "danger" | "warning" | "neutral" }
> = {
  critical: { label: "Critical", variant: "danger" },
  high: { label: "High", variant: "warning" },
  medium: { label: "Medium", variant: "neutral" },
};

export default function AdminComplaintsPage() {
  const { complaints, areas, updateComplaint } = useAdminPortal();
  const { toast } = useToast();

  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState("all");
  const [severityFilter, setSeverityFilter] = React.useState("all");
  const [areaFilter, setAreaFilter] = React.useState("all");

  const [selected, setSelected] = React.useState<AdminComplaintItem | null>(
    null,
  );
  const [noteDraft, setNoteDraft] = React.useState("");
  const [refundDraft, setRefundDraft] = React.useState("");
  const [pendingActionStatus, setPendingActionStatus] = React.useState<
    AdminComplaintItem["status"] | null
  >(null);

  const openComplaintDrawer = (item: AdminComplaintItem) => {
    setSelected(item);
    setNoteDraft(item.resolutionNote ?? "");
    setRefundDraft(
      item.refundRecommendationBDT !== undefined
        ? String(item.refundRecommendationBDT)
        : "",
    );
  };

  const filtered = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return complaints.filter((c) => {
      if (statusFilter !== "all" && c.status !== statusFilter) return false;
      if (severityFilter !== "all" && c.severity !== severityFilter)
        return false;
      if (areaFilter !== "all" && c.areaName !== areaFilter) return false;
      if (q) {
        const hay =
          `${c.id} ${c.bookingRef} ${c.customerName} ${c.providerName} ${c.subject} ${c.areaName}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [complaints, search, statusFilter, severityFilter, areaFilter]);

  const newCount = complaints.filter((c) => c.status === "new").length;
  const investigatingCount = complaints.filter(
    (c) => c.status === "investigating" || c.status === "action-proposed",
  ).length;
  const highCriticalCount = complaints.filter(
    (c) => c.severity !== "medium" && c.status !== "resolved",
  ).length;
  const resolvedCount = complaints.filter((c) => c.status === "resolved").length;

  const confirmStatusTransition = () => {
    if (!selected || !pendingActionStatus) return;
    const refundNum = Number(refundDraft);
    const patch = {
      status: pendingActionStatus,
      resolutionNote: noteDraft.trim() || undefined,
      refundRecommendationBDT:
        Number.isFinite(refundNum) && refundNum >= 0
          ? Math.round(refundNum)
          : selected.refundRecommendationBDT,
    };
    updateComplaint(selected.id, patch);
    setSelected({ ...selected, ...patch });
    toast({
      title: `Complaint ${selected.id} marked "${STATUS_BADGES[pendingActionStatus].label}"`,
      description: "Logged to Admin Audit Log (demo).",
      variant: "success",
    });
    setPendingActionStatus(null);
  };

  const columns: AdminColumn<AdminComplaintItem>[] = [
    {
      key: "id",
      header: "Complaint",
      sortable: true,
      sortValue: (r) => r.id,
      render: (r) => (
        <div>
          <p className="font-mono text-xs font-semibold text-fg-primary">
            {r.id}
          </p>
          <p className="font-mono text-[11px] text-fg-muted">{r.bookingRef}</p>
        </div>
      ),
    },
    {
      key: "subject",
      header: "Issue & Parties",
      render: (r) => (
        <div className="max-w-xs">
          <p className="line-clamp-1 text-xs font-semibold text-fg-primary">
            {r.subject}
          </p>
          <p className="mt-0.5 text-[11px] text-fg-muted">
            {r.customerName} vs. {r.providerName}
          </p>
        </div>
      ),
    },
    {
      key: "area",
      header: "Sylhet Area",
      sortable: true,
      sortValue: (r) => r.areaName,
      render: (r) => (
        <div>
          <p className="text-xs font-medium text-fg-primary">{r.areaName}</p>
          <p className="text-[11px] text-fg-muted">{r.category}</p>
        </div>
      ),
    },
    {
      key: "severity",
      header: "Severity",
      sortable: true,
      sortValue: (r) => r.severity,
      render: (r) => {
        const meta = SEVERITY_BADGES[r.severity];
        return <Badge variant={meta.variant}>{meta.label}</Badge>;
      },
    },
    {
      key: "status",
      header: "Status",
      sortable: true,
      sortValue: (r) => r.status,
      render: (r) => {
        const meta = STATUS_BADGES[r.status];
        return (
          <Badge variant={meta.variant} dot>
            {meta.label}
          </Badge>
        );
      },
    },
  ];

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-5 sm:flex-row sm:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-display text-3xl font-medium text-fg-primary">
              Customer complaints
            </h1>
            <Badge variant="warning">
              {complaints.filter((c) => c.status !== "resolved").length} open
            </Badge>
          </div>
          <p className="mt-1 text-sm text-fg-secondary">
            Review formal homeowner complaints on Sylhet service quality,
            punctuality, and billing clarity (demo escalation queue).
          </p>
        </div>

        <LinkButton href="/admin/support" variant="outline" size="sm">
          General Support Tickets
        </LinkButton>
      </header>

      <div className="flex items-start gap-2.5 rounded-[var(--radius-md)] border border-border-subtle bg-subtle/70 px-4 py-3 text-xs text-fg-secondary">
        <Info
          size={16}
          className="mt-0.5 shrink-0 text-brand"
          aria-hidden={true}
        />
        <span>
          Fictional demonstration complaints: Resolution notes and demo refund
          recommendations update frontend state only.
        </span>
      </div>

      {/* KPI Strip */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="p-4">
          <span className="text-xs text-fg-muted">New Complaints</span>
          <p className="mt-1.5 font-display text-2xl font-medium tabular-nums text-warning-fg">
            {newCount}
          </p>
        </Card>
        <Card className="p-4">
          <span className="text-xs text-fg-muted">In Investigation</span>
          <p className="mt-1.5 font-display text-2xl font-medium tabular-nums text-fg-primary">
            {investigatingCount}
          </p>
        </Card>
        <Card className="p-4">
          <span className="text-xs text-fg-muted">High / Critical Open</span>
          <p className="mt-1.5 font-display text-2xl font-medium tabular-nums text-danger-fg">
            {highCriticalCount}
          </p>
        </Card>
        <Card className="p-4">
          <span className="text-xs text-fg-muted">Resolved Cases</span>
          <p className="mt-1.5 font-display text-2xl font-medium tabular-nums text-success-fg">
            {resolvedCount}
          </p>
        </Card>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <SearchField
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onClear={() => setSearch("")}
          placeholder="Search ID, booking ref, customer, provider..."
          className="flex-1"
          aria-label="Search customer complaints"
        />
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:w-auto">
          <Select
            aria-label="Filter by status"
            value={statusFilter}
            onValueChange={setStatusFilter}
            options={[
              { value: "all", label: "All statuses" },
              { value: "new", label: "New" },
              { value: "investigating", label: "Investigating" },
              { value: "action-proposed", label: "Action proposed" },
              { value: "resolved", label: "Resolved" },
            ]}
          />
          <Select
            aria-label="Filter by severity"
            value={severityFilter}
            onValueChange={setSeverityFilter}
            options={[
              { value: "all", label: "All severities" },
              { value: "critical", label: "Critical" },
              { value: "high", label: "High" },
              { value: "medium", label: "Medium" },
            ]}
          />
          <Select
            aria-label="Filter by Sylhet area"
            value={areaFilter}
            onValueChange={setAreaFilter}
            options={[
              { value: "all", label: "All Sylhet areas" },
              ...areas.map((a) => ({ value: a.name, label: a.name })),
            ]}
          />
        </div>
      </div>

      <AdminDataTable
        rows={filtered}
        rowKey={(r) => r.id}
        columns={columns}
        pageSize={6}
        onRowClick={openComplaintDrawer}
        emptyTitle="No matching customer complaints"
        emptyDescription="Clear search or filter dropdowns to see all demo complaint records."
        caption="Formal Sylhet customer complaints (demo)"
      />

      {/* Complaint Details Drawer */}
      <Drawer
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DrawerContent side="right">
          <DrawerHeader>
            <DrawerTitle>
              <span className="flex items-center gap-2">
                <WarningOctagon
                  size={18}
                  className="text-warning-fg"
                  aria-hidden={true}
                />
                <span>{selected?.id}</span>
              </span>
            </DrawerTitle>
            <DrawerDescription>
              {selected?.bookingRef} · {selected?.areaName}, Sylhet ·{" "}
              {selected?.createdAt}
            </DrawerDescription>
          </DrawerHeader>

          {selected ? (
            <DrawerBody className="space-y-5 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={STATUS_BADGES[selected.status].variant} dot>
                  {STATUS_BADGES[selected.status].label}
                </Badge>
                <Badge variant={SEVERITY_BADGES[selected.severity].variant}>
                  {SEVERITY_BADGES[selected.severity].label} severity
                </Badge>
                <Badge variant="neutral">{selected.category}</Badge>
              </div>

              <div className="space-y-1.5 rounded-[var(--radius-md)] border border-border-subtle bg-subtle/50 p-3.5">
                <p className="font-semibold text-fg-primary">
                  {selected.subject}
                </p>
                <p className="leading-relaxed text-fg-secondary">
                  {selected.details}
                </p>
                <p className="pt-1 text-fg-muted">
                  <strong className="text-fg-primary">
                    Customer requested:
                  </strong>{" "}
                  {selected.requestedOutcome}
                </p>
              </div>

              <dl className="grid grid-cols-2 gap-3 rounded-[var(--radius-md)] border border-border-subtle p-3.5">
                <div>
                  <dt className="text-fg-muted">Customer</dt>
                  <dd className="mt-0.5 font-semibold text-fg-primary">
                    {selected.customerName}
                  </dd>
                  <dd className="font-mono text-fg-muted">
                    {selected.customerPhoneMasked}
                  </dd>
                </div>
                <div>
                  <dt className="text-fg-muted">Assigned Provider</dt>
                  <dd className="mt-0.5 font-semibold text-fg-primary">
                    {selected.providerName}
                  </dd>
                  <dd className="text-fg-muted">
                    Reviewer: {selected.assignedTo}
                  </dd>
                </div>
              </dl>

              <Input
                label="Recommended demo refund / credit (BDT)"
                type="number"
                min={0}
                placeholder="0"
                value={refundDraft}
                onChange={(e) => setRefundDraft(e.target.value)}
                hint={
                  selected.refundRecommendationBDT
                    ? `Current recommendation: ${formatBDT(selected.refundRecommendationBDT)}`
                    : "Leave 0 if non-monetary follow-up revisit applies."
                }
              />

              <Textarea
                label="Operations resolution note"
                rows={3}
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                placeholder="Document findings from provider & customer calls..."
              />

              <div className="space-y-2 border-t border-border-subtle pt-4">
                <p className="font-semibold text-fg-primary">
                  Update case status (Demo)
                </p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPendingActionStatus("investigating")}
                  >
                    Investigating
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPendingActionStatus("action-proposed")}
                  >
                    Propose Action
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => setPendingActionStatus("resolved")}
                  >
                    Mark Resolved
                  </Button>
                </div>
              </div>
            </DrawerBody>
          ) : null}

          <DrawerFooter>
            <DrawerClose asChild>
              <Button variant="outline">Close</Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>

      {/* Confirmation Dialog */}
      <Dialog
        open={Boolean(pendingActionStatus)}
        onOpenChange={(open) => {
          if (!open) setPendingActionStatus(null);
        }}
      >
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>Confirm complaint update?</DialogTitle>
            <DialogDescription>
              {selected?.id} will be set to &ldquo;
              {pendingActionStatus
                ? STATUS_BADGES[pendingActionStatus].label
                : ""}
              &rdquo; and logged in the Audit Log.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button onClick={confirmStatusTransition}>Confirm (Demo)</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
