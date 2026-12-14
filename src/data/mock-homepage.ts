import type { CustomerReview } from "@/types/domain";

export interface BilingualText {
  en: string;
  bn: string;
}

export interface HowItWorksStep {
  number: string;
  stepIndex: 1 | 2 | 3 | 4;
  title: BilingualText;
  description: BilingualText;
}

export interface NearfixBenefitItem {
  id: "discovery" | "booking" | "sylhet" | "clarity" | "updates" | "support";
  title: BilingualText;
  description: BilingualText;
}

export interface WhyChoosePoint {
  title: BilingualText;
  description: BilingualText;
}

export interface FeedbackStandard {
  title: BilingualText;
  description: BilingualText;
}

export interface BilingualFaqItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    number: "01",
    stepIndex: 1,
    title: {
      en: "Choose a service",
      bn: "সার্ভিস বেছে নিন",
    },
    description: {
      en: "Browse electrical, plumbing, AC, cleaning, carpentry, or appliance categories with clear scope notes and sample BDT estimates.",
      bn: "ইলেকট্রিক্যাল, প্লাম্বিং, এসি, ক্লিনিং, কার্পেন্ট্রি বা অ্যাপ্লায়েন্স ক্যাটাগরি দেখে কাজের বিবরণ ও সম্ভাব্য আনুমানিক খরচ জানুন।",
    },
  },
  {
    number: "02",
    stepIndex: 2,
    title: {
      en: "Select a time",
      bn: "সুবিধাজনক সময় নির্বাচন করুন",
    },
    description: {
      en: "Pick your Sylhet neighborhood option and a preferred arrival window that fits your household schedule.",
      bn: "সিলেটের আপনার এলাকা এবং বাসার রুটিন অনুযায়ী সুবিধাজনক সময় বেছে নিন।",
    },
  },
  {
    number: "03",
    stepIndex: 3,
    title: {
      en: "Nearfix assigns a professional",
      bn: "Nearfix একজন টেকনিশিয়ান নির্ধারণ করে",
    },
    description: {
      en: "Our coordination desk reviews the request, assigns a suitable service provider, and keeps you updated ahead of the visit.",
      bn: "আমাদের সমন্বয় টিম আপনার অনুরোধ দেখে উপযুক্ত টেকনিশিয়ান নির্ধারণ করে এবং ভিজিটের আগে আপডেট জানায়।",
    },
  },
  {
    number: "04",
    stepIndex: 4,
    title: {
      en: "Service completed",
      bn: "সার্ভিস সম্পন্ন হয়",
    },
    description: {
      en: "Scope and any required parts are confirmed on site before work starts, followed by tidy wrap-up and a clear booking record.",
      bn: "কাজ শুরুর আগে ঘটনাস্থলেই কাজের পরিধি ও প্রয়োজনে যন্ত্রাংশ নিশ্চিত করা হয় এবং পরিচ্ছন্নভাবে কাজ শেষ করা হয়।",
    },
  },
];

