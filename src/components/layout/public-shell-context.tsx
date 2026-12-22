"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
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
} from "@/components/ui";
import {
  DEFAULT_AREA_ID,
  MOCK_SERVICE_AREAS,
  OTHER_SYLHET_AREA_ID,
} from "@/data/mock-areas";
import { MOCK_SAMPLE_SERVICES } from "@/data/mock-services";
import type { ServiceCategorySlug } from "@/types/domain";

export const LOCATION_STORAGE_KEY = "nearfix-location-area";
export const CUSTOM_LOCATION_STORAGE_KEY = "nearfix-custom-area-text";
export const RECENT_AREAS_STORAGE_KEY = "nearfix-recent-areas";

export type LegalDocKey = "privacy" | "terms" | "guidelines";

export interface BookingPrefill {
  serviceId?: string;
  category?: ServiceCategorySlug;
  searchQuery?: string;
}

interface PublicShellContextValue {
  selectedAreaId: string;
  setSelectedAreaId: (areaId: string) => void;
  customAreaText: string;
  setCustomAreaText: (text: string) => void;
  recentAreaIds: string[];
  resetSelectedArea: () => void;
  selectedAreaName: string;
  selectedAreaNameBn: string;
  openBooking: (prefill?: BookingPrefill) => void;
  openLogin: () => void;
  openLegalDoc: (doc: LegalDocKey) => void;
}

const PublicShellContext = React.createContext<PublicShellContextValue | null>(
  null,
);

const LEGAL_COPY: Record<
  LegalDocKey,
  {
    en: { title: string; summary: string; points: string[] };
    bn: { title: string; summary: string; points: string[] };
  }
> = {
  privacy: {
    en: {
      title: "Privacy Policy",
      summary:
        "How NearFix handles customer contact, location, and browser preferences in Sylhet.",
      points: [
        "Only contact, address, and service scope information required to coordinate visits is requested when booking.",
        "Theme, language, and selected Sylhet neighborhood preferences are stored locally in your browser.",
        "Passwords and sensitive booking credentials are never stored in browser localStorage.",
      ],
    },
    bn: {
      title: "গোপনীয়তা নীতি",
      summary:
        "সিলেটে NearFix কীভাবে গ্রাহকের যোগাযোগ, এলাকা এবং ব্রাউজারের পছন্দ সংরক্ষণ করে।",
      points: [
        "সেবা বুকিং সমন্বয়ের জন্য শুধুমাত্র প্রয়োজনীয় যোগাযোগ, ঠিকানা ও কাজের বিবরণ সংগ্রহ করা হয়।",
        "থিম, ভাষা এবং নির্বাচিত সিলেটের এলাকার পছন্দ আপনার ব্রাউজারে লোকালি সংরক্ষিত থাকে।",
        "পাসওয়ার্ড বা সংবেদনশীল তথ্য কখনোই ব্রাউজারের localStorage-এ সংরক্ষণ করা হয় না।",
      ],
    },
  },
  terms: {
    en: {
      title: "Terms and Conditions",
      summary:
        "Key operating principles for NearFix home service discovery and bookings in Sylhet.",
      points: [
        "Displayed BDT (৳) prices are starter estimates; final scope and spare parts are confirmed with you before work begins.",
        "Sylhet neighborhood options assist location filtering and do not guarantee live technician availability in every area.",
        "Rescheduling or cancellation can be coordinated prior to technician dispatch.",
      ],
    },
    bn: {
      title: "ব্যবহারের শর্তাবলি",
      summary:
        "সিলেটে NearFix হোম সার্ভিস অনুসন্ধান ও বুকিংয়ের মূল নীতিমালা।",
      points: [
        "প্রদর্শিত টাকার (৳) হার প্রাথমিক আনুমানিক মূল্য; কাজ শুরুর আগে চূড়ান্ত কাজ ও পার্টসের খরচ নিশ্চিত করা হয়।",
        "সিলেটের এলাকা নির্বাচন সেবা খুঁজতে সহায়তা করে এবং সব এলাকায় তাৎক্ষণিক টেকনিশিয়ান উপস্থিতির নিশ্চয়তা দেয় না।",
        "টেকনিশিয়ান রওনা হওয়ার আগে সময় পরিবর্তন বা বাতিলের অনুরোধ করা যায়।",
      ],
    },
  },
  guidelines: {
    en: {
      title: "Service & Safety Guidelines",
      summary:
        "How NearFix coordinates respectful and transparent household service visits across Sylhet.",
      points: [
        "Service scope and timing updates are communicated clearly ahead of the visit.",
        "Work areas are reviewed with the household before starting and kept tidy after completion.",
        "Technicians advise upfront if specialized tools or replacement parts are required.",
      ],
    },
    bn: {
      title: "সেবা ও নিরাপত্তা নির্দেশিকা",
      summary:
        "সিলেটজুড়ে নিরাপদ ও স্বচ্ছ হোম সার্ভিস পরিচালনার নির্দেশিকা।",
      points: [
        "কাজের পরিধি ও সময়সূচি ভিজিটের আগেই স্পষ্টভাবে জানানো হয়।",
        "কাজ শুরুর আগে স্থান পর্যালোচনা করা হয় এবং কাজ শেষে পরিচ্ছন্ন রাখা হয়।",
        "বিশেষ সরঞ্জাম বা অতিরিক্ত পার্টসের প্রয়োজন হলে আগে থেকেই জানানো হয়।",
      ],
    },
  },
};

