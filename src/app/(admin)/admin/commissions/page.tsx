"use client";

import * as React from "react";
import { Calculator, Info, Percent } from "@phosphor-icons/react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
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
  LinkButton,
  SearchField,
  Textarea,
  useToast,
} from "@/components/ui";
import {
  AdminDataTable,
  type AdminColumn,
} from "@/components/admin/admin-data-table";
import { useAdminPortal } from "@/components/admin/admin-portal-context";
import { formatBDT } from "@/lib/format";
import type { AdminCommissionRule } from "@/types/admin";

export default function AdminCommissionsPage() {
  const {
    commissionRules,
    settings,
    updateCommissionRule,
    applyGlobalCommissionPct,
  } = useAdminPortal();
  const { toast } = useToast();

  const [search, setSearch] = React.useState("");
  const [globalPctDraft, setGlobalPctDraft] = React.useState(
    String(100 - settings.technicianSharePercent),
  );
  const [globalConfirmOpen, setGlobalConfirmOpen] = React.useState(false);

  // Interactive BDT Commission Calculator state
  const [calcLaborBDT, setCalcLaborBDT] = React.useState("1500");
  const [calcPartsBDT, setCalcPartsBDT] = React.useState("450");
  const [calcCategoryId, setCalcCategoryId] = React.useState(
    commissionRules[0]?.id ?? "com-ac-repair",
  );

  // Edit category rule dialog state
  const [editingRule, setEditingRule] =
    React.useState<AdminCommissionRule | null>(null);
  const [pctDraft, setPctDraft] = React.useState("20");
  const [minFeeDraft, setMinFeeDraft] = React.useState("100");
  const [noteDraft, setNoteDraft] = React.useState("");
  const [activeDraft, setActiveDraft] = React.useState(true);
  const [formError, setFormError] = React.useState<string>();

  const filteredRules = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return commissionRules;
    return commissionRules.filter(
      (r) =>
        r.categoryLabel.toLowerCase().includes(q) ||
        r.note.toLowerCase().includes(q),
    );
  }, [commissionRules, search]);

  const activeCount = commissionRules.filter((r) => r.active).length;
  const avgCommissionPct = React.useMemo(() => {
    const active = commissionRules.filter((r) => r.active);
    if (active.length === 0) return 0;
    return (
      active.reduce((sum, r) => sum + r.platformCommissionPct, 0) /
      active.length
    ).toFixed(1);
  }, [commissionRules]);

  const selectedCalcRule =
    commissionRules.find((r) => r.id === calcCategoryId) ?? commissionRules[0];
  const laborNum = Math.max(0, Number(calcLaborBDT) || 0);
  const partsNum = Math.max(0, Number(calcPartsBDT) || 0);
  const rawPlatformFee = selectedCalcRule
    ? Math.round((laborNum * selectedCalcRule.platformCommissionPct) / 100)
    : 0;
  const platformFeeBDT =
    laborNum > 0 && selectedCalcRule
      ? Math.max(rawPlatformFee, Math.min(laborNum, selectedCalcRule.minFeeBDT))
      : 0;
  const providerPayoutBDT = Math.max(0, laborNum - platformFeeBDT) + partsNum;

  const openEditDialog = (rule: AdminCommissionRule) => {
    setEditingRule(rule);
    setPctDraft(String(rule.platformCommissionPct));
    setMinFeeDraft(String(rule.minFeeBDT));
    setNoteDraft(rule.note);
    setActiveDraft(rule.active);
    setFormError(undefined);
  };

  const handleSaveRule = (event: React.FormEvent) => {
    event.preventDefault();
    if (!editingRule) return;
    const pct = Number(pctDraft);
    const minFee = Number(minFeeDraft);
    if (!Number.isFinite(pct) || pct < 5 || pct > 40) {
      setFormError("Enter a platform commission percentage between 5% and 40%.");
      return;
    }
    if (!Number.isFinite(minFee) || minFee < 0 || minFee > 1000) {
      setFormError("Minimum fee floor must be between ৳0 and ৳1,000.");
      return;
    }
    updateCommissionRule(editingRule.id, {
      platformCommissionPct: Math.round(pct),
      minFeeBDT: Math.round(minFee),
      note: noteDraft.trim(),
      active: activeDraft,
    });
    toast({
      title: `Commission rule updated: ${editingRule.categoryLabel} (Demo)`,
      description: `Set to ${Math.round(pct)}% platform / ${100 - Math.round(pct)}% provider share.`,
      variant: "success",
    });
    setEditingRule(null);
  };

  const handleApplyGlobal = () => {
    const pct = Number(globalPctDraft);
    if (!Number.isFinite(pct) || pct < 5 || pct > 40) {
      toast({
        title: "Invalid percentage",
        description: "Global platform commission must be between 5% and 40%.",
        variant: "error",
      });
      return;
    }
    applyGlobalCommissionPct(pct);
    setGlobalConfirmOpen(false);
    toast({
      title: `Global demo default applied: ${Math.round(pct)}% platform share`,
      variant: "success",
    });
  };

  const columns: AdminColumn<AdminCommissionRule>[] = [
    {
      key: "category",
      header: "Service Category",
      sortable: true,
      sortValue: (r) => r.categoryLabel,
      render: (r) => (
        <div>
          <p className="text-xs font-semibold text-fg-primary">
            {r.categoryLabel}
          </p>
          <p className="mt-0.5 line-clamp-1 text-[11px] text-fg-muted">
            {r.note}
          </p>
        </div>
      ),
    },
    {
      key: "platform",
      header: "Platform Fee",
      align: "right",
      sortable: true,
      sortValue: (r) => r.platformCommissionPct,
      render: (r) => (
        <span className="font-mono text-xs font-semibold text-fg-primary">
          {r.platformCommissionPct}%
        </span>
      ),
    },
    {
      key: "provider",
      header: "Provider Share",
      align: "right",
      sortable: true,
      sortValue: (r) => r.providerSharePct,
      render: (r) => (
        <span className="font-mono text-xs font-semibold text-success-fg">
          {r.providerSharePct}%
        </span>
      ),
    },
    {
      key: "minFee",
      header: "Min Floor",
      align: "right",
      sortable: true,
      sortValue: (r) => r.minFeeBDT,
      render: (r) => (
        <span className="font-mono text-xs text-fg-secondary">
          {formatBDT(r.minFeeBDT)}
        </span>
      ),
    },
    {
      key: "parts",
      header: "Parts Fee",
      align: "right",
      render: (r) => (
        <span className="font-mono text-xs text-fg-muted">
          {r.partsCommissionPct}%
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (r) => (
        <Badge variant={r.active ? "success" : "neutral"}>
          {r.active ? "Active (Demo)" : "Paused"}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-5 sm:flex-row sm:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-display text-3xl font-medium text-fg-primary">
              Commission management
            </h1>
            <Badge variant="neutral">Demo Revenue Rules</Badge>
          </div>
          <p className="mt-1 text-sm text-fg-secondary">
            Configure Sylhet category commission splits, minimum platform fee
            floors, and sample BDT settlement previews.
          </p>
        </div>

        <LinkButton href="/admin/payments" variant="outline" size="sm">
          Payments &amp; Refunds
        </LinkButton>
      </header>

      {/* Demo Warning */}
      <div className="flex items-start gap-2.5 rounded-[var(--radius-md)] border border-border-subtle bg-subtle/70 px-4 py-3 text-xs text-fg-secondary">
        <Info
          size={16}
          className="mt-0.5 shrink-0 text-brand"
          aria-hidden={true}
        />
        <span>
          Frontend demonstration only: Changes update local session state and
          log to the Audit Log without altering any real billing engine or
          provider contract.
        </span>
      </div>

      {/* 4 Summary Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="p-4">
          <span className="text-xs text-fg-muted">Default Provider Share</span>
          <p className="mt-1.5 font-display text-2xl font-medium tabular-nums text-fg-primary">
            {settings.technicianSharePercent}%
          </p>
          <p className="text-[11px] text-fg-muted">
            Synced with Platform Settings
          </p>
        </Card>
        <Card className="p-4">
          <span className="text-xs text-fg-muted">Avg Category Commission</span>
          <p className="mt-1.5 font-display text-2xl font-medium tabular-nums text-fg-primary">
            {avgCommissionPct}%
          </p>
          <p className="text-[11px] text-fg-muted">Across active categories</p>
        </Card>
        <Card className="p-4">
          <span className="text-xs text-fg-muted">Approved Parts Commission</span>
          <p className="mt-1.5 font-display text-2xl font-medium tabular-nums text-success-fg">
            0%
          </p>
          <p className="text-[11px] text-fg-muted">
            100% pass-through to providers
          </p>
        </Card>
        <Card className="p-4">
          <span className="text-xs text-fg-muted">Active Category Rules</span>
          <p className="mt-1.5 font-display text-2xl font-medium tabular-nums text-fg-primary">
            {activeCount} / {commissionRules.length}
          </p>
          <p className="text-[11px] text-fg-muted">All 8 Nearfix categories</p>
        </Card>
      </div>

      {/* Global Baseline & Sample Settlement Calculator */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-5">
          <CardHeader className="border-b border-border-subtle pb-3.5">
            <div className="flex items-center gap-2">
              <Percent size={17} className="text-brand" aria-hidden={true} />
              <CardTitle>Global baseline override (Demo)</CardTitle>
            </div>
            <CardDescription>
              Apply a uniform Sylhet launch commission rate across all 8
              service categories.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pt-4">
            <Input
              label="Global platform commission (%)"
              type="number"
              min={5}
              max={40}
              value={globalPctDraft}
              onChange={(e) => setGlobalPctDraft(e.target.value)}
              hint="Provider receives the remainder (e.g., 20% fee = 80% provider share)."
            />
            <Button
              variant="outline"
              size="md"
              className="w-full"
              onClick={() => setGlobalConfirmOpen(true)}
            >
              Apply baseline to all categories
            </Button>
          </CardContent>
        </Card>

        <Card className="lg:col-span-7">
          <CardHeader className="border-b border-border-subtle pb-3.5">
            <div className="flex items-center gap-2">
              <Calculator size={17} className="text-brand" aria-hidden={true} />
              <CardTitle>BDT settlement preview calculator</CardTitle>
            </div>
            <CardDescription>
              Test how a sample Sylhet job splits between Nearfix platform fee
              and provider payout.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pt-4">
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="space-y-1.5">
                <label
                  htmlFor="calc-category"
                  className="text-sm font-medium text-fg-primary"
                >
                  Category rule
                </label>
                <select
                  id="calc-category"
                  value={calcCategoryId}
                  onChange={(e) => setCalcCategoryId(e.target.value)}
                  className="h-10 w-full rounded-[var(--radius-md)] border border-border-default bg-surface px-3 text-sm text-fg-primary focus:border-brand focus:outline-none"
                >
                  {commissionRules.map((rule) => (
                    <option key={rule.id} value={rule.id}>
                      {rule.categoryLabel} ({rule.platformCommissionPct}%)
                    </option>
                  ))}
                </select>
              </div>
              <Input
                label="Labor total (BDT)"
                type="number"
                min={0}
                value={calcLaborBDT}
                onChange={(e) => setCalcLaborBDT(e.target.value)}
              />
              <Input
                label="Spare parts (BDT)"
                type="number"
                min={0}
                value={calcPartsBDT}
                onChange={(e) => setCalcPartsBDT(e.target.value)}
              />
            </div>

            <div className="grid gap-3 rounded-[var(--radius-md)] border border-border-subtle bg-subtle/60 p-4 text-xs sm:grid-cols-3">
              <div>
                <span className="text-fg-muted">Customer Total</span>
                <p className="mt-1 font-mono text-base font-semibold tabular-nums text-fg-primary">
                  {formatBDT(laborNum + partsNum)}
                </p>
              </div>
              <div>
                <span className="text-fg-muted">
                  Nearfix Platform Fee (Demo)
                </span>
                <p className="mt-1 font-mono text-base font-semibold tabular-nums text-brand-ink">
                  {formatBDT(platformFeeBDT)}
                </p>
              </div>
              <div>
                <span className="text-fg-muted">
                  Provider Net Payout (Demo)
                </span>
                <p className="mt-1 font-mono text-base font-semibold tabular-nums text-success-fg">
                  {formatBDT(providerPayoutBDT)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Category Table */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <p className="text-xs text-fg-muted">
          Click any category row to adjust commission percentage, fee floor, or
          notes.
        </p>
        <SearchField
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onClear={() => setSearch("")}
          placeholder="Search category or note..."
          className="w-full sm:w-64"
          aria-label="Search commission rules"
        />
      </div>

      <AdminDataTable
        rows={filteredRules}
        rowKey={(r) => r.id}
        columns={columns}
        pageSize={8}
        onRowClick={openEditDialog}
        caption="Category commission rules (demo)"
      />

      {/* Edit Category Rule Dialog */}
      <Dialog
        open={Boolean(editingRule)}
        onOpenChange={(open) => {
          if (!open) setEditingRule(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              Edit commission rule — {editingRule?.categoryLabel}
            </DialogTitle>
            <DialogDescription>
              Adjust simulated platform commission and minimum BDT fee floor.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSaveRule} noValidate>
            <DialogBody className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <Input
                  label="Platform commission (%)"
                  type="number"
                  min={5}
                  max={40}
                  value={pctDraft}
                  onChange={(e) => {
                    setPctDraft(e.target.value);
                    if (formError) setFormError(undefined);
                  }}
                />
                <Input
                  label="Minimum fee floor (BDT)"
                  type="number"
                  min={0}
                  max={1000}
                  value={minFeeDraft}
                  onChange={(e) => setMinFeeDraft(e.target.value)}
                />
              </div>

              <Textarea
                label="Operational note"
                rows={2}
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
              />

              <Checkbox
                label="Rule active for Sylhet sample bookings"
                checked={activeDraft}
                onCheckedChange={(v) => setActiveDraft(Boolean(v))}
              />

              {formError ? (
                <p role="alert" className="text-xs text-danger-fg">
                  {formError}
                </p>
              ) : null}
            </DialogBody>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button type="submit">Save rule (Demo)</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Global Override Confirmation */}
      <Dialog open={globalConfirmOpen} onOpenChange={setGlobalConfirmOpen}>
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>Apply global commission baseline?</DialogTitle>
            <DialogDescription>
              This will set every category rule in this demo session to{" "}
              {globalPctDraft}% platform commission.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button onClick={handleApplyGlobal}>Confirm override (Demo)</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
