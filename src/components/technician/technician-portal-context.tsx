"use client";

import * as React from "react";
import { MOCK_SAMPLE_SERVICES } from "@/data/mock-services";
import {
  INITIAL_PROVIDER_NOTIFICATIONS,
  INITIAL_PROVIDER_RATES,
  INITIAL_TECHNICIAN_EARNINGS,
  INITIAL_TECHNICIAN_FEEDBACK,
  INITIAL_TECHNICIAN_JOBS,
  INITIAL_TECHNICIAN_PROFILE,
  INITIAL_VERIFICATION_DOCS,
  INITIAL_WORK_SCHEDULE,
  JOB_STATUS_LABELS,
  JOB_STATUS_LABELS_BN,
  JOB_WORKFLOW_ORDER,
} from "@/data/mock-technician";
import type {
  AdditionalQuoteItem,
  JobPhotoItem,
  ProviderNotificationRecord,
  ProviderServiceRate,
  TechnicianEarningRecord,
  TechnicianFeedbackRecord,
  TechnicianJobRecord,
  TechnicianJobStatus,
  TechnicianProfileState,
  VerificationDocumentRecord,
  WorkDaySchedule,
} from "@/types/technician";

interface TechnicianPortalContextValue {
  profile: TechnicianProfileState;
  jobs: TechnicianJobRecord[];
  schedule: WorkDaySchedule[];
  earnings: TechnicianEarningRecord[];
  feedback: TechnicianFeedbackRecord[];
  documents: VerificationDocumentRecord[];
  notifications: ProviderNotificationRecord[];
  serviceRates: Record<string, ProviderServiceRate>;
  pendingRequestCount: number;
  assignedQueueCount: number;
  activeJobCount: number;
  completedJobCount: number;
  todayActiveCount: number;
  unreadNotificationCount: number;
  advanceJobStatus: (jobId: string) => TechnicianJobStatus | null;
  reassignJob: (jobId: string, reason: string) => void;
  addQuoteItem: (
    jobId: string,
    item: Omit<AdditionalQuoteItem, "id" | "approvalStatus">,
  ) => void;
  removeQuoteItem: (jobId: string, quoteId: string) => void;
  toggleChecklistItem: (jobId: string, checklistId: string) => void;
  addJobPhoto: (jobId: string, photo: Omit<JobPhotoItem, "id">) => void;
  removeJobPhoto: (jobId: string, photoId: string) => void;
  reportJobIssue: (jobId: string, category: string, note: string) => void;
  toggleOnDuty: () => void;
  updateAvailability: (
    patch: Partial<
      Pick<
        TechnicianProfileState,
        "availabilityMode" | "maxDailyJobs" | "sameDayRequests" | "emergencySlots" | "onDuty"
      >
    >,
  ) => void;
  toggleActiveZone: (areaId: string) => void;
  toggleOfferedService: (serviceId: string) => void;
  updateServiceRate: (
    serviceId: string,
    patch: Partial<ProviderServiceRate>,
  ) => void;
  updateSchedule: (next: WorkDaySchedule[]) => void;
  submitDocumentPreview: (docId: string, fileName: string) => void;
  updateProfile: (patch: Partial<TechnicianProfileState>) => void;
  toggleNotificationRead: (notifId: string) => void;
  markAllNotificationsRead: () => void;
}

const TechnicianPortalContext =
  React.createContext<TechnicianPortalContextValue | null>(null);

