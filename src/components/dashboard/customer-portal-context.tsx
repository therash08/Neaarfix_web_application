"use client";

import * as React from "react";
import {
  INITIAL_CUSTOMER_BOOKINGS,
  INITIAL_CUSTOMER_PROFILE,
  INITIAL_FAVORITE_SERVICE_IDS,
  INITIAL_NOTIFICATIONS,
  INITIAL_PAYMENT_HISTORY,
  INITIAL_REVIEWS,
  INITIAL_SAVED_ADDRESSES,
  INITIAL_SUPPORT_TICKETS,
} from "@/data/mock-dashboard";
import type {
  CustomerBookingRecord,
  CustomerNotificationRecord,
  CustomerProfileState,
  CustomerReviewRecord,
  PaymentHistoryRecord,
  SavedAddressRecord,
  SupportTicketRecord,
} from "@/types/dashboard";

interface CustomerPortalContextValue {
  profile: CustomerProfileState;
  bookings: CustomerBookingRecord[];
  addresses: SavedAddressRecord[];
  payments: PaymentHistoryRecord[];
  notifications: CustomerNotificationRecord[];
  reviews: CustomerReviewRecord[];
  tickets: SupportTicketRecord[];
  favoriteServiceIds: string[];
  unreadCount: number;
  rescheduleBooking: (
    reference: string,
    newDateLabel: string,
    newSlot: string,
  ) => void;
  cancelBooking: (reference: string, reason: string) => void;
  addAddress: (addr: Omit<SavedAddressRecord, "id">) => void;
  updateAddress: (id: string, patch: Partial<SavedAddressRecord>) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  toggleNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  toggleFavoriteService: (serviceId: string) => void;
  submitReview: (review: Omit<CustomerReviewRecord, "id" | "dateLabel">) => void;
  createSupportTicket: (
    ticket: Pick<
      SupportTicketRecord,
      "bookingRef" | "subject" | "category" | "message"
    >,
  ) => SupportTicketRecord;
  updateProfile: (patch: Partial<CustomerProfileState>) => void;
}

const CustomerPortalContext =
  React.createContext<CustomerPortalContextValue | null>(null);

