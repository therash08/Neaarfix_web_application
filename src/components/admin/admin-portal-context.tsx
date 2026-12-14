"use client";

import * as React from "react";
import {
  INITIAL_ADMIN_AREAS,
  INITIAL_ADMIN_BOOKINGS,
  INITIAL_ADMIN_CATEGORIES,
  INITIAL_ADMIN_COMPLAINTS,
  INITIAL_ADMIN_CUSTOMERS,
  INITIAL_ADMIN_DISPUTES,
  INITIAL_ADMIN_NOTIFICATIONS,
  INITIAL_ADMIN_PAYMENTS,
  INITIAL_ADMIN_REVIEWS,
  INITIAL_ADMIN_SERVICES,
  INITIAL_ADMIN_TECHNICIANS,
  INITIAL_AUDIT_LOGS,
  INITIAL_COMMISSION_RULES,
  INITIAL_PLATFORM_SETTINGS,
  INITIAL_VERIFICATION_QUEUE,
  INITIAL_WEBSITE_CONTENT,
} from "@/data/mock-admin";
import type {
  AdminAreaItem,
  AdminAuditLogEntry,
  AdminBookingItem,
  AdminCategoryItem,
  AdminCommissionRule,
  AdminComplaintItem,
  AdminCustomerItem,
  AdminNotificationItem,
  AdminPaymentItem,
  AdminPlatformSettingsState,
  AdminReviewItem,
  AdminServicePricingItem,
  AdminSupportDisputeItem,
  AdminTechnicianItem,
  AdminVerificationRequest,
  AdminWebsiteContentState,
} from "@/types/admin";
import type { BookingStatus } from "@/types/domain";

interface AdminPortalContextValue {
  bookings: AdminBookingItem[];
  customers: AdminCustomerItem[];
  technicians: AdminTechnicianItem[];
  verifications: AdminVerificationRequest[];
  categories: AdminCategoryItem[];
  services: AdminServicePricingItem[];
  areas: AdminAreaItem[];
  payments: AdminPaymentItem[];
  commissionRules: AdminCommissionRule[];
  reviews: AdminReviewItem[];
  complaints: AdminComplaintItem[];
  disputes: AdminSupportDisputeItem[];
  notifications: AdminNotificationItem[];
  content: AdminWebsiteContentState;
  settings: AdminPlatformSettingsState;
  auditLogs: AdminAuditLogEntry[];

  unassignedCount: number;
  pendingVerificationCount: number;
  openComplaintCount: number;
  openDisputeCount: number;
  unreadAdminNotificationCount: number;

  updateBookingStatus: (reference: string, status: BookingStatus) => void;
  assignTechnicianToBooking: (reference: string, technicianId: string) => void;
  toggleCustomerStatus: (customerId: string) => void;
  addTechnician: (
    tech: Omit<AdminTechnicianItem, "id" | "activeJobsToday">,
  ) => void;
  setTechnicianVerification: (
    techId: string,
    status: AdminTechnicianItem["verificationStatus"],
  ) => void;
  reviewVerification: (
    id: string,
    decision: AdminVerificationRequest["status"],
    note?: string,
  ) => void;
  upsertCategory: (cat: AdminCategoryItem, isNew: boolean) => void;
  upsertServicePricing: (svc: AdminServicePricingItem, isNew: boolean) => void;
  upsertArea: (area: AdminAreaItem, isNew: boolean) => void;
  issueDemoRefund: (
    invoiceId: string,
    amountBDT: number,
    reason: string,
  ) => void;
  updateCommissionRule: (
    id: string,
    patch: Partial<AdminCommissionRule>,
  ) => void;
  applyGlobalCommissionPct: (platformPct: number) => void;
  moderateReview: (id: string, status: AdminReviewItem["status"]) => void;
  updateComplaint: (
    id: string,
    patch: Partial<
      Pick<
        AdminComplaintItem,
        "status" | "resolutionNote" | "refundRecommendationBDT"
      >
    >,
  ) => void;
  updateDispute: (
    id: string,
    status: AdminSupportDisputeItem["status"],
    resolutionNote?: string,
  ) => void;
  toggleAdminNotificationRead: (id: string) => void;
  markAllAdminNotificationsRead: () => void;
  sendDemoBroadcast: (input: {
    title: string;
    message: string;
    audience: AdminNotificationItem["audience"];
    priority: AdminNotificationItem["priority"];
  }) => void;
  saveWebsiteContent: (next: AdminWebsiteContentState) => void;
  savePlatformSettings: (next: AdminPlatformSettingsState) => void;
}

