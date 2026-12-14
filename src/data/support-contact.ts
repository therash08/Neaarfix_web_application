/**
 * Centralized Nearfix Sylhet Support & Contact Configuration.
 * Single source of truth used across footer, contact page, help center,
 * customer support, provider support, booking assistance, and auth assistance.
 */

export const NEARFIX_SUPPORT_CONTACT = {
  contactPerson: "Rasidul Hoque Chowdhury",
  contactPersonBn: "রশিদুল হক চৌধুরী",
  phone: "01610624584",
  phoneDisplay: "01610-624584",
  phoneIntl: "+880 1610-624584",
  phoneHref: "tel:+8801610624584",
  email: "therash792@gmail.com",
  emailHref: "mailto:therash792@gmail.com",
  location: "Sylhet, Bangladesh",
  locationBn: "সিলেট, বাংলাদেশ",
} as const;

export function getFormattedSupportContactText(locale: "en" | "bn" = "en"): string {
  if (locale === "bn") {
    return [
      "Nearfix সাপোর্ট ও যোগাযোগ",
      `যোগাযোগের ব্যক্তি: ${NEARFIX_SUPPORT_CONTACT.contactPersonBn} (${NEARFIX_SUPPORT_CONTACT.contactPerson})`,
      `ফোন: ${NEARFIX_SUPPORT_CONTACT.phone} (${NEARFIX_SUPPORT_CONTACT.phoneIntl})`,
      `ইমেইল: ${NEARFIX_SUPPORT_CONTACT.email}`,
      `অবস্থান: ${NEARFIX_SUPPORT_CONTACT.locationBn}`,
    ].join("\n");
  }

  return [
    "Nearfix Support & Contact",
    `Contact Person: ${NEARFIX_SUPPORT_CONTACT.contactPerson}`,
    `Phone: ${NEARFIX_SUPPORT_CONTACT.phone} (${NEARFIX_SUPPORT_CONTACT.phoneIntl})`,
    `Email: ${NEARFIX_SUPPORT_CONTACT.email}`,
    `Location: ${NEARFIX_SUPPORT_CONTACT.location}`,
  ].join("\n");
}

export interface SupportDraftPayload {
  fullName: string;
  email: string;
  mobile: string;
  subject: string;
  bookingRef?: string;
  message: string;
}

export function buildSupportMailtoHref(draft: SupportDraftPayload): string {
  const subjectPrefix = draft.bookingRef?.trim()
    ? `[Nearfix · ${draft.bookingRef.trim()}] `
    : "[Nearfix Support] ";
  const fullSubject = `${subjectPrefix}${draft.subject.trim()}`;
  const bodyLines = [
    `Name: ${draft.fullName.trim()}`,
    `Mobile: ${draft.mobile.trim()}`,
    `Email: ${draft.email.trim()}`,
    ...(draft.bookingRef?.trim()
      ? [`Booking Reference: ${draft.bookingRef.trim()}`]
      : []),
    "",
    draft.message.trim(),
  ];

  const params = new URLSearchParams({
    subject: fullSubject,
    body: bodyLines.join("\n"),
  });

  return `${NEARFIX_SUPPORT_CONTACT.emailHref}?${params.toString().replace(/\+/g, "%20")}`;
}

/**
 * Designated local demonstration customer profile (strictly scoped to local demo state).
 * Never overwrites real customer accounts or applies globally to registered users.
 */
export const DESIGNATED_DEMO_CUSTOMER = {
  fullName: "Rasidul Hoque Chowdhury",
  firstName: "Rasidul",
  mobile: "01610624584",
  mobileInputDigits: "1610624584",
  email: "therash792@gmail.com",
  city: "Sylhet, Bangladesh",
} as const;
