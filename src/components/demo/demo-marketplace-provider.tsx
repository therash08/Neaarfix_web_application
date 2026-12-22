"use client";

import * as React from "react";
import {
  applyAdminAssignProvider,
  applyAdminReviewProvider,
  applyAdminToggleCustomerStatus,
  applyAdminUpsertServiceOverride,
  applyCancelBooking,
  applyCreateBooking,
  applyCustomerRespondQuote,
  applyProviderAcceptJob,
  applyProviderCompleteJob,
  applyProviderDeclineJob,
  applyProviderStartJob,
  applyProviderSubmitQuote,
  applyRescheduleBooking,
  applyUpsertReview,
  buildInitialDemoMarketplaceState,
  DEMO_CUSTOMER_PRIMARY_ID,
  DEMO_MARKETPLACE_STORAGE_KEY,
  loadDemoMarketplaceState,
  resetNearfixDemoStorage,
  saveDemoMarketplaceState,
  type CreateMarketplaceBookingInput,
  type DemoActionResult,
  type DemoAddress,
  type DemoAudienceRole,
  type DemoMarketplaceState,
  type DemoProvider,
  type DemoProviderAvailability,
  type DemoServiceOverride,
} from "@/lib/demo-marketplace";
import type { DhakaTimeSlotOption } from "@/lib/demo-bookings";

interface DemoMarketplaceContextValue {
  state: DemoMarketplaceState;
  hydrated: boolean;
  createBooking: (input: CreateMarketplaceBookingInput) => DemoActionResult;
  providerAcceptJob: (bookingId: string, providerId: string) => DemoActionResult;
  providerDeclineJob: (bookingId: string, providerId: string) => DemoActionResult;
  providerSubmitQuote: (
    bookingId: string,
    providerId: string,
    amountBDT: number,
    note: string,
  ) => DemoActionResult;
  customerRespondQuote: (
    bookingId: string,
    accept: boolean,
    customerName: string,
  ) => DemoActionResult;
  providerStartJob: (bookingId: string, providerId: string) => DemoActionResult;
  providerCompleteJob: (bookingId: string, providerId: string) => DemoActionResult;
  cancelBooking: (
    bookingId: string,
    actorRole: DemoAudienceRole | "guest",
    actorName: string,
    reason?: string,
  ) => DemoActionResult;
  rescheduleBooking: (
    bookingId: string,
    newDate: string,
    newSlot: Pick<DhakaTimeSlotOption, "id" | "labelEn" | "labelBn">,
    actorName: string,
  ) => DemoActionResult;
  upsertReview: (input: {
    bookingId: string;
    customerId: string;
    customerName: string;
    rating: 1 | 2 | 3 | 4 | 5;
    comment: string;
  }) => DemoActionResult;
  adminAssignProvider: (
    bookingId: string,
    providerId: string,
    adminName?: string,
  ) => DemoActionResult;
  adminReviewProvider: (
    providerId: string,
    decision: "approved" | "rejected",
    reason?: string,
    adminName?: string,
  ) => DemoActionResult;
  adminToggleCustomerStatus: (
    customerId: string,
    adminName?: string,
  ) => DemoActionResult;
  adminUpsertServiceOverride: (
    override: Omit<DemoServiceOverride, "updatedAt" | "updatedBy">,
    adminName?: string,
  ) => DemoActionResult;
  registerDemoProvider: (
    provider: Omit<DemoProvider, "id" | "approvalStatus" | "rejectionReason" | "badgeCode" | "joinedAt">,
  ) => DemoProvider;
  updateProviderProfile: (providerId: string, patch: Partial<DemoProvider>) => void;
  setProviderAvailability: (providerId: string, availability: DemoProviderAvailability) => void;
  setCommissionPct: (pct: number) => void;
  toggleFavoriteService: (serviceId: string) => void;
  addAddress: (address: Omit<DemoAddress, "id">) => void;
  updateAddress: (id: string, patch: Partial<DemoAddress>) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string, customerId?: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: (role: DemoAudienceRole, userId?: string) => void;
  attachGuestBookingsToCustomer: (customerId: string) => void;
  moderateReview: (reviewId: string, status: "published" | "flagged" | "hidden") => void;
  resetDemoData: () => void;
}

const DemoMarketplaceContext =
  React.createContext<DemoMarketplaceContextValue | null>(null);

