"use client";

import * as React from "react";
import { CheckCircle, ShieldCheck } from "@phosphor-icons/react";
import {
  Badge,
  type BadgeVariant,
  Button,
  Card,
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
  EmptyState,
  Input,
  useToast,
} from "@/components/ui";
import { useAdminPortal } from "@/components/admin/admin-portal-context";
import type { AdminVerificationRequest } from "@/types/admin";

const VER_BADGE: Record<
  AdminVerificationRequest["status"],
  { label: string; variant: BadgeVariant }
> = {
  pending: { label: "Pending Review", variant: "warning" },
  "clarification-requested": { label: "Clarification Requested", variant: "brand" },
  approved: { label: "Approved", variant: "success" },
  rejected: { label: "Rejected", variant: "danger" },
};

export default function AdminVerificationPage() {
  const { verifications, reviewVerification } = useAdminPortal();
  const { toast } = useToast();

  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [decisionModal, setDecisionModal] = React.useState<
    "approved" | "clarification-requested" | "rejected" | null
  >(null);
  const [note, setNote] = React.useState("");

  const selected = verifications.find((v) => v.id === selectedId) ?? null;

  const handleConfirmDecision = () => {
    if (!selected || !decisionModal) return;
    reviewVerification(selected.id, decisionModal, note.trim() || undefined);
    toast({
      title: `${selected.applicantName} → ${VER_BADGE[decisionModal].label}`,
      description:
        decisionModal === "approved"
          ? "Applicant promoted into active Technicians roster & logged."
          : "Decision recorded in Audit Log.",
      variant: decisionModal === "approved" ? "success" : "info",
    });
    setDecisionModal(null);
    setNote("");
  };

  return (
    <div className="space-y-6">
      <header className="border-b border-border-subtle pb-5">
        <h1 className="font-display text-3xl font-medium text-fg-primary">
          Provider verification
        </h1>
        <p className="mt-1 text-sm text-fg-secondary">
          Review Sylhet onboarding applications, NID checks, and trade
          credentials. Approving an applicant adds them to the verified roster.
        </p>
      </header>

      {verifications.length === 0 ? (
        <EmptyState
          icon={<ShieldCheck size={22} aria-hidden={true} />}
          title="No verification applications"
          description="New Sylhet provider applications will queue here for desk review."
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {verifications.map((item) => {
            const badge = VER_BADGE[item.status];
            return (
              <Card
                key={item.id}
                variant="interactive"
                className="flex flex-col justify-between p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-fg-muted">
                      {item.id}
                    </span>
                    <Badge variant={badge.variant} dot>
                      {badge.label}
                    </Badge>
                  </div>
                  <h2 className="mt-2 text-base font-semibold text-fg-primary">
                    {item.applicantName}
                  </h2>
                  <p className="text-xs text-fg-secondary">
                    {item.tradeLabel} · {item.experienceYears} yrs ·{" "}
                    {item.preferredZones.join(", ")}
                  </p>
                  <p className="mt-2 text-xs text-fg-muted">
                    Submitted {item.submittedAt}
                  </p>
                  {item.reviewerNote ? (
                    <p className="mt-2 rounded-[var(--radius-sm)] bg-subtle px-2.5 py-1.5 text-xs text-fg-secondary">
                      Note: {item.reviewerNote}
                    </p>
                  ) : null}
                </div>

                <div className="mt-5 border-t border-border-subtle pt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                    onClick={() => setSelectedId(item.id)}
                  >
                    Inspect application
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Review Drawer */}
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
                  <DrawerTitle>{selected.applicantName}</DrawerTitle>
                  <Badge variant={VER_BADGE[selected.status].variant} dot>
                    {VER_BADGE[selected.status].label}
                  </Badge>
                </div>
                <DrawerDescription>
                  {selected.id} · {selected.tradeLabel} ({selected.experienceYears}{" "}
                  yrs)
                </DrawerDescription>
              </DrawerHeader>
              <DrawerBody className="space-y-4 text-xs">
                <dl className="space-y-2.5 rounded-[var(--radius-md)] border border-border-subtle bg-subtle/50 p-4">
                  <div className="flex justify-between gap-2">
                    <dt className="text-fg-muted">Phone (masked)</dt>
                    <dd className="font-mono text-fg-primary">
                      {selected.phoneMasked}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-fg-muted">Preferred Sylhet areas</dt>
                    <dd className="text-right font-medium text-fg-primary">
                      {selected.preferredZones.join(", ")}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-fg-muted">NID verification check</dt>
                    <dd className="font-medium text-fg-primary">
                      {selected.nidCheck === "format-ok"
                        ? "Pre-check OK (Demo)"
                        : "In-person desk check required"}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-fg-muted">Trade certificate</dt>
                    <dd className="font-medium text-fg-primary">
                      {selected.certificateProvided ? "Attached (Demo)" : "Missing"}
                    </dd>
                  </div>
                </dl>

                {selected.status === "pending" ||
                selected.status === "clarification-requested" ? (
                  <div className="space-y-2.5 pt-2">
                    <Button
                      size="md"
                      className="w-full"
                      leftIcon={<CheckCircle size={15} aria-hidden={true} />}
                      onClick={() => setDecisionModal("approved")}
                    >
                      Approve &amp; add to roster
                    </Button>
                    <Button
                      variant="outline"
                      size="md"
                      className="w-full"
                      onClick={() => setDecisionModal("clarification-requested")}
                    >
                      Request clarification
                    </Button>
                    <Button
                      variant="destructive"
                      size="md"
                      className="w-full"
                      onClick={() => setDecisionModal("rejected")}
                    >
                      Reject application
                    </Button>
                  </div>
                ) : null}
              </DrawerBody>
              <DrawerFooter>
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

      {/* Decision Confirmation Dialog */}
      <Dialog
        open={decisionModal !== null}
        onOpenChange={(open) => {
          if (!open) setDecisionModal(null);
        }}
      >
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>
              Confirm decision:{" "}
              {decisionModal ? VER_BADGE[decisionModal].label : ""}
            </DialogTitle>
            <DialogDescription>
              Application {selected?.id} ({selected?.applicantName}).
            </DialogDescription>
          </DialogHeader>
          <DialogBody>
            <Input
              label="Reviewer note (optional)"
              placeholder="e.g., Verified practical AC skill check at Sylhet desk"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </DialogBody>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              variant={decisionModal === "rejected" ? "destructive" : "primary"}
              onClick={handleConfirmDecision}
            >
              Confirm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