function isValidAreaId(value: string | null): value is string {
  return Boolean(value && MOCK_SERVICE_AREAS.some((area) => area.id === value));
}

export function PublicShellProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { mode, pick } = useLanguage();
  const [selectedAreaId, setSelectedAreaIdState] =
    React.useState(DEFAULT_AREA_ID);
  const [customAreaText, setCustomAreaTextState] = React.useState("");
  const [recentAreaIds, setRecentAreaIds] = React.useState<string[]>([]);
  const [legalDoc, setLegalDoc] = React.useState<LegalDocKey | null>(null);

  React.useEffect(() => {
    try {
      const stored = window.localStorage.getItem(LOCATION_STORAGE_KEY);
      if (isValidAreaId(stored)) {
        setSelectedAreaIdState(stored);
      }
      const storedCustom = window.localStorage.getItem(CUSTOM_LOCATION_STORAGE_KEY);
      if (storedCustom) {
        setCustomAreaTextState(storedCustom);
      }
      const storedRecent = window.localStorage.getItem(RECENT_AREAS_STORAGE_KEY);
      if (storedRecent) {
        const parsed = JSON.parse(storedRecent);
        if (Array.isArray(parsed)) {
          setRecentAreaIds(
            parsed.filter((id): id is string => typeof id === "string" && isValidAreaId(id)).slice(0, 4),
          );
        }
      }
    } catch {
      // Storage unavailable
    }
  }, []);

  const setSelectedAreaId = React.useCallback((areaId: string) => {
    const resolved = isValidAreaId(areaId) ? areaId : DEFAULT_AREA_ID;
    setSelectedAreaIdState(resolved);
    setRecentAreaIds((prev) => {
      if (resolved === OTHER_SYLHET_AREA_ID) return prev;
      const next = [resolved, ...prev.filter((id) => id !== resolved)].slice(0, 4);
      try {
        window.localStorage.setItem(RECENT_AREAS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Storage unavailable
      }
      return next;
    });
    try {
      window.localStorage.setItem(LOCATION_STORAGE_KEY, resolved);
    } catch {
      // Storage unavailable
    }
  }, []);

  const setCustomAreaText = React.useCallback((text: string) => {
    const cleaned = text.slice(0, 80);
    setCustomAreaTextState(cleaned);
    try {
      window.localStorage.setItem(CUSTOM_LOCATION_STORAGE_KEY, cleaned);
    } catch {
      // Storage unavailable
    }
  }, []);

  const resetSelectedArea = React.useCallback(() => {
    setSelectedAreaId(DEFAULT_AREA_ID);
    setCustomAreaText("");
  }, [setSelectedAreaId, setCustomAreaText]);

  const selectedArea = React.useMemo(
    () =>
      MOCK_SERVICE_AREAS.find((a) => a.id === selectedAreaId) ??
      MOCK_SERVICE_AREAS[0],
    [selectedAreaId],
  );

  const selectedAreaName =
    selectedArea.id === OTHER_SYLHET_AREA_ID && customAreaText.trim()
      ? customAreaText.trim()
      : selectedArea.name;
  const selectedAreaNameBn =
    selectedArea.id === OTHER_SYLHET_AREA_ID && customAreaText.trim()
      ? customAreaText.trim()
      : selectedArea.nameBn;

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
      customAreaText,
      setCustomAreaText,
      recentAreaIds,
      resetSelectedArea,
      selectedAreaName,
      selectedAreaNameBn,
      openBooking,
      openLogin,
      openLegalDoc,
    }),
    [
      selectedAreaId,
      setSelectedAreaId,
      customAreaText,
      setCustomAreaText,
      recentAreaIds,
      resetSelectedArea,
      selectedAreaName,
      selectedAreaNameBn,
      openBooking,
      openLogin,
      openLegalDoc,
    ],
  );

  const activeLegalCopy = legalDoc
    ? LEGAL_COPY[legalDoc][mode === "bn" ? "bn" : "en"]
    : null;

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
          {activeLegalCopy ? (
            <>
              <DialogHeader>
                <DialogTitle>{activeLegalCopy.title}</DialogTitle>
                <DialogDescription>{activeLegalCopy.summary}</DialogDescription>
              </DialogHeader>
              <DialogBody>
                <ul className="list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-fg-secondary">
                  {activeLegalCopy.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </DialogBody>
              <DialogFooter>
                <DialogClose asChild>
                  <Button>{pick("Close", "বন্ধ করুন")}</Button>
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
