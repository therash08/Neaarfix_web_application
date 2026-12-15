import type { TranslationPair } from "../types";

export const DASHBOARD_TRANSLATIONS = {
  // Customer Dashboard
  overview: { en: "Overview", bn: "সংক্ষিপ্ত বিবরণ" },
  myBookings: { en: "My Bookings", bn: "আমার বুকিং" },
  upcomingServices: { en: "Upcoming Services", bn: "আসন্ন সেবাসমূহ" },
  bookingHistory: { en: "Booking History", bn: "বুকিং ইতিহাস" },
  savedAddresses: { en: "Saved Addresses", bn: "সংরক্ষিত ঠিকানা" },
  myProfile: { en: "My Profile", bn: "আমার প্রোফাইল" },
  reviews: { en: "Reviews", bn: "রিভিউ" },
  notifications: { en: "Notifications", bn: "বিজ্ঞপ্তি" },
  settings: { en: "Settings", bn: "সেটিংস" },

  // Provider Dashboard
  availableJobs: { en: "Available Jobs", bn: "উপলব্ধ কাজ" },
  assignedJobs: { en: "Assigned Jobs", bn: "নির্ধারিত কাজ" },
  completedJobs: { en: "Completed Jobs", bn: "সম্পন্ন কাজ" },
  earnings: { en: "Earnings", bn: "আয়" },
  serviceAreas: { en: "Service Areas", bn: "সেবার এলাকা" },
  availability: { en: "Availability", bn: "উপলব্ধতা" },
  customerReviews: { en: "Customer Reviews", bn: "গ্রাহকের মতামত" },
  profileSettings: { en: "Profile Settings", bn: "প্রোফাইল সেটিংস" },

  // Admin Dashboard
  manageCustomers: { en: "Manage Customers", bn: "গ্রাহক পরিচালনা" },
  manageProviders: { en: "Manage Providers", bn: "সেবাদাতা পরিচালনা" },
  manageServices: { en: "Manage Services", bn: "সেবা পরিচালনা" },
  manageCategories: { en: "Manage Categories", bn: "বিভাগ পরিচালনা" },
  manageBookings: { en: "Manage Bookings", bn: "বুকিং পরিচালনা" },
  payments: { en: "Payments", bn: "পেমেন্ট" },
  reports: { en: "Reports", bn: "রিপোর্ট" },
  analytics: { en: "Analytics", bn: "বিশ্লেষণ" },
  verification: { en: "Provider Verification", bn: "সেবাদাতা যাচাইকরণ" },
  complaints: { en: "Complaints", bn: "অভিযোগ" },
  supportTickets: { en: "Support Tickets", bn: "সাপোর্ট টিকেট" },
  auditLogs: { en: "Audit Logs", bn: "অডিট লগ" },
} as const satisfies Record<string, TranslationPair>;
