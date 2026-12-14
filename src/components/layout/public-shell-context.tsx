"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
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
} from "@/components/ui";
import { DEFAULT_AREA_ID, MOCK_SERVICE_AREAS } from "@/data/mock-areas";
import { MOCK_SAMPLE_SERVICES } from "@/data/mock-services";
import type { ServiceCategorySlug } from "@/types/domain";

export type LegalDocKey = "privacy" | "terms" | "guidelines";

export interface BookingPrefill {
  serviceId?: string;
  category?: ServiceCategorySlug;
  searchQuery?: string;
}

interface PublicShellContextValue {
  selectedAreaId: string;
  setSelectedAreaId: (areaId: string) => void;
  selectedAreaName: string;
  openBooking: (prefill?: BookingPrefill) => void;
  openLogin: () => void;
  openLegalDoc: (doc: LegalDocKey) => void;
}

const PublicShellContext = React.createContext<PublicShellContextValue | null>(
  null,
);

const LEGAL_COPY: Record<LegalDocKey, { title: string; summary: string; points: string[] }> = {
  privacy: {
    title: "Privacy Policy (Prototype Notice)",
    summary:
      "This frontend prototype runs locally in your browser. No personal data is transmitted or stored on a backend server.",
    points: [
      "Contact details entered in prototype flows remain strictly in local browser memory.",
      "Once backend integration begins, Nearfix will collect only address, contact, and service scope data required to coordinate visits in Sylhet.",
      "Theme and language preferences are stored locally via localStorage (nearfix-theme and nearfix-lang).",
    ],
  },
  terms: {
    title: "Terms of Service (Prototype Notice)",
    summary:
      "Key operating principles for Nearfix's managed home service booking experience in Sylhet.",
    points: [
      "Online prices shown are illustrative sample estimates in BDT (৳); final scope and any spare parts are confirmed on site before work begins.",
      "Neighborhood options shown in Sylhet are initial sample areas for frontend selection and do not confirm live technician availability.",
      "Rescheduling or cancellation requests can be coordinated prior to technician dispatch.",
    ],
  },
  guidelines: {
    title: "Service & Safety Guidelines",
    summary:
      "How Nearfix aims to coordinate respectful, transparent home visits across Sylhet.",
    points: [
      "Service scope and timing updates are shared clearly ahead of the scheduled window.",
      "Work areas are reviewed with the household before starting and tidied before wrap-up.",
      "For specialized electrical, carpentry, or high-access AC tasks, technicians advise upfront if additional equipment is required.",
    ],
  },
};

export function PublicShellProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [selectedAreaId, setSelectedAreaId] = React.useState(DEFAULT_AREA_ID);
  const [legalDoc, setLegalDoc] = React.useState<LegalDocKey | null>(null);

  const selectedArea = React.useMemo(
    () =>
      MOCK_SERVICE_AREAS.find((a) => a.id === selectedAreaId) ??
      MOCK_SERVICE_AREAS[0],
    [selectedAreaId],
  );

  const openBooking = React.useCallback(
    (prefill?: BookingPrefill) => {
      const params = new URLSearchParams();
      if (prefill?.serviceId) {
        const matched = MOCK_SAMPLE_SERVICES.find(
          (svc) => svc.id === prefill.serviceId,
        );
        if (matched) params.set("service", matched.slug);
      } else if (prefill?.category) {
        params.set("category", prefill.category);
      }
      if (selectedAreaId) {
        params.set("area", selectedAreaId);
      }
      const query = params.toString();
      router.push(query ? `/book?${query}` : "/book");
    },
    [router, selectedAreaId],
  );

  const openLogin = React.useCallback(() => {
    router.push("/login");
  }, [router]);

  const openLegalDoc = React.useCallback((doc: LegalDocKey) => {
    setLegalDoc(doc);
  }, []);

  const value = React.useMemo<PublicShellContextValue>(
    () => ({
      selectedAreaId,
      setSelectedAreaId,
      selectedAreaName: selectedArea.name,
      openBooking,
      openLogin,
      openLegalDoc,
    }),
    [selectedAreaId, selectedArea.name, openBooking, openLogin, openLegalDoc],
  );

  return (
    <PublicShellContext.Provider value={value}>
      {children}

      {/* Legal / Guidelines Information Dialog */}
      <Dialog
        open={legalDoc !== null}
        onOpenChange={(open) => {
          if (!open) setLegalDoc(null);
        }}
      >
        <DialogContent size="md">
          {legalDoc ? (
            <>
              <DialogHeader>
                <DialogTitle>{LEGAL_COPY[legalDoc].title}</DialogTitle>
                <DialogDescription>
                  {LEGAL_COPY[legalDoc].summary}
                </DialogDescription>
              </DialogHeader>
              <DialogBody>
                <ul className="list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-fg-secondary">
                  {LEGAL_COPY[legalDoc].points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </DialogBody>
              <DialogFooter>
                <DialogClose asChild>
                  <Button>Close</Button>
                </DialogClose>
              </DialogFooter>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </PublicShellContext.Provider>
  );
}

export function usePublicShell(): PublicShellContextValue {
  const ctx = React.useContext(PublicShellContext);
  if (!ctx) {
    throw new Error("usePublicShell must be used within a PublicShellProvider");
  }
  return ctx;
}