export function CustomerPortalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [profile, setProfile] = React.useState<CustomerProfileState>(
    INITIAL_CUSTOMER_PROFILE,
  );
  const [bookings, setBookings] = React.useState<CustomerBookingRecord[]>(
    INITIAL_CUSTOMER_BOOKINGS,
  );
  const [addresses, setAddresses] = React.useState<SavedAddressRecord[]>(
    INITIAL_SAVED_ADDRESSES,
  );
  const [payments, setPayments] = React.useState<PaymentHistoryRecord[]>(
    INITIAL_PAYMENT_HISTORY,
  );
  const [notifications, setNotifications] = React.useState<
    CustomerNotificationRecord[]
  >(INITIAL_NOTIFICATIONS);
  const [reviews, setReviews] =
    React.useState<CustomerReviewRecord[]>(INITIAL_REVIEWS);
  const [tickets, setTickets] = React.useState<SupportTicketRecord[]>(
    INITIAL_SUPPORT_TICKETS,
  );
  const [favoriteServiceIds, setFavoriteServiceIds] = React.useState<string[]>(
    INITIAL_FAVORITE_SERVICE_IDS,
  );

  const pushNotification = React.useCallback(
    (item: Omit<CustomerNotificationRecord, "id" | "timeAgo" | "unread">) => {
      const record: CustomerNotificationRecord = {
        ...item,
        id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        timeAgo: "Just now",
        unread: true,
      };
      setNotifications((prev) => [record, ...prev]);
    },
    [],
  );

  const rescheduleBooking = React.useCallback(
    (reference: string, newDateLabel: string, newSlot: string) => {
      setBookings((prev) =>
        prev.map((item) => {
          if (item.reference !== reference) return item;
          return {
            ...item,
            scheduledDateLabel: newDateLabel,
            scheduledSlot: newSlot,
            timeline: [
              ...item.timeline.slice(0, -1),
              {
                id: `tl-resched-${Date.now()}`,
                label: "Arrival window rescheduled",
                description: `Updated to ${newDateLabel}, ${newSlot} (simulated).`,
                timestamp: "Just now",
                state: "current",
              },
              item.timeline[item.timeline.length - 1],
            ],
          };
        }),
      );

      pushNotification({
        title: `Booking ${reference} rescheduled`,
        message: `New window set to ${newDateLabel}, ${newSlot}.`,
        category: "schedule",
        href: `/customer/bookings/${reference}`,
      });
    },
    [pushNotification],
  );

  const cancelBooking = React.useCallback(
    (reference: string, reason: string) => {
      setBookings((prev) =>
        prev.map((item) => {
          if (item.reference !== reference) return item;
          return {
            ...item,
            status: "cancelled",
            canReschedule: false,
            canCancel: false,
            timeline: [
              ...item.timeline.filter((t) => t.state === "completed"),
              {
                id: `tl-cancel-${Date.now()}`,
                label: "Cancelled before dispatch",
                description: `Customer cancelled free of charge. Reason: ${reason}.`,
                timestamp: "Just now",
                state: "cancelled",
              },
            ],
          };
        }),
      );

      setPayments((prev) =>
        prev.map((p) =>
          p.bookingRef === reference
            ? {
                ...p,
                status: "void",
                totalBDT: 0,
                laborBDT: 0,
                partsBDT: 0,
                note: "Cancelled before dispatch — zero fee charged.",
              }
            : p,
        ),
      );

      pushNotification({
        title: `Booking ${reference} cancelled`,
        message: "Cancelled prior to technician dispatch with zero fee.",
        category: "dispatch",
        href: `/customer/bookings/${reference}`,
      });
    },
    [pushNotification],
  );

  const addAddress = React.useCallback(
    (addr: Omit<SavedAddressRecord, "id">) => {
      const id = `addr-${Date.now()}`;
      setAddresses((prev) => {
        const normalized = addr.isDefault
          ? prev.map((item) => ({ ...item, isDefault: false }))
          : prev;
        return [{ ...addr, id }, ...normalized];
      });
    },
    [],
  );

  const updateAddress = React.useCallback(
    (id: string, patch: Partial<SavedAddressRecord>) => {
      setAddresses((prev) =>
        prev.map((item) => {
          if (item.id === id) return { ...item, ...patch };
          if (patch.isDefault) return { ...item, isDefault: false };
          return item;
        }),
      );
    },
    [],
  );

  const deleteAddress = React.useCallback((id: string) => {
    setAddresses((prev) => {
      const remaining = prev.filter((item) => item.id !== id);
      if (remaining.length > 0 && !remaining.some((a) => a.isDefault)) {
        remaining[0] = { ...remaining[0], isDefault: true };
      }
      return remaining;
    });
  }, []);

  const setDefaultAddress = React.useCallback((id: string) => {
    setAddresses((prev) =>
      prev.map((item) => ({ ...item, isDefault: item.id === id })),
    );
  }, []);

  const toggleNotificationRead = React.useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, unread: !item.unread } : item,
      ),
    );
  }, []);

  const markAllNotificationsRead = React.useCallback(() => {
    setNotifications((prev) =>
      prev.map((item) => ({ ...item, unread: false })),
    );
  }, []);

  const toggleFavoriteService = React.useCallback((serviceId: string) => {
    setFavoriteServiceIds((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [serviceId, ...prev],
    );
  }, []);

  const submitReview = React.useCallback(
    (review: Omit<CustomerReviewRecord, "id" | "dateLabel">) => {
      const newRecord: CustomerReviewRecord = {
        ...review,
        id: `rev-${Date.now()}`,
        dateLabel: "Today",
      };
      setReviews((prev) => [newRecord, ...prev]);
      setBookings((prev) =>
        prev.map((b) =>
          b.reference === review.bookingRef ? { ...b, hasReview: true } : b,
        ),
      );
    },
    [],
  );

  const createSupportTicket = React.useCallback(
    (
      input: Pick<
        SupportTicketRecord,
        "bookingRef" | "subject" | "category" | "message"
      >,
    ) => {
      const created: SupportTicketRecord = {
        ...input,
        id: `SUP-2026-${Math.floor(1100 + Math.random() * 8800)}`,
        status: "open",
        createdAt: "Today",
        lastUpdate: "Just now",
      };
      setTickets((prev) => [created, ...prev]);
      pushNotification({
        title: `Support ticket ${created.id} opened`,
        message: `Logged under ${created.category}: "${created.subject}".`,
        category: "support",
        href: "/customer/support",
      });
      return created;
    },
    [pushNotification],
  );

  const updateProfile = React.useCallback(
    (patch: Partial<CustomerProfileState>) => {
      setProfile((prev) => ({ ...prev, ...patch }));
    },
    [],
  );

  const unreadCount = React.useMemo(
    () => notifications.filter((n) => n.unread).length,
    [notifications],
  );

  const value = React.useMemo<CustomerPortalContextValue>(
    () => ({
      profile,
      bookings,
      addresses,
      payments,
      notifications,
      reviews,
      tickets,
      favoriteServiceIds,
      unreadCount,
      rescheduleBooking,
      cancelBooking,
      addAddress,
      updateAddress,
      deleteAddress,
      setDefaultAddress,
      toggleNotificationRead,
      markAllNotificationsRead,
      toggleFavoriteService,
      submitReview,
      createSupportTicket,
      updateProfile,
    }),
    [
      profile,
      bookings,
      addresses,
      payments,
      notifications,
      reviews,
      tickets,
      favoriteServiceIds,
      unreadCount,
      rescheduleBooking,
      cancelBooking,
      addAddress,
      updateAddress,
      deleteAddress,
      setDefaultAddress,
      toggleNotificationRead,
      markAllNotificationsRead,
      toggleFavoriteService,
      submitReview,
      createSupportTicket,
      updateProfile,
    ],
  );

  return (
    <CustomerPortalContext.Provider value={value}>
      {children}
    </CustomerPortalContext.Provider>
  );
}

export function useCustomerPortal(): CustomerPortalContextValue {
  const ctx = React.useContext(CustomerPortalContext);
  if (!ctx) {
    throw new Error(
      "useCustomerPortal must be used within a CustomerPortalProvider",
    );
  }
  return ctx;
}
