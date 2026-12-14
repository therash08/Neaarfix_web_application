"use client";

import * as React from "react";
import {
  Badge,
  Button,
  Dialog,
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
} from "@/components/ui";
import {
  AdminDataTable,
  type AdminColumn,
} from "@/components/admin/admin-data-table";
import { useAdminPortal } from "@/components/admin/admin-portal-context";
import type { AdminCustomerItem } from "@/types/admin";

export default function AdminCustomersPage() {
  const { customers, toggleCustomerStatus } = useAdminPortal();
  const { toast } = useToast();

  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState("all");
  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [confirmToggle, setConfirmToggle] = React.useState(false);

  const selectedCustomer =
    customers.find((c) => c.id === selectedId) ?? null;

  const filtered = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return customers.filter((c) => {
      if (statusFilter !== "all" && c.status !== statusFilter) return false;
      if (q) {
        const hay = `${c.name} ${c.phoneMasked} ${c.email} ${c.primaryArea}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [customers, search, statusFilter]);

  const columns: AdminColumn<AdminCustomerItem>[] = [
    {
      key: "name",
      header: "Customer",
      sortable: true,
      sortValue: (r) => r.name,
      render: (r) => (
        <div>
          <p className="font-medium text-fg-primary">{r.name}</p>
          <p className="font-mono text-[11px] text-fg-muted">{r.phoneMasked}</p>
        </div>
      ),
    },
    {
      key: "area",
      header: "Primary Area",
      sortable: true,
      sortValue: (r) => r.primaryArea,
      render: (r) => <span className="text-fg-secondary">{r.primaryArea}, Sylhet</span>,
    },
    {
      key: "bookings",
      header: "Bookings",
      align: "right",
      sortable: true,
      sortValue: (r) => r.totalBookings,
      render: (r) => <span className="font-mono">{r.totalBookings}</span>,
    },
    {
      key: "lastVisit",
      header: "Last Activity",
      render: (r) => <span className="text-xs text-fg-muted">{r.lastVisit}</span>,
    },
    {
      key: "status",
      header: "Status",
      sortable: true,
      sortValue: (r) => r.status,
      render: (r) => (
        <Badge variant={r.status === "active" ? "success" : "warning"} dot>
          {r.status === "active" ? "Active" : "Flagged"}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <header className="border-b border-border-subtle pb-5">
        <h1 className="font-display text-3xl font-medium text-fg-primary">
          Customer management
        </h1>
        <p className="mt-1 text-sm text-fg-secondary">
          Inspect Sylhet customer accounts, visit counts, and dispatch notes.
          Contact numbers remain masked in list views.
        </p>
      </header>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="max-w-md flex-1">
          <SearchField
            aria-label="Search customers"
            placeholder="Search by name, area, or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onClear={() => setSearch("")}
          />
        </div>
        <div className="w-full sm:w-44">
          <Select
            aria-label="Filter customer status"
            value={statusFilter}
            onValueChange={setStatusFilter}
            options={[
              { value: "all", label: "All statuses" },
              { value: "active", label: "Active" },
              { value: "flagged", label: "Flagged" },
            ]}
          />
        </div>
      </div>

      <AdminDataTable
        caption="Customer accounts table"
        rows={filtered}
        rowKey={(r) => r.id}
        columns={columns}
        onRowClick={(r) => setSelectedId(r.id)}
      />

      <Drawer
        open={selectedCustomer !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedId(null);
        }}
      >
        <DrawerContent side="right">
          {selectedCustomer ? (
            <>
              <DrawerHeader>
                <div className="flex items-center gap-2">
                  <DrawerTitle>{selectedCustomer.name}</DrawerTitle>
                  <Badge
                    variant={
                      selectedCustomer.status === "active"
                        ? "success"
                        : "warning"
                    }
                    dot
                  >
                    {selectedCustomer.status}
                  </Badge>
                </div>
                <DrawerDescription>
                  {selectedCustomer.primaryArea}, Sylhet ·{" "}
                  {selectedCustomer.totalBookings} demo bookings
                </DrawerDescription>
              </DrawerHeader>
              <DrawerBody className="space-y-4 text-xs">
                <dl className="space-y-2.5 rounded-[var(--radius-md)] border border-border-subtle bg-subtle/50 p-4">
                  <div className="flex justify-between gap-2">
                    <dt className="text-fg-muted">Phone (masked)</dt>
                    <dd className="font-mono text-fg-primary">
                      {selectedCustomer.phoneMasked}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-fg-muted">Email</dt>
                    <dd className="font-mono text-fg-primary">
                      {selectedCustomer.email}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-fg-muted">Last activity</dt>
                    <dd className="text-fg-primary">
                      {selectedCustomer.lastVisit}
                    </dd>
                  </div>
                </dl>
                {selectedCustomer.notes ? (
                  <div className="rounded-[var(--radius-md)] border border-border-subtle bg-surface p-3.5">
                    <p className="font-semibold text-fg-primary">
                      Coordination note
                    </p>
                    <p className="mt-1 leading-relaxed text-fg-secondary">
                      {selectedCustomer.notes}
                    </p>
                  </div>
                ) : null}
              </DrawerBody>
              <DrawerFooter className="justify-between">
                <Button
                  variant={
                    selectedCustomer.status === "active"
                      ? "destructive"
                      : "primary"
                  }
                  size="sm"
                  onClick={() => setConfirmToggle(true)}
                >
                  {selectedCustomer.status === "active"
                    ? "Flag account"
                    : "Restore active"}
                </Button>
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

      <Dialog open={confirmToggle} onOpenChange={setConfirmToggle}>
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>
              {selectedCustomer?.status === "active"
                ? "Flag customer account?"
                : "Restore customer account?"}
            </DialogTitle>
            <DialogDescription>
              Updates demo status for {selectedCustomer?.name} and records an
              Audit Log entry.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              variant={
                selectedCustomer?.status === "active"
                  ? "destructive"
                  : "primary"
              }
              onClick={() => {
                if (selectedCustomer) {
                  toggleCustomerStatus(selectedCustomer.id);
                  toast({
                    title: `Updated ${selectedCustomer.name} (demo)`,
                    variant: "info",
                  });
                }
                setConfirmToggle(false);
              }}
            >
              Confirm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
