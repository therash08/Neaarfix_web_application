/**
 * Centralized Nearfix Sylhet Support & Contact Configuration.
 * Single source of truth used across navigation, footer, support, and contact sections.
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
  hoursEn: "Sat – Thu, 8:00 AM – 9:00 PM",
  hoursBn: "শনি – বৃহঃ, সকাল ৮:০০ – রাত ৯:০০",
} as const;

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