export const NEARFIX_BENEFITS: NearfixBenefitItem[] = [
  {
    id: "booking",
    title: {
      en: "Convenient service booking",
      bn: "সহজ ও সুবিধাজনক বুকিং",
    },
    description: {
      en: "Request a visit step by step—share your issue, preferred arrival window, and Sylhet address clearly in just a few minutes.",
      bn: "ধাপে ধাপে সমস্যা, পছন্দের সময় ও সিলেটের ঠিকানা জানিয়ে কয়েক মিনিটেই সার্ভিস রিকোয়েস্ট করুন।",
    },
  },
  {
    id: "sylhet",
    title: {
      en: "Sylhet-focused service discovery",
      bn: "সিলেট-কেন্দ্রিক সার্ভিস খোঁজা",
    },
    description: {
      en: "Built around Sylhet City neighborhoods, local address conventions, and natural English or Bangla browsing.",
      bn: "সিলেট শহরের এলাকা, স্থানীয় ঠিকানার ধরন এবং বাংলা ও ইংরেজি ভাষার সুবিধার কথা ভেবে তৈরি।",
    },
  },
  {
    id: "clarity",
    title: {
      en: "Clear descriptions & pricing estimates",
      bn: "স্পষ্ট বিবরণ ও আনুমানিক খরচ",
    },
    description: {
      en: "Review what is typically included, what is outside scope, and illustrative BDT (৳) ranges before you decide to book.",
      bn: "বুক করার আগেই কাজে কী অন্তর্ভুক্ত, কী নয় এবং টাকা (৳)-এ আনুমানিক খরচের পরিষ্কার ধারণা নিন।",
    },
  },
  {
    id: "discovery",
    title: {
      en: "Easy booking management",
      bn: "সহজ বুকিং পরিচালনা",
    },
    description: {
      en: "Keep upcoming visits, saved Sylhet addresses, and past household service records organized in one calm customer account.",
      bn: "আসন্ন ভিজিট, সংরক্ষিত ঠিকানা ও পূর্ববর্তী কাজের তালিকা এক অ্যাকাউন্টেই গুছিয়ে রাখুন।",
    },
  },
  {
    id: "updates",
    title: {
      en: "Service progress updates",
      bn: "সার্ভিসের ধারাবাহিক আপডেট",
    },
    description: {
      en: "Follow your request status from submission through technician assignment, arrival, and visit completion.",
      bn: "রিকোয়েস্ট জমা দেওয়া থেকে টেকনিশিয়ান নির্ধারণ, আগমন ও কাজ সম্পন্ন হওয়া পর্যন্ত প্রতিটি ধাপের আপডেট দেখুন।",
    },
  },
  {
    id: "support",
    title: {
      en: "Accessible customer assistance",
      bn: "সহজলভ্য কাস্টমার সহায়তা",
    },
    description: {
      en: "Reach our Sylhet support contact directly whenever you need help adjusting a time slot, clarifying scope, or raising a concern.",
      bn: "সময় পরিবর্তন, কাজের বিবরণ বোঝা বা যেকোনো প্রশ্নে সরাসরি আমাদের সিলেট সাপোর্টে যোগাযোগ করুন।",
    },
  },
];

export const WHY_CHOOSE_BENEFITS: WhyChoosePoint[] = [
  {
    title: {
      en: "Coordinated from request to wrap-up",
      bn: "রিকোয়েস্ট থেকে সম্পন্ন হওয়া পর্যন্ত সমন্বয়",
    },
    description: {
      en: "Nearfix organizes scheduling, assignment, and follow-up in one workflow instead of leaving households to negotiate blindly.",
      bn: "একাধিক জায়গায় যোগাযোগের ঝামেলা ছাড়াই একটি সমন্বিত প্রক্রিয়ায় বুকিং, টেকনিশিয়ান নির্ধারণ ও ফলো-আপ পরিচালনা করা হয়।",
    },
  },
  {
    title: {
      en: "On-site scope review before work starts",
      bn: "কাজ শুরুর আগে ঘটনাস্থলে পরিধি যাচাই",
    },
    description: {
      en: "Illustrative BDT estimates help you plan, and final labor or replacement parts are always reviewed with you on site first.",
      bn: "ওয়েবসাইটে দেওয়া আনুমানিক খরচ পরিকল্পনায় সাহায্য করে, আর চূড়ান্ত কাজ ও যন্ত্রাংশ সবসময় কাজ শুরুর আগে আপনার সাথে নিশ্চিত করা হয়।",
    },
  },
  {
    title: {
      en: "Built for Sylhet City first",
      bn: "প্রথম থেকেই সিলেট শহরের জন্য নির্মিত",
    },
    description: {
      en: "Starting in Sylhet lets us focus on local home styles, seasonal humidity and monsoon maintenance needs, and clear neighborhood coordination.",
      bn: "সিলেট থেকে শুরু করার ফলে এখানকার বাসাবাড়ির ধরন, বর্ষা ও আর্দ্রতা-জনিত রক্ষণাবেক্ষণ এবং স্থানীয় সমন্বয়ে বিশেষ গুরুত্ব দেওয়া সম্ভব হচ্ছে।",
    },
  },
  {
    title: {
      en: "Bilingual interface in English and Bangla",
      bn: "বাংলা ও ইংরেজি—উভয় ভাষায় সহজ ব্যবহার",
    },
    description: {
      en: "Switch effortlessly between English and natural Bangla across services, booking steps, and account records.",
      bn: "সার্ভিস দেখা, বুকিং করা এবং অ্যাকাউন্ট পরিচালনার প্রতিটি ধাপে সহজেই বাংলা বা ইংরেজি ব্যবহার করুন।",
    },
  },
];

