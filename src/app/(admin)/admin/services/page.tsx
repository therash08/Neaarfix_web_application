"use client";

import * as React from "react";
import { Plus } from "@phosphor-icons/react";
import {
  Badge,
  Button,
  Checkbox,
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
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
import {
  AVAILABILITY_LABELS,
  MOCK_SERVICE_CATEGORIES,
} from "@/data/mock-services";
import {
  formatServicePrice,
  PRICING_MODEL_LABELS,
} from "@/data/service-pricing";
import { formatDurationMinutes } from "@/lib/format";
import type { AdminServicePricingItem } from "@/types/admin";
import type {
  ServiceAvailabilityTier,
  ServiceCategorySlug,
  ServicePricingModel,
} from "@/types/domain";

export default function AdminServicesPricingPage() {
  const { services, upsertServicePricing } = useAdminPortal();
  const { toast } = useToast();

  const [search, setSearch] = React.useState("");
  const [catFilter, setCatFilter] = React.useState("all");
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [isNew, setIsNew] = React.useState(true);
  const [form, setForm] = React.useState<AdminServicePricingItem>({
    id: "",
    title: "",
    titleBn: "",
    category: "ac-repair",
    pricingModel: "range",
    minBDT: 500,
    maxBDT: 800,
    durationMinutes: 60,
    availability: "same-day",
    active: true,
  });
  const [error, setError] = React.useState<string | undefined>();

  const filtered = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return services.filter((s) => {
      if (catFilter !== "all" && s.category !== catFilter) return false;
      if (q) {
        const hay = `${s.title} ${s.titleBn} ${s.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [services, search, catFilter]);

  const openCreate = () => {
    setIsNew(true);
    setForm({
      id: `svc-demo-${Date.now()}`,
      title: "",
      titleBn: "",
      category: "ac-repair",
      pricingModel: "range",
      minBDT: 500,
      maxBDT: 800,
      durationMinutes: 60,
      availability: "same-day",
      active: true,
    });
    setError(undefined);
    setDialogOpen(true);
  };

  const openEdit = (item: AdminServicePricingItem) => {
    setIsNew(false);
    setForm(item);
    setError(undefined);
    setDialogOpen(true);
  };

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    if (form.title.trim().length < 3) {
      setError("Enter a service title.");
      return;
    }
    if (
      form.pricingModel !== "quote" &&
      (form.minBDT <= 0 || form.maxBDT < form.minBDT)
    ) {
      setError("Maximum BDT estimate must be greater than or equal to minimum.");
      return;
    }
    const normalizedMin = form.pricingModel === "quote" ? 0 : form.minBDT;
    const normalizedMax =
      form.pricingModel === "quote"
        ? 0
        : form.pricingModel === "fixed"
          ? form.minBDT
          : form.maxBDT;
    upsertServicePricing(
      {
        ...form,
        title: form.title.trim(),
        titleBn: form.titleBn.trim(),
        minBDT: normalizedMin,
        maxBDT: normalizedMax,
      },
      isNew,
    );
    toast({
      title: `${isNew ? "Created" : "Updated"} "${form.title.trim()}"`,
      description: "Saved to demo catalog and Audit Log.",
      variant: "success",
    });
    setDialogOpen(false);
  };

  const columns: AdminColumn<AdminServicePricingItem>[] = [
    {
      key: "title",
      header: "Service",
      sortable: true,
      sortValue: (r) => r.title,
      render: (r) => (
        <div>
          <p className="font-medium text-fg-primary">{r.title}</p>
          <p lang="bn" className="text-xs text-fg-muted">
            {r.titleBn}
          </p>
        </div>
      ),
    },
    {
      key: "category",
      header: "Trade",
      sortable: true,
      sortValue: (r) => r.category,
      render: (r) => <Badge variant="neutral">{r.category}</Badge>,
    },
    {
      key: "pricingModel",
      header: "Model",
      sortable: true,
      sortValue: (r) => r.pricingModel,
      render: (r) => (
        <span className="text-xs text-fg-secondary">
          {PRICING_MODEL_LABELS[r.pricingModel].shortEn}
        </span>
      ),
    },
    {
      key: "estimate",
      header: "Demo Estimate (BDT)",
      align: "right",
      sortable: true,
      sortValue: (r) => r.minBDT,
      render: (r) => (
        <span className="font-mono text-xs font-semibold tabular-nums text-fg-primary">
          {formatServicePrice(r.minBDT, r.maxBDT, r.pricingModel, "en")}
        </span>
      ),
    },
    {
      key: "duration",
      header: "Duration",
      align: "right",
      sortable: true,
      sortValue: (r) => r.durationMinutes,
      render: (r) => (
        <span className="text-xs text-fg-secondary">
          {formatDurationMinutes(r.durationMinutes)}
        </span>
      ),
    },
    {
      key: "availability",
      header: "Dispatch Tier",
      render: (r) => (
        <span className="text-xs text-fg-secondary">
          {AVAILABILITY_LABELS[r.availability]}
        </span>
      ),
    },
    {
      key: "active",
      header: "Status",
      render: (r) => (
        <Badge variant={r.active ? "success" : "neutral"} dot>
          {r.active ? "Active" : "Paused"}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-5 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-3xl font-medium text-fg-primary">
            Services &amp; pricing management
          </h1>
          <p className="mt-1 text-sm text-fg-secondary">
            Configure sample BDT labor ranges, duration estimates, and dispatch
            tiers. Click any row to edit.
          </p>
        </div>
        <Button
          size="sm"
          leftIcon={<Plus size={14} aria-hidden={true} />}
          onClick={openCreate}
        >
          Add service
        </Button>
      </header>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="max-w-md flex-1">
          <SearchField
            aria-label="Search services"
            placeholder="Search service title or trade..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onClear={() => setSearch("")}
          />
        </div>
        <div className="w-full sm:w-48">
          <Select
            aria-label="Filter trade"
            value={catFilter}
            onValueChange={setCatFilter}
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
        caption="Services and sample pricing table"
        rows={filtered}
        rowKey={(r) => r.id}
        columns={columns}
        pageSize={8}
        onRowClick={openEdit}
      />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>
              {isNew ? "Add service & sample pricing" : "Edit service pricing"}
            </DialogTitle>
            <DialogDescription>
              Maintains transparent sample BDT ranges shown during booking.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSave} noValidate>
            <DialogBody className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                  label="Service title (English)"
                  required
                  value={form.title}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, title: e.target.value }));
                    setError(undefined);
                  }}
                />
                <Input
                  label="Bangla title"
                  value={form.titleBn}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, titleBn: e.target.value }))
                  }
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Select
                  label="Category"
                  value={form.category}
                  onValueChange={(v) =>
                    setForm((p) => ({
                      ...p,
                      category: v as ServiceCategorySlug,
                    }))
                  }
                  options={MOCK_SERVICE_CATEGORIES.map((c) => ({
                    value: c.slug,
                    label: c.name,
                  }))}
                />
                <Select
                  label="Dispatch tier"
                  value={form.availability}
                  onValueChange={(v) =>
                    setForm((p) => ({
                      ...p,
                      availability: v as ServiceAvailabilityTier,
                    }))
                  }
                  options={[
                    { value: "same-day", label: "Same-day slots" },
                    { value: "next-day", label: "Next-day slots" },
                    { value: "scheduled", label: "Scheduled survey" },
                  ]}
                />
              </div>

              <Select
                label="Pricing model"
                value={form.pricingModel}
                onValueChange={(v) =>
                  setForm((p) => ({
                    ...p,
                    pricingModel: v as ServicePricingModel,
                    ...(v === "quote"
                      ? { minBDT: 0, maxBDT: 0 }
                      : v === "fixed"
                        ? { maxBDT: p.minBDT || 500 }
                        : {}),
                  }))
                }
                options={[
                  { value: "fixed", label: "Fixed estimate" },
                  { value: "starting", label: "Starting estimate" },
                  { value: "range", label: "Estimated range" },
                  { value: "inspection", label: "Inspection / diagnosis" },
                  { value: "quote", label: "Quote-based (Request a quote)" },
                ]}
              />

              <div className="grid grid-cols-3 gap-3">
                <Input
                  label="Min BDT (৳)"
                  type="number"
                  min={form.pricingModel === "quote" ? 0 : 100}
                  disabled={form.pricingModel === "quote"}
                  value={String(form.minBDT)}
                  onChange={(e) => {
                    const nextMin = Number(e.target.value) || 0;
                    setForm((p) => ({
                      ...p,
                      minBDT: nextMin,
                      maxBDT: p.pricingModel === "fixed" ? nextMin : p.maxBDT,
                    }));
                  }}
                />
                <Input
                  label="Max BDT (৳)"
                  type="number"
                  min={form.pricingModel === "quote" ? 0 : 100}
                  disabled={
                    form.pricingModel === "quote" ||
                    form.pricingModel === "fixed"
                  }
                  value={String(form.maxBDT)}
                  onChange={(e) =>
                    setForm((p) => ({
                      ...p,
                      maxBDT: Number(e.target.value) || 0,
                    }))
                  }
                />
                <Input
                  label="Duration (min)"
                  type="number"
                  min={15}
                  value={String(form.durationMinutes)}
                  onChange={(e) =>
                    setForm((p) => ({
                      ...p,
                      durationMinutes: Number(e.target.value) || 30,
                    }))
                  }
                />
              </div>

              <Checkbox
                label="Service active and bookable"
                checked={form.active}
                onCheckedChange={(v) =>
                  setForm((p) => ({ ...p, active: v === true }))
                }
              />

              {error ? (
                <p role="alert" className="text-xs text-danger-fg">
                  {error}
                </p>
              ) : null}
            </DialogBody>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button type="submit">Save service</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
