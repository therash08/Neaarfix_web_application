"use client";

import * as React from "react";
import { useLanguage } from "@/components/i18n/language-provider";
import {
  Button,
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Select,
  useToast,
} from "@/components/ui";
import type { TechnicianJobRecord } from "@/types/technician";
import { useTechnicianPortal } from "./technician-portal-context";

interface DeclineRequestDialogProps {
  job: TechnicianJobRecord | null;
  onOpenChange: (open: boolean) => void;
  onDeclined?: () => void;
}

export function DeclineRequestDialog({
  job,
  onOpenChange,
  onDeclined,
}: DeclineRequestDialogProps) {
  const { pick } = useLanguage();
  const { reassignJob } = useTechnicianPortal();
  const { toast } = useToast();
  const [reason, setReason] = React.useState("schedule-conflict");

  const handleConfirm = () => {
    if (!job) return;
    reassignJob(job.id, reason);
    toast({
      title: pick(
        `Returned ${job.bookingRef} to Sylhet desk`,
        `${job.bookingRef} সিলেট ডেস্কে ফেরত পাঠানো হয়েছে`,
      ),
      description: pick(
        "Dispatch team will assign the slot to another available technician (Demo).",
        "সিলেট সমন্বয় ডেস্ক অন্য প্রোভাইডারের কাছে কাজটি পাঠাবে (ডেমো)।",
      ),
      variant: "info",
    });
    onOpenChange(false);
    onDeclined?.();
  };

  return (
    <Dialog open={Boolean(job)} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {pick(
              "Decline assigned request?",
              "বরাদ্দকৃত অনুরোধ বাতিল করবেন?",
            )}
          </DialogTitle>
          <DialogDescription>
            {job
              ? `${job.bookingRef} · ${job.areaName} (${job.timeWindow})`
              : ""}
          </DialogDescription>
        </DialogHeader>
        <DialogBody className="space-y-4">
          <Select
            label={pick(
              "Reason for declining",
              "কাজটি গ্রহণ না করার কারণ",
            )}
            value={reason}
            onValueChange={setReason}
            options={[
              {
                value: "schedule-conflict",
                label: pick(
                  "Timing overlaps with another Sylhet visit",
                  "সময়সূচি অন্য কাজের সাথে মিলে যাচ্ছে",
                ),
              },
              {
                value: "distance",
                label: pick(
                  "Too far from my active Sylhet route right now",
                  "এই মুহূর্তে আমার এলাকার বাইরে",
                ),
              },
              {
                value: "missing-equipment",
                label: pick(
                  "Required tool or ladder unavailable today",
                  "প্রয়োজনীয় সরঞ্জাম বা মই সাথে নেই",
                ),
              },
            ]}
          />
          <p className="text-xs leading-relaxed text-fg-muted">
            {pick(
              "Returning early keeps response times fair. Customer exact flat details remain hidden.",
              "আগেভাগে জানালে গ্রাহকের সময় বাঁচে। গ্রাহকের বাসার ঠিকানা সম্পূর্ণ গোপন থাকবে।",
            )}
          </p>
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">
              {pick("Keep request", "রেখে দিন")}
            </Button>
          </DialogClose>
          <Button variant="destructive" onClick={handleConfirm}>
            {pick("Confirm decline", "বাতিল নিশ্চিত করুন")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
