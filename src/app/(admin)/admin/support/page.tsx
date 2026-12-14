"use client";

import * as React from "react";
import {
  Badge,
  type BadgeVariant,
  Button,
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  Input,
  LinkButton,
  SearchField,
  Select,
  useToast,
} from "@/components/ui";
import {
  AdminDataTable,
  type AdminColumn,
} from "@/components/admin/admin-data-table";
import { useAdminPortal } from "@/components/admin/admin-portal-context";
import type { AdminSupportDisputeItem } from "@/types/admin";

const DISP_BADGE: Record<
  AdminSupportDisputeItem["status"],
  { label: string; variant: BadgeVariant }
> = {
  open: { label: "Open", variant: "warning" },
  "in-review": { label: "In Review", variant: "brand" },
  escalated: { label: "Escalated", variant: "danger" },
  resolved: { label: "Resolved", variant: "success" },
};

export default function AdminSupportDisputesPage() {
  const { disputes, updateDispute } = useAdminPortal();
  const { toast } = useToast();

  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState("all");
  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [nextStatus, setNextStatus] =
    React.useState<AdminSupportDisputeItem["status"]>("in-review");
  const [resolutionNote, setResolutionNote] = React.useState("");

  const selected = disputes.find((d) => d.id === selectedId) ?? null;

  const openTicket = (item: AdminSupportDisputeItem) => {
    setSelectedId(item.id);
    setNextStatus(item.status);
    setResolutionNote(item.resolutionNote ?? "");
  };

  const filtered = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return disputes.filter((d) => {
      if (statusFilter !== "all" && d.status !== statusFilter) return false;
      if (q) {
        const hay = `${d.id} ${d.bookingRef ?? ""} ${d.reporterName} ${d.subject}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [disputes, search, statusFilter]);

  const handleSaveTicket = (event: React.FormEvent) => {
    event.preventDefault();
    if (!selected) return;
    updateDispute(
      selected.id,
      nextStatus,
      resolutionNote.trim() || undefined,
    );
    toast({
      title: `Updated ticket ${selected.id} → ${DISP_BADGE[nextStatus].label}`,
      description: "Logged in Admin Audit Trail.",
      variant: "success",
    });
    setSelectedId(null);
  };

  const columns: AdminColumn<AdminSupportDisputeItem>[] = [
    {
      key: "id",
      header: "Ticket / Booking",
      sortable: true,
      sortValue: (r) => r.id,
      render: (r) => (
        <div>
          <p className="font-mono text-xs font-medium text-brand-ink">{r.id}</p>
          {r.bookingRef ? (
            <p className="font-mono text-[11px] text-fg-muted">{r.bookingRef}</p>
          ) : null}
        </div>
      ),
    },
    {
      key: "subject",
      header: "Subject & Reporter",
      render: (r) => (
        <div>
          <p className="font-medium text-fg-primary">{r.subject}</p>
          <p className="text-xs text-fg-muted">
            {r.reporterType}: {r.reporterName} · {r.category}
          </p>
        </div>
      ),
    },
    {
      key: "priority",
      header: "Priority",
      sortable: true,
      sortValue: (r) => r.priority,
      render: (r) => (
        <Badge variant={r.priority === "high" ? "danger" : "neutral"}>
          {r.priority === "high" ? "High" : "Normal"}
        </Badge>
      ),
    },
    {
      key: "status",
      header: "Status",
      sortable: true,
      sortValue: (r) => r.status,
      render: (r) => (
        <Badge variant={DISP_BADGE[r.status].variant} dot>
          {DISP_BADGE[r.status].label}
        </Badge>
      ),
    },
    {
      key: "created",
      header: "Opened",
      render: (r) => <span className="text-xs text-fg-muted">{r.createdAt}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-5 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-3xl font-medium text-fg-primary">
            Support tickets &amp; disputes
          </h1>
          <p className="mt-1 text-sm text-fg-secondary">
            Triage Sylhet customer and provider issues, log resolution notes,
            and track billing disputes.
          </p>
        </div>
        <LinkButton href="/admin/complaints" variant="outline" size="sm">
          Customer Complaints
        </LinkButton>
      </header>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="max-w-md flex-1">
          <SearchField
            aria-label="Search tickets"
            placeholder="Search ticket ID, booking ref, reporter, subject..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onClear={() => setSearch("")}
          />
        </div>
        <div className="w-full sm:w-44">
          <Select
            aria-label="Filter ticket status"
            value={statusFilter}
            onValueChange={setStatusFilter}
            options={[
              { value: "all", label: "All tickets" },
              { value: "open", label: "Open" },
              { value: "in-review", label: "In Review" },
              { value: "escalated", label: "Escalated" },
              { value: "resolved", label: "Resolved" },
            ]}
          />
        </div>
      </div>

      <AdminDataTable
        caption="Support tickets and disputes"
        rows={filtered}
        rowKey={(r) => r.id}
        columns={columns}
        onRowClick={openTicket}
      />

      <Drawer
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedId(null);
        }}
      >
        <DrawerContent side="right">
          {selected ? (
            <form
              onSubmit={handleSaveTicket}
              className="flex flex-1 flex-col overflow-hidden"
            >
              <DrawerHeader>
                <div className="flex items-center gap-2">
                  <DrawerTitle className="font-mono">{selected.id}</DrawerTitle>
                  <Badge variant={DISP_BADGE[selected.status].variant} dot>
                    {DISP_BADGE[selected.status].label}
                  </Badge>
                </div>
                <DrawerDescription>
                  {selected.reporterType}: {selected.reporterName}
                  {selected.bookingRef ? ` · ${selected.bookingRef}` : ""}
                </DrawerDescription>
              </DrawerHeader>
              <DrawerBody className="space-y-4 text-sm">
                <div>
                  <p className="font-semibold text-fg-primary">
                    {selected.subject}
                  </p>
                  <p className="mt-1.5 rounded-[var(--radius-md)] border border-border-subtle bg-subtle/50 p-3.5 text-xs leading-relaxed text-fg-secondary">
                    {selected.message}
                  </p>
                </div>

                <Select
                  label="Ticket status"
                  value={nextStatus}
                  onValueChange={(v) =>
                    setNextStatus(v as AdminSupportDisputeItem["status"])
                  }
                  options={[
                    { value: "open", label: "Open" },
                    { value: "in-review", label: "In Review" },
                    { value: "escalated", label: "Escalated" },
                    { value: "resolved", label: "Resolved" },
                  ]}
                />

                <Input
                  label="Coordinator resolution note"
                  placeholder="Record resolution or dispatch action taken..."
                  value={resolutionNote}
                  onChange={(e) => setResolutionNote(e.target.value)}
                />
              </DrawerBody>
              <DrawerFooter>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedId(null)}
                >
                  Cancel
                </Button>
                <Button type="submit" size="sm">
                  Save update
                </Button>
              </DrawerFooter>
            </form>
          ) : null}
        </DrawerContent>
      </Drawer>
    </div>
  );
}