const AdminPortalContext = React.createContext<AdminPortalContextValue | null>(
  null,
);

export function AdminPortalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [bookings, setBookings] = React.useState(INITIAL_ADMIN_BOOKINGS);
  const [customers, setCustomers] = React.useState(INITIAL_ADMIN_CUSTOMERS);
  const [technicians, setTechnicians] = React.useState(
    INITIAL_ADMIN_TECHNICIANS,
  );
  const [verifications, setVerifications] = React.useState(
    INITIAL_VERIFICATION_QUEUE,
  );
  const [categories, setCategories] = React.useState(INITIAL_ADMIN_CATEGORIES);
  const [services, setServices] = React.useState(INITIAL_ADMIN_SERVICES);
  const [areas, setAreas] = React.useState(INITIAL_ADMIN_AREAS);
  const [payments, setPayments] = React.useState(INITIAL_ADMIN_PAYMENTS);
  const [commissionRules, setCommissionRules] = React.useState(
    INITIAL_COMMISSION_RULES,
  );
  const [reviews, setReviews] = React.useState(INITIAL_ADMIN_REVIEWS);
  const [complaints, setComplaints] = React.useState(INITIAL_ADMIN_COMPLAINTS);
  const [disputes, setDisputes] = React.useState(INITIAL_ADMIN_DISPUTES);
  const [notifications, setNotifications] = React.useState(
    INITIAL_ADMIN_NOTIFICATIONS,
  );
  const [content, setContent] = React.useState(INITIAL_WEBSITE_CONTENT);
  const [settings, setSettings] = React.useState(INITIAL_PLATFORM_SETTINGS);
  const [auditLogs, setAuditLogs] = React.useState(INITIAL_AUDIT_LOGS);

  const appendAudit = React.useCallback(
    (
      module: AdminAuditLogEntry["module"],
      action: string,
      target: string,
      summary: string,
    ) => {
      const entry: AdminAuditLogEntry = {
        id: `aud-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        timestamp: "Just now",
        actor: "Arif Chowdhury (Demo)",
        role: "Sylhet Ops Lead",
        module,
        action,
        target,
        summary,
      };
      setAuditLogs((prev) => [entry, ...prev]);
    },
    [],
  );

  const updateBookingStatus = React.useCallback(
    (reference: string, status: BookingStatus) => {
      setBookings((prev) =>
        prev.map((b) => (b.reference === reference ? { ...b, status } : b)),
      );
      appendAudit(
        "Bookings",
        "Updated status",
        reference,
        `Changed Sylhet booking status to "${status}".`,
      );
    },
    [appendAudit],
  );

  const assignTechnicianToBooking = React.useCallback(
    (reference: string, technicianId: string) => {
      const tech = technicians.find((t) => t.id === technicianId);
      if (!tech) return;

      setBookings((prev) =>
        prev.map((b) =>
          b.reference === reference
            ? {
                ...b,
                status: b.status === "requested" ? "assigned" : b.status,
                assignedTechnicianId: tech.id,
                assignedTechnicianName: `${tech.name} (${tech.badgeCode})`,
              }
            : b,
        ),
      );
      setTechnicians((prev) =>
        prev.map((t) =>
          t.id === technicianId
            ? { ...t, activeJobsToday: t.activeJobsToday + 1 }
            : t,
        ),
      );
      appendAudit(
        "Dispatch",
        "Assigned provider",
        reference,
        `Assigned ${tech.name} (${tech.badgeCode}) to ${reference}.`,
      );
    },
    [technicians, appendAudit],
  );

  const toggleCustomerStatus = React.useCallback(
    (customerId: string) => {
      const target = customers.find((c) => c.id === customerId);
      if (!target) return;
      const nextStatus: AdminCustomerItem["status"] =
        target.status === "active" ? "flagged" : "active";
      setCustomers((prev) =>
        prev.map((c) =>
          c.id === customerId ? { ...c, status: nextStatus } : c,
        ),
      );
      appendAudit(
        "Customers",
        nextStatus === "flagged" ? "Flagged account" : "Restored account",
        target.name,
        `Marked customer "${target.name}" as ${nextStatus}.`,
      );
    },
    [customers, appendAudit],
  );

  const addTechnician = React.useCallback(
    (tech: Omit<AdminTechnicianItem, "id" | "activeJobsToday">) => {
      const record: AdminTechnicianItem = {
        ...tech,
        id: `tech-${Date.now()}`,
        activeJobsToday: 0,
      };
      setTechnicians((prev) => [record, ...prev]);
      appendAudit(
        "Technicians",
        "Added provider",
        record.badgeCode,
        `Added ${record.name} (${record.tradeLabel}) to Sylhet roster.`,
      );
    },
    [appendAudit],
  );

  const setTechnicianVerification = React.useCallback(
    (techId: string, status: AdminTechnicianItem["verificationStatus"]) => {
      let targetLabel = techId;
      setTechnicians((prev) =>
        prev.map((t) => {
          if (t.id !== techId) return t;
          targetLabel = `${t.name} (${t.badgeCode})`;
          return {
            ...t,
            verificationStatus: status,
            onDuty: status === "suspended" ? false : t.onDuty,
          };
        }),
      );
      appendAudit(
        "Technicians",
        "Updated status",
        targetLabel,
        `Set provider verification/account status to "${status}".`,
      );
    },
    [appendAudit],
  );

  const reviewVerification = React.useCallback(
    (
      id: string,
      decision: AdminVerificationRequest["status"],
      note?: string,
    ) => {
      const applicant = verifications.find((v) => v.id === id);
      setVerifications((prev) =>
        prev.map((v) =>
          v.id === id
            ? { ...v, status: decision, reviewerNote: note ?? v.reviewerNote }
            : v,
        ),
      );

      if (decision === "approved" && applicant) {
        const badgeCode = `NF-P${Math.floor(300 + Math.random() * 600)}`;
        setTechnicians((prev) => [
          {
            id: `tech-ver-${Date.now()}`,
            badgeCode,
            name: applicant.applicantName,
            phoneMasked: applicant.phoneMasked,
            trade: applicant.trade,
            tradeLabel: applicant.tradeLabel,
            zones: applicant.preferredZones,
            experienceYears: applicant.experienceYears,
            activeJobsToday: 0,
            onDuty: true,
            verificationStatus: "verified",
          },
          ...prev,
        ]);
      }

      appendAudit(
        "Verification",
        `Application ${decision}`,
        id,
        `${applicant?.applicantName ?? id} marked "${decision}"${note ? ` — ${note}` : ""}.`,
      );
    },
    [verifications, appendAudit],
  );

  const upsertCategory = React.useCallback(
    (cat: AdminCategoryItem, isNew: boolean) => {
      setCategories((prev) =>
        isNew
          ? [cat, ...prev]
          : prev.map((c) => (c.slug === cat.slug ? cat : c)),
      );
      appendAudit(
        "Catalog",
        isNew ? "Created category" : "Updated category",
        cat.name,
        `${isNew ? "Created" : "Updated"} service category "${cat.name}" (${cat.active ? "active" : "inactive"}).`,
      );
    },
    [appendAudit],
  );

  const upsertServicePricing = React.useCallback(
    (svc: AdminServicePricingItem, isNew: boolean) => {
      setServices((prev) =>
        isNew ? [svc, ...prev] : prev.map((s) => (s.id === svc.id ? svc : s)),
      );
      appendAudit(
        "Catalog",
        isNew ? "Created service" : "Updated pricing",
        svc.title,
        `${isNew ? "Added" : "Updated"} "${svc.title}" (৳${svc.minBDT}–৳${svc.maxBDT}).`,
      );
    },
    [appendAudit],
  );

  const upsertArea = React.useCallback(
    (area: AdminAreaItem, isNew: boolean) => {
      setAreas((prev) =>
        isNew ? [area, ...prev] : prev.map((a) => (a.id === area.id ? area : a)),
      );
      appendAudit(
        "Areas",
        isNew ? "Added Sylhet area" : "Updated Sylhet area",
        area.name,
        `Set ${area.name} (${area.postalRange}) status to "${area.status}".`,
      );
    },
    [appendAudit],
  );

  const issueDemoRefund = React.useCallback(
    (invoiceId: string, amountBDT: number, reason: string) => {
      setPayments((prev) =>
        prev.map((p) =>
          p.invoiceId === invoiceId
            ? { ...p, refundedBDT: amountBDT, status: "refunded" }
            : p,
        ),
      );
      appendAudit(
        "Payments",
        "Issued demo refund",
        invoiceId,
        `Recorded simulated refund of ৳${amountBDT}. Reason: ${reason}.`,
      );
    },
    [appendAudit],
  );

  const updateCommissionRule = React.useCallback(
    (id: string, patch: Partial<AdminCommissionRule>) => {
      let targetLabel = id;
      let pctSummary = "";
      setCommissionRules((prev) =>
        prev.map((rule) => {
          if (rule.id !== id) return rule;
          const nextPlatform =
            patch.platformCommissionPct ?? rule.platformCommissionPct;
          const nextProvider = Math.max(0, 100 - nextPlatform);
          targetLabel = rule.categoryLabel;
          pctSummary = `${nextPlatform}% platform / ${nextProvider}% provider`;
          return {
            ...rule,
            ...patch,
            platformCommissionPct: nextPlatform,
            providerSharePct: nextProvider,
            effectiveLabel: "Updated just now (Demo)",
          };
        }),
      );
      appendAudit(
        "Commissions",
        "Updated category rule",
        targetLabel,
        `Set ${targetLabel} commission split to ${pctSummary}.`,
      );
    },
    [appendAudit],
  );

  const applyGlobalCommissionPct = React.useCallback(
    (platformPct: number) => {
      const clamped = Math.min(40, Math.max(5, Math.round(platformPct)));
      const providerPct = 100 - clamped;
      setCommissionRules((prev) =>
        prev.map((rule) => ({
          ...rule,
          platformCommissionPct: clamped,
          providerSharePct: providerPct,
          effectiveLabel: "Global baseline applied (Demo)",
        })),
      );
      setSettings((prev) => ({
        ...prev,
        technicianSharePercent: providerPct,
      }));
      appendAudit(
        "Commissions",
        "Applied global default",
        `${clamped}% / ${providerPct}%`,
        `Applied ${clamped}% platform commission (${providerPct}% provider share) across all 8 categories.`,
      );
    },
    [appendAudit],
  );

  const moderateReview = React.useCallback(
    (id: string, status: AdminReviewItem["status"]) => {
      setReviews((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status } : r)),
      );
      appendAudit(
        "Reviews",
        "Moderated review",
        id,
        `Set review ${id} moderation status to "${status}".`,
      );
    },
    [appendAudit],
  );

  const updateComplaint = React.useCallback(
    (
      id: string,
      patch: Partial<
        Pick<
          AdminComplaintItem,
          "status" | "resolutionNote" | "refundRecommendationBDT"
        >
      >,
    ) => {
      setComplaints((prev) =>
        prev.map((c) => (c.id === id ? { ...c, ...patch } : c)),
      );
      appendAudit(
        "Complaints",
        patch.status ? `Complaint ${patch.status}` : "Updated complaint",
        id,
        `Updated complaint ${id}${patch.status ? ` to "${patch.status}"` : ""}${patch.resolutionNote ? ` — ${patch.resolutionNote}` : ""}.`,
      );
    },
    [appendAudit],
  );

  const updateDispute = React.useCallback(
    (
      id: string,
      status: AdminSupportDisputeItem["status"],
      resolutionNote?: string,
    ) => {
      setDisputes((prev) =>
        prev.map((d) =>
          d.id === id
            ? {
                ...d,
                status,
                resolutionNote: resolutionNote ?? d.resolutionNote,
              }
            : d,
        ),
      );
      appendAudit(
        "Support",
        "Updated ticket",
        id,
        `Set ticket ${id} to "${status}"${resolutionNote ? ` — ${resolutionNote}` : ""}.`,
      );
    },
    [appendAudit],
  );

  const toggleAdminNotificationRead = React.useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n)),
    );
  }, []);

  const markAllAdminNotificationsRead = React.useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const sendDemoBroadcast = React.useCallback(
    (input: {
      title: string;
      message: string;
      audience: AdminNotificationItem["audience"];
      priority: AdminNotificationItem["priority"];
    }) => {
      const record: AdminNotificationItem = {
        id: `anotif-${Date.now()}`,
        title: `Broadcast (${input.audience}): ${input.title}`,
        message: input.message,
        category: "broadcast",
        audience: input.audience,
        priority: input.priority,
        timestamp: "Just now (Demo)",
        read: false,
      };
      setNotifications((prev) => [record, ...prev]);
      appendAudit(
        "Notifications",
        "Sent demo broadcast",
        input.audience,
        `Composed simulated announcement "${input.title}" for ${input.audience}.`,
      );
    },
    [appendAudit],
  );

  const saveWebsiteContent = React.useCallback(
    (next: AdminWebsiteContentState) => {
      setContent(next);
      appendAudit(
        "Content",
        "Published CMS draft",
        "Homepage & FAQ",
        `Saved updated homepage copy and ${next.faqs.length} FAQ items (demo).`,
      );
    },
    [appendAudit],
  );

  const savePlatformSettings = React.useCallback(
    (next: AdminPlatformSettingsState) => {
      setSettings(next);
      appendAudit(
        "Settings",
        "Updated settings",
        "Platform Config",
        `Updated Sylhet dispatch cutoff (${next.dispatchCutoffMinutes}m), provider share (${next.technicianSharePercent}%), maintenance mode (${next.maintenanceBannerMode ? "on" : "off"}).`,
      );
    },
    [appendAudit],
  );

  const unassignedCount = React.useMemo(
    () =>
      bookings.filter((b) => b.status === "requested" && !b.assignedTechnicianId)
        .length,
    [bookings],
  );

  const pendingVerificationCount = React.useMemo(
    () =>
      verifications.filter(
        (v) => v.status === "pending" || v.status === "clarification-requested",
      ).length,
    [verifications],
  );

  const openComplaintCount = React.useMemo(
    () => complaints.filter((c) => c.status !== "resolved").length,
    [complaints],
  );

  const openDisputeCount = React.useMemo(
    () => disputes.filter((d) => d.status !== "resolved").length,
    [disputes],
  );

  const unreadAdminNotificationCount = React.useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications],
  );

  const value = React.useMemo<AdminPortalContextValue>(
    () => ({
      bookings,
      customers,
      technicians,
      verifications,
      categories,
      services,
      areas,
      payments,
      commissionRules,
      reviews,
      complaints,
      disputes,
      notifications,
      content,
      settings,
      auditLogs,
      unassignedCount,
      pendingVerificationCount,
      openComplaintCount,
      openDisputeCount,
      unreadAdminNotificationCount,
      updateBookingStatus,
      assignTechnicianToBooking,
      toggleCustomerStatus,
      addTechnician,
      setTechnicianVerification,
      reviewVerification,
      upsertCategory,
      upsertServicePricing,
      upsertArea,
      issueDemoRefund,
      updateCommissionRule,
      applyGlobalCommissionPct,
      moderateReview,
      updateComplaint,
      updateDispute,
      toggleAdminNotificationRead,
      markAllAdminNotificationsRead,
      sendDemoBroadcast,
      saveWebsiteContent,
      savePlatformSettings,
    }),
    [
      bookings,
      customers,
      technicians,
      verifications,
      categories,
      services,
      areas,
      payments,
      commissionRules,
      reviews,
      complaints,
      disputes,
      notifications,
      content,
      settings,
      auditLogs,
      unassignedCount,
      pendingVerificationCount,
      openComplaintCount,
      openDisputeCount,
      unreadAdminNotificationCount,
      updateBookingStatus,
      assignTechnicianToBooking,
      toggleCustomerStatus,
      addTechnician,
      setTechnicianVerification,
      reviewVerification,
      upsertCategory,
      upsertServicePricing,
      upsertArea,
      issueDemoRefund,
      updateCommissionRule,
      applyGlobalCommissionPct,
      moderateReview,
      updateComplaint,
      updateDispute,
      toggleAdminNotificationRead,
      markAllAdminNotificationsRead,
      sendDemoBroadcast,
      saveWebsiteContent,
      savePlatformSettings,
    ],
  );

  return (
    <AdminPortalContext.Provider value={value}>
      {children}
    </AdminPortalContext.Provider>
  );
}

export function useAdminPortal(): AdminPortalContextValue {
  const ctx = React.useContext(AdminPortalContext);
  if (!ctx) {
    throw new Error("useAdminPortal must be used within an AdminPortalProvider");
  }
  return ctx;
}
