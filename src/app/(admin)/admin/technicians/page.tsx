"use client";

import * as React from "react";
import { Plus } from "@phosphor-icons/react";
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
import { MOCK_SERVICE_CATEGORIES } from "@/data/mock-services";
import type { AdminTechnicianItem } from "@/types/admin";
import type { ServiceCategorySlug } from "@/types/domain";

export default function AdminTechniciansPage() {
  const { technicians, addTechnician, setTechnicianVerification } =
    useAdminPortal();
  const { toast } = useToast();

  const [search, setSearch] = React.useState("");
  const [tradeFilter, setTradeFilter] = React.useState("all");
  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [addOpen, setAddOpen] = React.useState(false);
  const [suspendConfirmOpen, setSuspendConfirmOpen] = React.useState(false);

  // Add technician form
  const [newName, setNewName] = React.useState("");
  const [newTrade, setNewTrade] = React.useState<ServiceCategorySlug>("ac-repair");
  const [newZones, setNewZones] = React.useState("Zindabazar, Ambarkhana");
  const [newExp, setNewExp] = React.useState("4");
  const [formError, setFormError] = React.useState<string | undefined>();

  const selectedTech = technicians.find((t) => t.id === selectedId) ?? null;

  const filtered = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return technicians.filter((t) => {
      if (tradeFilter !== "all" && t.trade !== tradeFilter) return false;
      if (q) {
        const hay =
          `${t.badgeCode} ${t.name} ${t.tradeLabel} ${t.zones.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [technicians, search, tradeFilter]);

  const handleAddTechnician = (event: React.FormEvent) => {
    event.preventDefault();
    if (newName.trim().length < 2) {
      setFormError("Enter technician full name.");
      return;
    }
    const tradeMeta = MOCK_SERVICE_CATEGORIES.find((c) => c.slug === newTrade);
    const badgeCode = `NF-P${Math.floor(400 + Math.random() * 500)}`;
    addTechnician({
      badgeCode,
      name: newName.trim(),
      phoneMasked: "+880 1710-***000",
      trade: newTrade,
      tradeLabel: tradeMeta?.name ?? newTrade,
      zones: newZones
        .split(",")
        .map((z) => z.trim())
        .filter(Boolean),
      experienceYears: Math.max(1, Number(newExp) || 2),
      onDuty: true,
      verificationStatus: "verified",
    });
    toast({
      title: `Added ${newName.trim()} (${badgeCode})`,
      description: "Logged to Admin Audit Trail (demo).",
      variant: "success",
    });
    setNewName("");
    setFormError(undefined);
    setAddOpen(false);
  };

  const columns: AdminColumn<AdminTechnicianItem>[] = [
    {
      key: "badge",
      header: "Technician",
      sortable: true,
      sortValue: (r) => r.name,
      render: (r) => (
        <div>
          <p className="font-medium text-fg-primary">{r.name}</p>
          <p className="font-mono text-[11px] text-fg-muted">
            {r.badgeCode} · {r.phoneMasked}
          </p>
        </div>
      ),
    },
    {
      key: "trade",
      header: "Trade",
      sortable: true,
      sortValue: (r) => r.tradeLabel,
      render: (r) => (
        <div>
          <p className="text-fg-primary">{r.tradeLabel}</p>
          <p className="text-xs text-fg-muted">{r.experienceYears} yrs exp</p>
        </div>
      ),
    },
    {
      key: "zones",
      header: "Sylhet Areas",
      render: (r) => (
        <span className="text-xs text-fg-secondary">{r.zones.join(", ")}</span>
      ),
    },
    {
      key: "jobs",
      header: "Jobs Today",
      align: "right",
      sortable: true,
      sortValue: (r) => r.activeJobsToday,
      render: (r) => <span className="font-mono">{r.activeJobsToday}</span>,
    },
    {
      key: "status",
      header: "Status",
      sortable: true,
      sortValue: (r) => r.verificationStatus,
      render: (r) => (
        <div className="flex flex-wrap gap-1.5">
          <Badge
            variant={
              r.verificationStatus === "verified"
                ? "success"
                : r.verificationStatus === "suspended"
                  ? "danger"
                  : "warning"
            }
            dot
          >
            {r.verificationStatus}
          </Badge>
          {r.verificationStatus === "verified" ? (
            <Badge variant={r.onDuty ? "brand" : "neutral"}>
              {r.onDuty ? "On Duty" : "Off"}
            </Badge>
          ) : null}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-5 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-3xl font-medium text-fg-primary">
            Provider &amp; technician management
          </h1>
          <p className="mt-1 text-sm text-fg-secondary">
            Manage verified Sylhet service providers, active neighborhoods,
            duty status, and account standing.
          </p>
        </div>

        <Button
          size="sm"
          leftIcon={<Plus size={14} aria-hidden={true} />}
          onClick={() => {
            setFormError(undefined);
            setAddOpen(true);
          }}
        >
          Add provider
        </Button>
      </header>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="max-w-md flex-1">
          <SearchField
            aria-label="Search providers"
            placeholder="Search badge, name, trade, or Sylhet area..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onClear={() => setSearch("")}
          />
        </div>
        <div className="w-full sm:w-48">
          <Select
            aria-label="Filter by trade"
            value={tradeFilter}
            onValueChange={setTradeFilter}
            options={[
              { value: "all", label: "All trades" },
              ...MOCK_SERVICE_CATEGORIES.map((c) => ({
                value: c.slug,
                label: c.name,
              })),
            ]}
          />
        </div>
      </div>

      <AdminDataTable
        caption="Technicians roster"
        rows={filtered}
        rowKey={(r) => r.id}
        columns={columns}
        onRowClick={(r) => setSelectedId(r.id)}
      />

      {/* Technician Detail Drawer */}
      <Drawer
        open={selectedTech !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedId(null);
        }}
      >
        <DrawerContent side="right">
          {selectedTech ? (
            <>
              <DrawerHeader>
                <div className="flex items-center gap-2">
                  <DrawerTitle>{selectedTech.name}</DrawerTitle>
                  <Badge variant="neutral" className="font-mono">
                    {selectedTech.badgeCode}
                  </Badge>
                </div>
                <DrawerDescription>
                  {selectedTech.tradeLabel} · {selectedTech.experienceYears} yrs
                  experience
                </DrawerDescription>
              </DrawerHeader>
              <DrawerBody className="space-y-4 text-xs">
                <dl className="space-y-2.5 rounded-[var(--radius-md)] border border-border-subtle bg-subtle/50 p-4">
                  <div className="flex justify-between gap-2">
                    <dt className="text-fg-muted">Status</dt>
                    <dd className="font-medium capitalize text-fg-primary">
                      {selectedTech.verificationStatus}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-fg-muted">Duty status</dt>
                    <dd className="font-medium text-fg-primary">
                      {selectedTech.onDuty ? "On Duty" : "Off Duty"}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-fg-muted">Assigned zones</dt>
                    <dd className="text-right font-medium text-fg-primary">
                      {selectedTech.zones.join(", ")}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-fg-muted">Jobs today</dt>
                    <dd className="font-mono font-semibold text-fg-primary">
                      {selectedTech.activeJobsToday}
                    </dd>
                  </div>
                </dl>
              </DrawerBody>
              <DrawerFooter className="justify-between">
                <Button
                  variant={
                    selectedTech.verificationStatus === "suspended"
                      ? "primary"
                      : "destructive"
                  }
                  size="sm"
                  onClick={() => setSuspendConfirmOpen(true)}
                >
                  {selectedTech.verificationStatus === "suspended"
                    ? "Reactivate"
                    : "Suspend"}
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

      {/* Add Technician Dialog */}
      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>Add Sylhet provider (Demo)</DialogTitle>
            <DialogDescription>
              Adds a verified provider record to local session state.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAddTechnician} noValidate>
            <DialogBody className="space-y-4">
              <Input
                label="Full name"
                placeholder="e.g., Kamal Hossain"
                required
                value={newName}
                onChange={(e) => {
                  setNewName(e.target.value);
                  setFormError(undefined);
                }}
                error={formError}
              />
              <Select
                label="Primary trade"
                value={newTrade}
                onValueChange={(v) => setNewTrade(v as ServiceCategorySlug)}
                options={MOCK_SERVICE_CATEGORIES.map((c) => ({
                  value: c.slug,
                  label: c.name,
                }))}
              />
              <Input
                label="Sylhet areas (comma-separated)"
                value={newZones}
                onChange={(e) => setNewZones(e.target.value)}
              />
              <Input
                label="Years of experience"
                type="number"
                min={1}
                max={30}
                value={newExp}
                onChange={(e) => setNewExp(e.target.value)}
              />
            </DialogBody>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button type="submit">Add technician</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Suspend / Reactivate Confirmation */}
      <Dialog open={suspendConfirmOpen} onOpenChange={setSuspendConfirmOpen}>
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>
              {selectedTech?.verificationStatus === "suspended"
                ? "Reactivate technician?"
                : "Suspend technician from dispatch?"}
            </DialogTitle>
            <DialogDescription>
              Updates standing for {selectedTech?.name} ({selectedTech?.badgeCode})
              and appends an entry to the Audit Log.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              variant={
                selectedTech?.verificationStatus === "suspended"
                  ? "primary"
                  : "destructive"
              }
              onClick={() => {
                if (selectedTech) {
                  const next =
                    selectedTech.verificationStatus === "suspended"
                      ? "verified"
                      : "suspended";
                  setTechnicianVerification(selectedTech.id, next);
                  toast({
                    title: `${selectedTech.name} marked ${next}`,
                    variant: next === "verified" ? "success" : "warning",
                  });
                }
                setSuspendConfirmOpen(false);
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
