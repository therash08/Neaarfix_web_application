import type { TranslationPair } from "../types";

export const BOOKING_TRANSLATIONS = {
  // Canonical Statuses (presentation layer only; backend enum values remain unchanged)
  statusPending: { en: "Pending", bn: "অপেক্ষমাণ" },
  statusConfirmed: { en: "Confirmed", bn: "নিশ্চিত" },
  statusAccepted: { en: "Accepted", bn: "গৃহীত" },
  statusRejected: { en: "Rejected", bn: "প্রত্যাখ্যাত" },
  statusInProgress: { en: "In Progress", bn: "কাজ চলছে" },
  statusCompleted: { en: "Completed", bn: "সম্পন্ন" },
  statusCancelled: { en: "Cancelled", bn: "বাতিল" },
  statusPaid: { en: "Paid", bn: "পরিশোধিত" },
  statusUnpaid: { en: "Unpaid", bn: "অপরিশোধিত" },
  statusAvailable: { en: "Available", bn: "উপলব্ধ" },
  statusUnavailable: { en: "Unavailable", bn: "বর্তমানে উপলব্ধ নয়" },
  statusRequested: { en: "Requested", bn: "অনুরোধকৃত" },
  statusAssigned: { en: "Assigned", bn: "নির্ধারিত" },
  statusOnTheWay: { en: "On the Way", bn: "পথে আছেন" },
  statusAwaitingConfirmation: {
    en: "Awaiting Confirmation",
    bn: "নিশ্চিতকরণের অপেক্ষায়",
  },

  // Booking Actions & Steps
  bookNow: { en: "Book Now", bn: "এখনই বুক করুন" },
  confirm: { en: "Confirm Booking", bn: "বুকিং নিশ্চিত করুন" },
  cancel: { en: "Cancel Booking", bn: "বুকিং বাতিল করুন" },
  reschedule: { en: "Reschedule", bn: "সময় পরিবর্তন করুন" },
  noBookingsYet: { en: "No bookings yet.", bn: "এখনও কোনো বুকিং নেই।" },
} as const satisfies Record<string, TranslationPair>;