export function DemoMarketplaceProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [state, setState] = React.useState<DemoMarketplaceState>(() =>
    buildInitialDemoMarketplaceState(),
  );
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    const loaded = loadDemoMarketplaceState();
    setState(loaded);
    setHydrated(true);

    const handleStorage = (event: StorageEvent) => {
      if (event.key === DEMO_MARKETPLACE_STORAGE_KEY && event.newValue) {
        try {
          const parsed = JSON.parse(event.newValue) as DemoMarketplaceState;
          if (parsed && parsed.version === 3) {
            setState(parsed);
          }
        } catch {
          // ignore malformed external write
        }
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const commit = React.useCallback((next: DemoMarketplaceState) => {
    setState(next);
    saveDemoMarketplaceState(next);
  }, []);

  const runAction = React.useCallback(
    (fn: (current: DemoMarketplaceState) => DemoActionResult): DemoActionResult => {
      let captured: DemoActionResult = { ok: false, state };
      setState((current) => {
        const res = fn(current);
        captured = res;
        if (res.ok) saveDemoMarketplaceState(res.state);
        return res.ok ? res.state : current;
      });
      return captured;
    },
    [state],
  );

  const createBooking = React.useCallback(
    (input: CreateMarketplaceBookingInput) =>
      runAction((curr) => applyCreateBooking(curr, input)),
    [runAction],
  );

  const providerAcceptJob = React.useCallback(
    (bookingId: string, providerId: string) =>
      runAction((curr) => applyProviderAcceptJob(curr, bookingId, providerId)),
    [runAction],
  );

  const providerDeclineJob = React.useCallback(
    (bookingId: string, providerId: string) =>
      runAction((curr) => applyProviderDeclineJob(curr, bookingId, providerId)),
    [runAction],
  );

  const providerSubmitQuote = React.useCallback(
    (bookingId: string, providerId: string, amountBDT: number, note: string) =>
      runAction((curr) =>
        applyProviderSubmitQuote(curr, bookingId, providerId, amountBDT, note),
      ),
    [runAction],
  );

  const customerRespondQuote = React.useCallback(
    (bookingId: string, accept: boolean, customerName: string) =>
      runAction((curr) =>
        applyCustomerRespondQuote(curr, bookingId, accept, customerName),
      ),
    [runAction],
  );

  const providerStartJob = React.useCallback(
    (bookingId: string, providerId: string) =>
      runAction((curr) => applyProviderStartJob(curr, bookingId, providerId)),
    [runAction],
  );

  const providerCompleteJob = React.useCallback(
    (bookingId: string, providerId: string) =>
      runAction((curr) => applyProviderCompleteJob(curr, bookingId, providerId)),
    [runAction],
  );

  const cancelBooking = React.useCallback(
    (
      bookingId: string,
      actorRole: DemoAudienceRole | "guest",
      actorName: string,
      reason?: string,
    ) =>
      runAction((curr) =>
        applyCancelBooking(curr, bookingId, actorRole, actorName, reason),
      ),
    [runAction],
  );

  const rescheduleBooking = React.useCallback(
    (
      bookingId: string,
      newDate: string,
      newSlot: Pick<DhakaTimeSlotOption, "id" | "labelEn" | "labelBn">,
      actorName: string,
    ) =>
      runAction((curr) =>
        applyRescheduleBooking(curr, bookingId, newDate, newSlot, actorName),
      ),
    [runAction],
  );

  const upsertReview = React.useCallback(
    (input: {
      bookingId: string;
      customerId: string;
      customerName: string;
      rating: 1 | 2 | 3 | 4 | 5;
      comment: string;
    }) => runAction((curr) => applyUpsertReview(curr, input)),
    [runAction],
  );

  const adminAssignProvider = React.useCallback(
    (bookingId: string, providerId: string, adminName?: string) =>
      runAction((curr) =>
        applyAdminAssignProvider(curr, bookingId, providerId, adminName),
      ),
    [runAction],
  );

  const adminReviewProvider = React.useCallback(
    (
      providerId: string,
      decision: "approved" | "rejected",
      reason?: string,
      adminName?: string,
    ) =>
      runAction((curr) =>
        applyAdminReviewProvider(curr, providerId, decision, reason, adminName),
      ),
    [runAction],
  );

  const adminToggleCustomerStatus = React.useCallback(
    (customerId: string, adminName?: string) =>
      runAction((curr) =>
        applyAdminToggleCustomerStatus(curr, customerId, adminName),
      ),
    [runAction],
  );

  const adminUpsertServiceOverride = React.useCallback(
    (
      override: Omit<DemoServiceOverride, "updatedAt" | "updatedBy">,
      adminName?: string,
    ) =>
      runAction((curr) =>
        applyAdminUpsertServiceOverride(curr, override, adminName),
      ),
    [runAction],
  );

  const registerDemoProvider = React.useCallback(
    (
      input: Omit<
        DemoProvider,
        "id" | "approvalStatus" | "rejectionReason" | "badgeCode" | "joinedAt"
      >,
    ): DemoProvider => {
      const created: DemoProvider = {
        ...input,
        id: `demo-provider-app-${Date.now()}`,
        approvalStatus: "pending",
        rejectionReason: null,
        badgeCode: `NF-APP-${String(Math.floor(Math.random() * 90 + 10))}`,
        joinedAt: new Date().toISOString(),
      };
      setState((curr) => {
        const next: DemoMarketplaceState = {
          ...curr,
          providers: [created, ...curr.providers],
          notifications: [
            {
              id: `ntf-app-${Date.now()}`,
              audienceRole: "admin",
              titleEn: "New provider application",
              titleBn: "নতুন সেবাদাতার আবেদন",
              bodyEn: `${created.fullName} applied for ${created.profession}.`,
              bodyBn: `${created.fullName} ${created.professionBn} হিসেবে আবেদন করেছেন।`,
              href: "/admin/providers/applications",
              createdAt: created.joinedAt,
              read: false,
              category: "application",
            },
            ...curr.notifications,
          ],
          activities: [
            {
              id: `act-app-${Date.now()}`,
              actorRole: "provider",
              actorName: created.fullName,
              action: "provider.applied",
              targetId: created.id,
              summary: `Submitted pending demo application (${created.profession})`,
              at: created.joinedAt,
            },
            ...curr.activities,
          ],
        };
        saveDemoMarketplaceState(next);
        return next;
      });
      return created;
    },
    [],
  );

  const updateProviderProfile = React.useCallback(
    (providerId: string, patch: Partial<DemoProvider>) => {
      setState((curr) => {
        const next: DemoMarketplaceState = {
          ...curr,
          providers: curr.providers.map((p) =>
            p.id === providerId ? { ...p, ...patch } : p,
          ),
        };
        saveDemoMarketplaceState(next);
        return next;
      });
    },
    [],
  );

  const setProviderAvailability = React.useCallback(
    (providerId: string, availability: DemoProviderAvailability) => {
      updateProviderProfile(providerId, { availability });
    },
    [updateProviderProfile],
  );

  const setCommissionPct = React.useCallback((pct: number) => {
    const clean = Math.max(0, Math.min(40, Math.round(pct)));
    setState((curr) => {
      const next = { ...curr, commissionPct: clean };
      saveDemoMarketplaceState(next);
      return next;
    });
  }, []);

  const toggleFavoriteService = React.useCallback((serviceId: string) => {
    setState((curr) => {
      const exists = curr.favoriteServiceIds.includes(serviceId);
      const next: DemoMarketplaceState = {
        ...curr,
        favoriteServiceIds: exists
          ? curr.favoriteServiceIds.filter((id) => id !== serviceId)
          : [serviceId, ...curr.favoriteServiceIds],
      };
      saveDemoMarketplaceState(next);
      return next;
    });
  }, []);

  const addAddress = React.useCallback((address: Omit<DemoAddress, "id">) => {
    setState((curr) => {
      const created: DemoAddress = { ...address, id: `addr-${Date.now()}` };
      const existing = address.isDefault
        ? curr.addresses.map((a) =>
            a.customerId === address.customerId ? { ...a, isDefault: false } : a,
          )
        : curr.addresses;
      const next: DemoMarketplaceState = {
        ...curr,
        addresses: [created, ...existing],
      };
      saveDemoMarketplaceState(next);
      return next;
    });
  }, []);

  const updateAddress = React.useCallback(
    (id: string, patch: Partial<DemoAddress>) => {
      setState((curr) => {
        const next: DemoMarketplaceState = {
          ...curr,
          addresses: curr.addresses.map((a) =>
            a.id === id ? { ...a, ...patch } : a,
          ),
        };
        saveDemoMarketplaceState(next);
        return next;
      });
    },
    [],
  );

  const deleteAddress = React.useCallback((id: string) => {
    setState((curr) => {
      const next: DemoMarketplaceState = {
        ...curr,
        addresses: curr.addresses.filter((a) => a.id !== id),
      };
      saveDemoMarketplaceState(next);
      return next;
    });
  }, []);

  const setDefaultAddress = React.useCallback(
    (id: string, customerId = DEMO_CUSTOMER_PRIMARY_ID) => {
      setState((curr) => {
        const next: DemoMarketplaceState = {
          ...curr,
          addresses: curr.addresses.map((a) =>
            a.customerId === customerId ? { ...a, isDefault: a.id === id } : a,
          ),
        };
        saveDemoMarketplaceState(next);
        return next;
      });
    },
    [],
  );

  const markNotificationRead = React.useCallback((id: string) => {
    setState((curr) => {
      const next: DemoMarketplaceState = {
        ...curr,
        notifications: curr.notifications.map((n) =>
          n.id === id ? { ...n, read: true } : n,
        ),
      };
      saveDemoMarketplaceState(next);
      return next;
    });
  }, []);

  const markAllNotificationsRead = React.useCallback(
    (role: DemoAudienceRole, userId?: string) => {
      setState((curr) => {
        const next: DemoMarketplaceState = {
          ...curr,
          notifications: curr.notifications.map((n) => {
            if (n.audienceRole !== role) return n;
            if (userId && n.targetUserId && n.targetUserId !== userId) return n;
            return { ...n, read: true };
          }),
        };
        saveDemoMarketplaceState(next);
        return next;
      });
    },
    [],
  );

  const attachGuestBookingsToCustomer = React.useCallback(
    (customerId: string) => {
      setState((curr) => {
        const next: DemoMarketplaceState = {
          ...curr,
          bookings: curr.bookings.map((b) =>
            b.customerId === DEMO_CUSTOMER_PRIMARY_ID && customerId !== DEMO_CUSTOMER_PRIMARY_ID
              ? { ...b, customerId }
              : b,
          ),
        };
        saveDemoMarketplaceState(next);
        return next;
      });
    },
    [],
  );

  const moderateReview = React.useCallback(
    (reviewId: string, status: "published" | "flagged" | "hidden") => {
      setState((curr) => {
        const next: DemoMarketplaceState = {
          ...curr,
          reviews: curr.reviews.map((r) =>
            r.id === reviewId ? { ...r, moderationStatus: status } : r,
          ),
        };
        saveDemoMarketplaceState(next);
        return next;
      });
    },
    [],
  );

  const resetDemoData = React.useCallback(() => {
    commit(resetNearfixDemoStorage());
  }, [commit]);

  const value = React.useMemo<DemoMarketplaceContextValue>(
    () => ({
      state,
      hydrated,
      createBooking,
      providerAcceptJob,
      providerDeclineJob,
      providerSubmitQuote,
      customerRespondQuote,
      providerStartJob,
      providerCompleteJob,
      cancelBooking,
      rescheduleBooking,
      upsertReview,
      adminAssignProvider,
      adminReviewProvider,
      adminToggleCustomerStatus,
      adminUpsertServiceOverride,
      registerDemoProvider,
      updateProviderProfile,
      setProviderAvailability,
      setCommissionPct,
      toggleFavoriteService,
      addAddress,
      updateAddress,
      deleteAddress,
      setDefaultAddress,
      markNotificationRead,
      markAllNotificationsRead,
      attachGuestBookingsToCustomer,
      moderateReview,
      resetDemoData,
    }),
    [
      state,
      hydrated,
      createBooking,
      providerAcceptJob,
      providerDeclineJob,
      providerSubmitQuote,
      customerRespondQuote,
      providerStartJob,
      providerCompleteJob,
      cancelBooking,
      rescheduleBooking,
      upsertReview,
      adminAssignProvider,
      adminReviewProvider,
      adminToggleCustomerStatus,
      adminUpsertServiceOverride,
      registerDemoProvider,
      updateProviderProfile,
      setProviderAvailability,
      setCommissionPct,
      toggleFavoriteService,
      addAddress,
      updateAddress,
      deleteAddress,
      setDefaultAddress,
      markNotificationRead,
      markAllNotificationsRead,
      attachGuestBookingsToCustomer,
      moderateReview,
      resetDemoData,
    ],
  );

  return (
    <DemoMarketplaceContext.Provider value={value}>
      {children}
    </DemoMarketplaceContext.Provider>
  );
}

export function useDemoMarketplace(): DemoMarketplaceContextValue {
  const ctx = React.useContext(DemoMarketplaceContext);
  if (!ctx) {
    throw new Error(
      "useDemoMarketplace must be used within a DemoMarketplaceProvider",
    );
  }
  return ctx;
}