export function TechnicianPortalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [profile, setProfile] = React.useState<TechnicianProfileState>(
    INITIAL_TECHNICIAN_PROFILE,
  );
  const [jobs, setJobs] = React.useState<TechnicianJobRecord[]>(
    INITIAL_TECHNICIAN_JOBS,
  );
  const [schedule, setSchedule] = React.useState<WorkDaySchedule[]>(
    INITIAL_WORK_SCHEDULE,
  );
  const [earnings, setEarnings] = React.useState<TechnicianEarningRecord[]>(
    INITIAL_TECHNICIAN_EARNINGS,
  );
  const [feedback] = React.useState<TechnicianFeedbackRecord[]>(
    INITIAL_TECHNICIAN_FEEDBACK,
  );
  const [documents, setDocuments] = React.useState<VerificationDocumentRecord[]>(
    INITIAL_VERIFICATION_DOCS,
  );
  const [notifications, setNotifications] = React.useState<
    ProviderNotificationRecord[]
  >(INITIAL_PROVIDER_NOTIFICATIONS);
  const [serviceRates, setServiceRates] = React.useState<
    Record<string, ProviderServiceRate>
  >(INITIAL_PROVIDER_RATES);

  const pushNotification = React.useCallback(
    (entry: Omit<ProviderNotificationRecord, "id" | "timestampLabel" | "timestampLabelBn" | "read">) => {
      setNotifications((prev) => [
        {
          ...entry,
          id: `pnotif-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
          timestampLabel: "Just now",
          timestampLabelBn: "এইমাত্র",
          read: false,
        },
        ...prev,
      ]);
    },
    [],
  );

  const advanceJobStatus = React.useCallback(
    (jobId: string): TechnicianJobStatus | null => {
      let nextStatusResult: TechnicianJobStatus | null = null;
      let targetSnapshot: TechnicianJobRecord | null = null;
      let completedSnapshot: TechnicianJobRecord | null = null;

      setJobs((prev) =>
        prev.map((job) => {
          if (job.id !== jobId) return job;
          const idx = JOB_WORKFLOW_ORDER.indexOf(job.status);
          if (idx < 0 || idx >= JOB_WORKFLOW_ORDER.length - 1) return job;

          const nextStatus = JOB_WORKFLOW_ORDER[idx + 1];
          nextStatusResult = nextStatus;

          if (nextStatus === "completed") {
            const settled = Math.round(
              (job.baseEstimateMinBDT + job.baseEstimateMaxBDT) / 2,
            );
            const updated: TechnicianJobRecord = {
              ...job,
              status: "completed",
              scheduleBucket: "completed",
              settledLaborBDT: settled,
              checklist: job.checklist.map((c) => ({ ...c, checked: true })),
            };
            completedSnapshot = updated;
            targetSnapshot = updated;
            return updated;
          }

          const updated: TechnicianJobRecord = {
            ...job,
            status: nextStatus,
          };
          targetSnapshot = updated;
          return updated;
        }),
      );

      if (targetSnapshot && nextStatusResult) {
        const snap = targetSnapshot as TechnicianJobRecord;
        const nextStatus = nextStatusResult as TechnicianJobStatus;
        pushNotification({
          title: `${snap.bookingRef} moved to ${JOB_STATUS_LABELS[nextStatus]}`,
          titleBn: `${snap.bookingRef} এখন "${JOB_STATUS_LABELS_BN[nextStatus]}" ধাপে`,
          message: `${snap.serviceTitle} in ${snap.areaName}, Sylhet updated in simulated provider workflow.`,
          messageBn: `সিলেটের ${snap.areaName}-এর কাজটি ডেমো ওয়ার্কফ্লোতে আপডেট হয়েছে।`,
          category: "dispatch",
          href: `/provider/jobs/${snap.id}`,
        });
      }

      if (completedSnapshot) {
        const snap = completedSnapshot as TechnicianJobRecord;
        const gross = snap.settledLaborBDT ?? snap.baseEstimateMinBDT;
        const partsTotal = snap.additionalQuotes.reduce(
          (acc, q) => acc + q.unitPriceBDT * q.quantity,
          0,
        );
        setEarnings((prev) => {
          if (prev.some((e) => e.bookingRef === snap.bookingRef)) return prev;
          return [
            {
              id: `earn-${Date.now()}`,
              bookingRef: snap.bookingRef,
              serviceTitle: snap.serviceTitle,
              areaName: snap.areaName,
              dateLabel: "Today (Demo)",
              grossLaborBDT: gross,
              technicianShareBDT: Math.round(gross * 0.8),
              partsReimbursedBDT: partsTotal,
              payoutStatus: "processing",
            },
            ...prev,
          ];
        });
      }

      return nextStatusResult;
    },
    [pushNotification],
  );

  const reassignJob = React.useCallback(
    (jobId: string, reason: string) => {
      const target = jobs.find((j) => j.id === jobId);
      setJobs((prev) => prev.filter((job) => job.id !== jobId));
      if (target) {
        pushNotification({
          title: `Request ${target.bookingRef} returned to Sylhet desk`,
          titleBn: `${target.bookingRef} কাজের অনুরোধ ফেরত পাঠানো হয়েছে`,
          message: `Declined (${reason}). Dispatch desk will re-assign in Sylhet (Demo).`,
          messageBn: `কারণ: ${reason}। সিলেট সমন্বয় ডেস্ক পুনরায় বরাদ্দ করবে (ডেমো)।`,
          category: "dispatch",
          href: "/provider/requests",
        });
      }
    },
    [jobs, pushNotification],
  );

  const addQuoteItem = React.useCallback(
    (
      jobId: string,
      item: Omit<AdditionalQuoteItem, "id" | "approvalStatus">,
    ) => {
      const record: AdditionalQuoteItem = {
        ...item,
        id: `quote-${Date.now()}`,
        approvalStatus: "pending-customer",
      };
      setJobs((prev) =>
        prev.map((job) =>
          job.id === jobId
            ? { ...job, additionalQuotes: [...job.additionalQuotes, record] }
            : job,
        ),
      );
      pushNotification({
        title: `Quote submitted for job ${jobId}`,
        titleBn: `অতিরিক্ত খরচের কোট পাঠানো হয়েছে`,
        message: `${item.label} (৳${item.unitPriceBDT * item.quantity}) waiting for on-site confirmation.`,
        messageBn: `${item.label} (৳${item.unitPriceBDT * item.quantity}) গ্রাহকের সম্মতির অপেক্ষায় আছে।`,
        category: "quote",
        href: `/provider/jobs/${jobId}`,
      });
    },
    [pushNotification],
  );

  const removeQuoteItem = React.useCallback(
    (jobId: string, quoteId: string) => {
      setJobs((prev) =>
        prev.map((job) =>
          job.id === jobId
            ? {
                ...job,
                additionalQuotes: job.additionalQuotes.filter(
                  (q) => q.id !== quoteId,
                ),
              }
            : job,
        ),
      );
    },
    [],
  );

  const toggleChecklistItem = React.useCallback(
    (jobId: string, checklistId: string) => {
      setJobs((prev) =>
        prev.map((job) =>
          job.id === jobId
            ? {
                ...job,
                checklist: job.checklist.map((item) =>
                  item.id === checklistId
                    ? { ...item, checked: !item.checked }
                    : item,
                ),
              }
            : job,
        ),
      );
    },
    [],
  );

  const addJobPhoto = React.useCallback(
    (jobId: string, photo: Omit<JobPhotoItem, "id">) => {
      const next: JobPhotoItem = {
        ...photo,
        id: `photo-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      };
      setJobs((prev) =>
        prev.map((job) =>
          job.id === jobId ? { ...job, photos: [...job.photos, next] } : job,
        ),
      );
    },
    [],
  );

  const removeJobPhoto = React.useCallback((jobId: string, photoId: string) => {
    setJobs((prev) =>
      prev.map((job) => {
        if (job.id !== jobId) return job;
        const target = job.photos.find((p) => p.id === photoId);
        if (target?.isObjectUrl) {
          URL.revokeObjectURL(target.previewUrl);
        }
        return {
          ...job,
          photos: job.photos.filter((p) => p.id !== photoId),
        };
      }),
    );
  }, []);

  const reportJobIssue = React.useCallback(
    (jobId: string, category: string, note: string) => {
      setJobs((prev) =>
        prev.map((job) =>
          job.id === jobId
            ? {
                ...job,
                issueReports: [
                  {
                    id: `iss-${Date.now()}`,
                    category,
                    note,
                    timestamp: "Just now",
                  },
                  ...job.issueReports,
                ],
              }
            : job,
        ),
      );
      pushNotification({
        title: `Field note logged (${category})`,
        titleBn: `ফিল্ড সমস্যা নোট করা হয়েছে (${category})`,
        message: note,
        messageBn: note,
        category: "system",
        href: `/provider/jobs/${jobId}`,
      });
    },
    [pushNotification],
  );

  const toggleOnDuty = React.useCallback(() => {
    setProfile((prev) => {
      const nextDuty = !prev.onDuty;
      return {
        ...prev,
        onDuty: nextDuty,
        availabilityMode: nextDuty
          ? prev.availabilityMode === "time-off"
            ? "available"
            : prev.availabilityMode
          : "time-off",
      };
    });
  }, []);

  const updateAvailability = React.useCallback(
    (
      patch: Partial<
        Pick<
          TechnicianProfileState,
          "availabilityMode" | "maxDailyJobs" | "sameDayRequests" | "emergencySlots" | "onDuty"
        >
      >,
    ) => {
      setProfile((prev) => {
        const nextMode = patch.availabilityMode ?? prev.availabilityMode;
        const nextOnDuty =
          patch.onDuty !== undefined
            ? patch.onDuty
            : nextMode === "time-off"
              ? false
              : nextMode === "available"
                ? true
                : prev.onDuty;
        return {
          ...prev,
          ...patch,
          availabilityMode: nextMode,
          onDuty: nextOnDuty,
        };
      });
    },
    [],
  );

  const toggleActiveZone = React.useCallback((areaId: string) => {
    setProfile((prev) => {
      const exists = prev.activeZones.includes(areaId);
      const nextZones = exists
        ? prev.activeZones.filter((z) => z !== areaId)
        : [...prev.activeZones, areaId];
      return { ...prev, activeZones: nextZones };
    });
  }, []);

  const toggleOfferedService = React.useCallback((serviceId: string) => {
    setProfile((prev) => {
      const exists = prev.offeredServiceIds.includes(serviceId);
      const nextServices = exists
        ? prev.offeredServiceIds.filter((s) => s !== serviceId)
        : [...prev.offeredServiceIds, serviceId];
      return { ...prev, offeredServiceIds: nextServices };
    });

    setServiceRates((prev) => {
      if (prev[serviceId]) return prev;
      const catalogMatch = MOCK_SAMPLE_SERVICES.find((s) => s.id === serviceId);
      return {
        ...prev,
        [serviceId]: {
          serviceId,
          minBDT: catalogMatch?.estimatedMinBDT ?? 600,
          maxBDT: catalogMatch?.estimatedMaxBDT ?? 1200,
          inspectionFeeBDT: 300,
          note: "Standard Sylhet home-visit sample estimate (labor only).",
          updatedLabel: "Just added (Demo)",
        },
      };
    });
  }, []);

  const updateServiceRate = React.useCallback(
    (serviceId: string, patch: Partial<ProviderServiceRate>) => {
      setServiceRates((prev) => {
        const current = prev[serviceId] ?? {
          serviceId,
          minBDT: 600,
          maxBDT: 1200,
          inspectionFeeBDT: 300,
          note: "",
          updatedLabel: "Updated (Demo)",
        };
        return {
          ...prev,
          [serviceId]: {
            ...current,
            ...patch,
            updatedLabel: "Updated just now (Demo)",
          },
        };
      });
    },
    [],
  );

  const updateSchedule = React.useCallback((next: WorkDaySchedule[]) => {
    setSchedule(next);
  }, []);

  const submitDocumentPreview = React.useCallback(
    (docId: string, fileName: string) => {
      setDocuments((prev) =>
        prev.map((doc) =>
          doc.id === docId
            ? {
                ...doc,
                status: "pending-review",
                fileName,
                updatedLabel: "Preview selected · Pending desk review (Demo)",
              }
            : doc,
        ),
      );
      pushNotification({
        title: "Verification file preview added",
        titleBn: "ভেরিফিকেশন ফাইলের প্রিভিউ যুক্ত হয়েছে",
        message: `${fileName} saved locally in frontend preview.`,
        messageBn: `${fileName} প্রোটোটাইপ প্রিভিউ হিসেবে সংরক্ষিত হয়েছে।`,
        category: "verification",
        href: "/provider/verification",
      });
    },
    [pushNotification],
  );

  const updateProfile = React.useCallback(
    (patch: Partial<TechnicianProfileState>) => {
      setProfile((prev) => ({ ...prev, ...patch }));
    },
    [],
  );

  const toggleNotificationRead = React.useCallback((notifId: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notifId ? { ...n, read: !n.read } : n)),
    );
  }, []);

  const markAllNotificationsRead = React.useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const pendingRequestCount = React.useMemo(
    () => jobs.filter((j) => j.status === "assigned").length,
    [jobs],
  );

  const assignedQueueCount = React.useMemo(
    () => jobs.filter((j) => j.status === "accepted").length,
    [jobs],
  );

  const activeJobCount = React.useMemo(
    () =>
      jobs.filter(
        (j) =>
          j.status === "on-the-way" ||
          j.status === "in-progress" ||
          j.status === "awaiting-confirmation",
      ).length,
    [jobs],
  );

  const completedJobCount = React.useMemo(
    () => jobs.filter((j) => j.status === "completed").length,
    [jobs],
  );

  const todayActiveCount = React.useMemo(
    () =>
      jobs.filter(
        (j) =>
          j.scheduleBucket === "today" &&
          j.status !== "assigned" &&
          j.status !== "completed",
      ).length,
    [jobs],
  );

  const unreadNotificationCount = React.useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications],
  );

  const value = React.useMemo<TechnicianPortalContextValue>(
    () => ({
      profile,
      jobs,
      schedule,
      earnings,
      feedback,
      documents,
      notifications,
      serviceRates,
      pendingRequestCount,
      assignedQueueCount,
      activeJobCount,
      completedJobCount,
      todayActiveCount,
      unreadNotificationCount,
      advanceJobStatus,
      reassignJob,
      addQuoteItem,
      removeQuoteItem,
      toggleChecklistItem,
      addJobPhoto,
      removeJobPhoto,
      reportJobIssue,
      toggleOnDuty,
      updateAvailability,
      toggleActiveZone,
      toggleOfferedService,
      updateServiceRate,
      updateSchedule,
      submitDocumentPreview,
      updateProfile,
      toggleNotificationRead,
      markAllNotificationsRead,
    }),
    [
      profile,
      jobs,
      schedule,
      earnings,
      feedback,
      documents,
      notifications,
      serviceRates,
      pendingRequestCount,
      assignedQueueCount,
      activeJobCount,
      completedJobCount,
      todayActiveCount,
      unreadNotificationCount,
      advanceJobStatus,
      reassignJob,
      addQuoteItem,
      removeQuoteItem,
      toggleChecklistItem,
      addJobPhoto,
      removeJobPhoto,
      reportJobIssue,
      toggleOnDuty,
      updateAvailability,
      toggleActiveZone,
      toggleOfferedService,
      updateServiceRate,
      updateSchedule,
      submitDocumentPreview,
      updateProfile,
      toggleNotificationRead,
      markAllNotificationsRead,
    ],
  );

  return (
    <TechnicianPortalContext.Provider value={value}>
      {children}
    </TechnicianPortalContext.Provider>
  );
}

export function useTechnicianPortal(): TechnicianPortalContextValue {
  const ctx = React.useContext(TechnicianPortalContext);
  if (!ctx) {
    throw new Error(
      "useTechnicianPortal must be used within a TechnicianPortalProvider",
    );
  }
  return ctx;
}
