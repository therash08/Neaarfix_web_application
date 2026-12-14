"use client";

import * as React from "react";
import { Badge, SearchField, Select } from "@/components/ui";
import {
  AdminDataTable,
  type AdminColumn,
} from "@/components/admin/admin-data-table";
import { useAdminPortal } from "@/components/admin/admin-portal-context";
import type { AdminAuditLogEntry } from "@/types/admin";

const MODULE_OPTIONS = [
  { value: "all", label: "All modules" },
  { value: "Bookings", label: "Bookings" },
  { value: "Dispatch", label: "Dispatch" },
  { value: "Customers", label: "Customers" },
  { value: "Technicians", label: "Technicians" },
  { value: "Verification", label: "Verification" },
  { value: "Catalog", label: "Catalog" },
  { value: "Areas", label: "Areas" },
  { value: "Payments", label: "Payments" },
  { value: "Commissions", label: "Commissions" },
  { value: "Reviews", label: "Reviews" },
  { value: "Complaints", label: "Complaints" },
  { value: "Support", label: "Support" },
  { value: "Content", label: "Content" },
  { value: "Notifications", label: "Notifications" },
  { value: "Settings", label: "Settings" },
];

export default function AdminAuditLogPage() {
  const { auditLogs } = useAdminPortal();
  const [search, setSearch] = React.useState("");
  const [moduleFilter, setModuleFilter] = React.useState("all");

  const filtered = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return auditLogs.filter((entry) => {
      if (moduleFilter !== "all" && entry.module !== moduleFilter) return false;
      if (q) {
        const hay =
          `${entry.actor} ${entry.module} ${entry.action} ${entry.target} ${entry.summary}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [auditLogs, search, moduleFilter]);

  const columns: AdminColumn<AdminAuditLogEntry>[] = [
    {
      key: "time",
      header: "Timestamp",
      render: (r) => (
        <span className="font-mono text-xs text-fg-muted whitespace-nowrap">
          {r.timestamp}
        </span>
      ),
    },
    {
      key: "actor",
      header: "Actor",
      sortable: true,
      sortValue: (r) => r.actor,
      render: (r) => (
        <div>
          <p className="text-xs font-medium text-fg-primary">{r.actor}</p>
          <p className="text-[11px] text-fg-muted">{r.role}</p>
        </div>
      ),
    },
    {
      key: "module",
      header: "Module",
      sortable: true,
      sortValue: (r) => r.module,
      render: (r) => <Badge variant="neutral">{r.module}</Badge>,
    },
    {
      key: "action",
      header: "Action & Target",
      sortable: true,
      sortValue: (r) => r.action,
      render: (r) => (
        <div>
          <p className="text-xs font-semibold text-fg-primary">{r.action}</p>
          <p className="font-mono text-[11px] text-brand-ink">{r.target}</p>
        </div>
      ),
    },
    {
      key: "summary",
      header: "Summary",
      render: (r) => (
        <span className="text-xs text-fg-secondary">{r.summary}</span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <header className="border-b border-border-subtle pb-5">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="font-display text-3xl font-medium text-fg-primary">
            Audit log
          </h1>
          <Badge variant="brand">{auditLogs.length} entries</Badge>
        </div>
        <p className="mt-1 text-sm text-fg-secondary">
          Chronological governance record of administrative actions across the
          Nearfix console. Live demo actions append here automatically.
        </p>
      </header>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="max-w-md flex-1">
          <SearchField
            aria-label="Search audit log"
            placeholder="Search actor, action, reference, or summary..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onClear={() => setSearch("")}
          />
        </div>
        <div className="w-full sm:w-48">
          <Select
            aria-label="Filter module"
            value={moduleFilter}
            onValueChange={setModuleFilter}
            options={MODULE_OPTIONS}
          />
        </div>
      </div>

      <AdminDataTable
        caption="Administrative audit log"
        rows={filtered}
        rowKey={(r) => r.id}
        columns={columns}
        pageSize={8}
      />
    </div>
  );
}
