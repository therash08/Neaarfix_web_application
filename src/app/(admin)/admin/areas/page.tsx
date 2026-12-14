"use client";

import * as React from "react";
import { Plus } from "@phosphor-icons/react";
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
  Input,
  Select,
  useToast,
} from "@/components/ui";
import {
  AdminDataTable,
  type AdminColumn,
} from "@/components/admin/admin-data-table";
import { useAdminPortal } from "@/components/admin/admin-portal-context";
import type { AdminAreaItem } from "@/types/admin";

const AREA_BADGE: Record<
  AdminAreaItem["status"],
  { label: string; variant: BadgeVariant }
> = {
  active: { label: "Active", variant: "success" },
  planned: { label: "Planned", variant: "brand" },
  paused: { label: "Paused", variant: "warning" },
};

export default function AdminAreasPage() {
  const { areas, upsertArea } = useAdminPortal();
  const { toast } = useToast();

  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [isNew, setIsNew] = React.useState(true);
  const [form, setForm] = React.useState<AdminAreaItem>({
    id: "",
    name: "",
    nameBn: "",
    postalRange: "",
    dispatchHub: "Sylhet Central Coordination",
    activeTechnicians: 0,
    status: "planned",
  });
  const [error, setError] = React.useState<string | undefined>();

  const openCreate = () => {
    setIsNew(true);
    setForm({
      id: "",
      name: "",
      nameBn: "",
      postalRange: "",
      dispatchHub: "Sylhet Central Coordination",
      activeTechnicians: 0,
      status: "planned",
    });
    setError(undefined);
    setDialogOpen(true);
  };

  const openEdit = (area: AdminAreaItem) => {
    setIsNew(false);
    setForm(area);
    setError(undefined);
    setDialogOpen(true);
  };

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    if (form.name.trim().length < 2) {
      setError("Enter Sylhet neighborhood name.");
      return;
    }
    const id =
      form.id ||
      form.name
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-");

    upsertArea(
      {
        ...form,
        id,
        name: form.name.trim(),
        nameBn: form.nameBn.trim() || form.name.trim(),
        postalRange: form.postalRange.trim() || "3100",
      },
      isNew,
    );
    toast({
      title: `${isNew ? "Added" : "Updated"} ${form.name.trim()}`,
      variant: "success",
    });
    setDialogOpen(false);
  };

  const columns: AdminColumn<AdminAreaItem>[] = [
    {
      key: "name",
      header: "Neighborhood",
      sortable: true,
      sortValue: (r) => r.name,
      render: (r) => (
        <div>
          <p className="font-medium text-fg-primary">{r.name}</p>
          <p lang="bn" className="text-xs text-fg-muted">
            {r.nameBn}
          </p>
        </div>
      ),
    },
    {
      key: "postal",
      header: "Postal Code",
      render: (r) => <span className="font-mono text-xs">{r.postalRange}</span>,
    },
    {
      key: "hub",
      header: "Dispatch Hub",
      sortable: true,
      sortValue: (r) => r.dispatchHub,
      render: (r) => <span className="text-xs text-fg-secondary">{r.dispatchHub}</span>,
    },
    {
      key: "techs",
      header: "Technicians",
      align: "right",
      sortable: true,
      sortValue: (r) => r.activeTechnicians,
      render: (r) => <span className="font-mono">{r.activeTechnicians}</span>,
    },
    {
      key: "status",
      header: "Coverage",
      sortable: true,
      sortValue: (r) => r.status,
      render: (r) => (
        <Badge variant={AREA_BADGE[r.status].variant} dot>
          {AREA_BADGE[r.status].label}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-5 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-3xl font-medium text-fg-primary">
            Sylhet locations &amp; service areas
          </h1>
          <p className="mt-1 text-sm text-fg-secondary">
            Manage editable Sylhet City sample neighborhoods (status here reflects demo frontend options, not verified live coverage). Click an area to edit.
          </p>
        </div>
        <Button
          size="sm"
          leftIcon={<Plus size={14} aria-hidden={true} />}
          onClick={openCreate}
        >
          Add Sylhet area
        </Button>
      </header>

      <AdminDataTable
        caption="Sylhet sample service areas"
        rows={areas}
        rowKey={(r) => r.id}
        columns={columns}
        pageSize={10}
        onRowClick={openEdit}
      />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>
              {isNew ? "Add Sylhet sample area" : `Edit ${form.name}`}
            </DialogTitle>
            <DialogDescription>
              Updates Sylhet sample location status in frontend demo state.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSave} noValidate>
            <DialogBody className="space-y-4">
              <Input
                label="Area name (English)"
                placeholder="e.g., Kumarpara"
                required
                value={form.name}
                onChange={(e) => {
                  setForm((p) => ({ ...p, name: e.target.value }));
                  setError(undefined);
                }}
                error={error}
              />
              <Input
                label="Bangla name"
                placeholder="e.g., কুমারপাড়া"
                value={form.nameBn}
                onChange={(e) =>
                  setForm((p) => ({ ...p, nameBn: e.target.value }))
                }
              />
              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="Postal range"
                  placeholder="3100"
                  value={form.postalRange}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, postalRange: e.target.value }))
                  }
                />
                <Select
                  label="Coverage status"
                  value={form.status}
                  onValueChange={(v) =>
                    setForm((p) => ({
                      ...p,
                      status: v as AdminAreaItem["status"],
                    }))
                  }
                  options={[
                    { value: "active", label: "Active" },
                    { value: "planned", label: "Planned" },
                    { value: "paused", label: "Paused" },
                  ]}
                />
              </div>
              <Input
                label="Assigned dispatch hub"
                value={form.dispatchHub}
                onChange={(e) =>
                  setForm((p) => ({ ...p, dispatchHub: e.target.value }))
                }
              />
            </DialogBody>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button type="submit">Save zone</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