/**
 * Reusable review data slot.
 * Intentionally empty prior to real post-launch customer completions
 * so fabricated reviews are never presented as genuine testimonials.
 */
export const VERIFIED_CUSTOMER_REVIEWS: CustomerReview[] = [];

export const CUSTOMER_FEEDBACK_STANDARDS: FeedbackStandard[] = [
  {
    title: {
      en: "Arrival & communication",
      bn: "সময়ানুবর্তিতা ও যোগাযোগ",
    },
    description: {
      en: "Whether timing updates were shared clearly and the visit stayed aligned with the agreed window.",
      bn: "নির্ধারিত সময়ের সাথে সামঞ্জস্য রেখে ভিজিট হয়েছে কি না এবং আগে স্পষ্টভাবে যোগাযোগ করা হয়েছে কি না।",
    },
  },
  {
    title: {
      en: "Workmanship & tidiness",
      bn: "কাজের মান ও পরিচ্ছন্নতা",
    },
    description: {
      en: "How carefully the repair or cleaning was carried out and whether the workspace was left neat afterward.",
      bn: "মেরামত বা ক্লিনিং যত্নসহকারে সম্পন্ন হয়েছে কি না এবং শেষে কাজের জায়গাটি পরিষ্কার রাখা হয়েছে কি না।",
    },
  },
  {
    title: {
      en: "Cost & scope transparency",
      bn: "খরচ ও কাজের স্বচ্ছতা",
    },
    description: {
      en: "Whether the work performed and any approved parts matched what was discussed before starting.",
      bn: "কাজ শুরুর আগে আলোচিত পরিধি ও অনুমোদিত যন্ত্রাংশের সাথে চূড়ান্ত বিলের মিল ছিল কি না।",
    },
  },
];

