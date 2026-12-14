"use client";

import * as React from "react";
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
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  LinkButton,
  useToast,
} from "@/components/ui";
import { useAdminPortal } from "@/components/admin/admin-portal-context";
import type { AdminPlatformSettingsState } from "@/types/admin";

export default function AdminPlatformSettingsPage() {
  const { settings, savePlatformSettings } = useAdminPortal();
  const { toast } = useToast();

  const [draft, setDraft] =
    React.useState<AdminPlatformSettingsState>(settings);
  const [confirmSaveOpen, setConfirmSaveOpen] = React.useState(false);

  const commitSave = () => {
    savePlatformSettings(draft);
    setConfirmSaveOpen(false);
    toast({
      title: "Platform settings saved (Demo)",
      description: "Configuration update logged to Admin Audit Trail.",
      variant: "success",
    });
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-5 sm:flex-row sm:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-display text-3xl font-medium text-fg-primary">
              Platform settings
            </h1>
            <Badge variant="neutral">Demo Config</Badge>
          </div>
          <p className="mt-1 text-sm text-fg-secondary">
            Configure Sylhet dispatch policies, sample payout split, and
            safeguard controls. No live infrastructure is altered.
          </p>
        </div>
        <LinkButton href="/admin/commissions" variant="outline" size="sm">
          Commission Rules
        </LinkButton>
      </header>

      <div className="max-w-3xl space-y-6">
        <Card>
          <CardHeader className="border-b border-border-subtle pb-3.5">
            <CardTitle>Support &amp; dispatch defaults</CardTitle>
            <CardDescription>
              Applied across public booking forms and operational notifications.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pt-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input
                label="Support phone display"
                value={draft.supportPhoneDisplay}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    supportPhoneDisplay: e.target.value,
                  }))
                }
              />
              <Input
                label="Support email"
                type="email"
                value={draft.supportEmail}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, supportEmail: e.target.value }))
                }
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input
                label="Free reschedule cutoff (minutes)"
                type="number"
                min={30}
                max={480}
                value={String(draft.dispatchCutoffMinutes)}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    dispatchCutoffMinutes: Number(e.target.value) || 120,
                  }))
                }
                hint="Notice window requested prior to technician dispatch."
              />
              <Input
                label="Technician labor share (% · sample)"
                type="number"
                min={50}
                max={95}
                value={String(draft.technicianSharePercent)}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    technicianSharePercent: Number(e.target.value) || 80,
                  }))
                }
                hint="Demonstration split used in technician earnings previews."
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="border-b border-border-subtle pb-3.5">
            <CardTitle>Operational safeguards</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 pt-5">
            <Checkbox
              label="Allow same-day Sylhet booking slots"
              description="Enables same-day arrival windows when zone providers are on duty."
              checked={draft.allowSameDayBooking}
              onCheckedChange={(v) =>
                setDraft((p) => ({ ...p, allowSameDayBooking: v === true }))
              }
            />
            <Checkbox
              label="Require completion checklist review before closing jobs"
              description="Encourages field technicians to confirm clean-up and scope walk-through."
              checked={draft.requireChecklistForCompletion}
              onCheckedChange={(v) =>
                setDraft((p) => ({
                  ...p,
                  requireChecklistForCompletion: v === true,
                }))
              }
            />
            <div className="rounded-[var(--radius-md)] border border-warning-border bg-warning-bg/60 p-4">
              <Checkbox
                label="Maintenance notice banner mode (preview)"
                description="High-impact toggle: confirms before saving to demo settings."
                checked={draft.maintenanceBannerMode}
                onCheckedChange={(v) =>
                  setDraft((p) => ({
                    ...p,
                    maintenanceBannerMode: v === true,
                  }))
                }
              />
            </div>

            <div className="flex justify-end border-t border-border-subtle pt-4">
              <Button size="md" onClick={() => setConfirmSaveOpen(true)}>
                Save platform settings
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Dialog open={confirmSaveOpen} onOpenChange={setConfirmSaveOpen}>
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>Save platform settings?</DialogTitle>
            <DialogDescription>
              Confirms applying your updated operational parameters in demo
              state and logging an Audit Trail event.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button onClick={commitSave}>Confirm &amp; save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