export const HOMEPAGE_FAQ_ITEMS: BilingualFaqItem[] = [
  {
    id: "sylhet-areas",
    question: {
      en: "Which areas in Sylhet are shown on Nearfix right now?",
      bn: "বর্তমানে Nearfix-এ সিলেটের কোন কোন এলাকা দেখানো হচ্ছে?",
    },
    answer: {
      en: "We list initial sample Sylhet City neighborhoods—including Zindabazar, Ambarkhana, Uposhohor, Subidbazar, Mirabazar, Shibganj, Tilagor, Pathantula, and Akhalia—for selecting your location in the prototype. These are sample neighborhood choices and do not yet confirm live technician coverage in every area.",
      bn: "প্রোটোটাইপে এলাকা বাছাইয়ের জন্য জিন্দাবাজার, আম্বরখানা, উপশহর, সুবিদবাজার, মিরাবাজার, শিবগঞ্জ, টিলাগড়, পাঠানটুলা ও আখালিয়ার মতো সিলেট শহরের প্রাথমিক নমুনা এলাকা যুক্ত করা হয়েছে। এগুলো কেবল নমুনা এলাকা—সব এলাকায় লাইভ টেকনিশিয়ান উপস্থিতি নিশ্চিত করে না।",
    },
  },
  {
    id: "managed-assignment",
    question: {
      en: "How does Nearfix assign a service provider?",
      bn: "Nearfix কীভাবে টেকনিশিয়ান নির্ধারণ করে?",
    },
    answer: {
      en: "Rather than asking homeowners to cold-call listings, Nearfix collects your service category, problem notes, and preferred window, then coordinates assignment through our platform workflow and shares updates.",
      bn: "একের পর এক নম্বর খুঁজে কল করার বদলে Nearfix আপনার সার্ভিস, সমস্যার বিবরণ ও পছন্দের সময় জেনে সমন্বিতভাবে উপযুক্ত টেকনিশিয়ান নির্ধারণ করে এবং আপডেট জানায়।",
    },
  },
  {
    id: "sample-pricing",
    question: {
      en: "Are the BDT (৳) estimates shown on the website final?",
      bn: "ওয়েবসাইটে দেখানো টাকা (৳)-এর আনুমানিক খরচ কি চূড়ান্ত?",
    },
    answer: {
      en: "No. Displayed BDT amounts are illustrative sample labor estimates to help you understand typical ranges. Final scope and any replacement parts are always reviewed on site with you before work starts.",
      bn: "না। ওয়েবসাইটে প্রদর্শিত টাকার অঙ্কগুলো প্রাথমিক ধারণা দেওয়ার জন্য আনুমানিক নমুনা মূল্য। কাজ শুরুর আগে ঘটনাস্থলেই চূড়ান্ত কাজের পরিধি ও প্রয়োজনে যন্ত্রাংশের খরচ আপনার সাথে নিশ্চিত করা হয়।",
    },
  },
  {
    id: "guest-browsing",
    question: {
      en: "Can I browse services without creating an account?",
      bn: "অ্যাকাউন্ট না খুলেই কি সার্ভিসগুলো দেখা যাবে?",
    },
    answer: {
      en: "Yes. Anyone can explore service categories, scope inclusions, preparation notes, and sample estimates freely without signing in.",
      bn: "হ্যাঁ। কোনো অ্যাকাউন্ট ছাড়াই আপনি সব সার্ভিস ক্যাটাগরি, কাজের বিবরণ, প্রস্তুতির নির্দেশনা ও আনুমানিক খরচ দেখতে পারবেন।",
    },
  },
  {
    id: "join-provider",
    question: {
      en: "How can skilled technicians in Sylhet apply to join Nearfix?",
      bn: "সিলেটের দক্ষ টেকনিশিয়ানরা কীভাবে Nearfix-এ যুক্ত হতে পারবেন?",
    },
    answer: {
      en: "Skilled electricians, plumbers, AC technicians, carpenters, appliance mechanics, and cleaners can submit an onboarding application through the Service Provider portal or the Apply as a Provider page.",
      bn: "দক্ষ ইলেকট্রিশিয়ান, প্লাম্বার, এসি টেকনিশিয়ান, কার্পেন্টার, অ্যাপ্লায়েন্স মেরামতকারী ও ক্লিনাররা সার্ভিস প্রোভাইডার পোর্টাল অথবা 'প্রোভাইডার হিসেবে আবেদন করুন' পেজের মাধ্যমে আবেদন করতে পারবেন।",
    },
  },
  {
    id: "support-hours",
    question: {
      en: "How do rescheduling and customer assistance work?",
      bn: "সময় পরিবর্তন বা কাস্টমার সহায়তার ব্যবস্থা কেমন?",
    },
    answer: {
      en: "You can request schedule adjustments or reach our Sylhet coordination desk ahead of a visit. Letting the desk know early helps keep appointments organized for both households and providers.",
      bn: "ভিজিটের আগে আপনি সহজেই সময় পরিবর্তনের অনুরোধ করতে বা আমাদের সিলেট কোঅর্ডিনেশন ডেস্কে যোগাযোগ করতে পারবেন। আগে জানালে বাসা ও টেকনিশিয়ান উভয়ের জন্যই সময়সূচি ঠিক রাখা সহজ হয়।",
    },
  },
];

export const TIME_SLOT_OPTIONS = [
  { value: "morning-8-10", label: "Morning · 8:00 AM – 10:00 AM" },
  { value: "late-morning-10-12", label: "Late Morning · 10:00 AM – 12:00 PM" },
  { value: "afternoon-2-4", label: "Afternoon · 2:00 PM – 4:00 PM" },
  { value: "evening-5-7", label: "Evening · 5:00 PM – 7:00 PM" },
];
