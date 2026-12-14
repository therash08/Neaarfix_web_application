"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  Check,
  Copy,
  EnvelopeSimple,
  MapPin,
  Phone,
  Receipt,
  WarningOctagon,
  Wrench,
} from "@phosphor-icons/react";
import { useLanguage } from "@/components/i18n/language-provider";
import { CustomerSupportIllustration } from "@/components/illustrations/nearfix-illustrations";
import {
  Accordion,
  type AccordionItemData,
  Breadcrumbs,
  Button,
  LinkButton,
  useToast,
} from "@/components/ui";
import {
  getFormattedSupportContactText,
  NEARFIX_SUPPORT_CONTACT,
} from "@/data/support-contact";
import { ContactSupportForm } from "./contact-support-form";

interface SupportTopicItem {
  id: string;
  number: string;
  icon: React.ReactNode;
  titleEn: string;
  titleBn: string;
  summaryEn: string;
  summaryBn: string;
  pointsEn: string[];
  pointsBn: string[];
  primaryLink: { href: string; en: string; bn: string };
  secondaryLink?: { href: string; en: string; bn: string };
}

const SUPPORT_TOPICS: SupportTopicItem[] = [
  {
    id: "booking-assistance",
    number: "01",
    icon: <CalendarCheck size={18} aria-hidden={true} />,
    titleEn: "Booking assistance",
    titleBn: "বুকিং সহায়তা",
    summaryEn:
      "Help choosing the right home service, selecting a Sylhet sample area, adjusting an arrival window, or checking your booking status.",
    summaryBn:
      "সঠিক হোম সার্ভিস বেছে নেওয়া, সিলেটের নমুনা এলাকা নির্বাচন, ভিজিটের সময় পরিবর্তন বা বুকিংয়ের অবস্থা জানতে সহায়তা।",
    pointsEn: [
      "Browse all service categories without signing in, or book step-by-step online.",
      "Sample areas such as Zindabazar, Ambarkhana, Uposhohor, and Subidbazar can be selected while requesting a visit.",
      "Include your booking reference (e.g. NF-SYL-0155) when calling or emailing about an existing request.",
    ],
    pointsBn: [
      "লগইন ছাড়াই সকল সার্ভিস দেখুন অথবা ধাপে ধাপে অনলাইনে বুকিং অনুরোধ তৈরি করুন।",
      "জিন্দাবাজার, আম্বরখানা, উপশহর, সুবিদবাজারসহ সিলেটের নমুনা এলাকা নির্বাচন করা যায়।",
      "চলমান বুকিং নিয়ে যোগাযোগের সময় আপনার বুকিং রেফারেন্স নম্বর (যেমন: NF-SYL-0155) উল্লেখ করুন।",
    ],
    primaryLink: {
      href: "/book",
      en: "Start a booking",
      bn: "বুকিং শুরু করুন",
    },
    secondaryLink: {
      href: "/customer/tracking",
      en: "Track booking progress",
      bn: "বুকিং ট্র্যাক করুন",
    },
  },
  {
    id: "payment-assistance",
    number: "02",
    icon: <Receipt size={18} aria-hidden={true} />,
    titleEn: "Payment-related assistance",
    titleBn: "পেমেন্ট ও মূল্য সংক্রান্ত সহায়তা",
    summaryEn:
      "Clear explanation of how starter BDT estimates, inspection visits, replacement parts, and post-service payments work on Nearfix.",
    summaryBn:
      "টাকায় (৳) প্রদর্শিত আনুমানিক মূল্য, পরিদর্শন ফি, যন্ত্রাংশের খরচ এবং কাজ শেষে পেমেন্ট পদ্ধতি সম্পর্কে পরিষ্কার ধারণা।",
    pointsEn: [
      "Online BDT prices are transparent demonstration estimates—never hidden charges or crossed-out fake discounts.",
      "The ৳300 inspection fee is never charged twice when already included in an approved repair or servicing charge.",
      "Replacement parts and additional work require your explicit approval before work begins.",
    ],
    pointsBn: [
      "ওয়েবসাইটে দেখানো টাকায় (৳) মূল্যগুলো স্বচ্ছ প্রাথমিক ধারণা—কোনো গোপন চার্জ বা ভুয়া ডিসকাউন্ট নেই।",
      "৳৩০০ পরিদর্শন ফি অনুমোদিত মেরামত বা সার্ভিসিং চার্জের অন্তর্ভুক্ত থাকলে কখনোই দুবার নেওয়া হয় না।",
      "যেকোনো অতিরিক্ত কাজ বা যন্ত্রাংশের খরচ কাজ শুরুর আগে আপনার স্পষ্ট সম্মতি সাপেক্ষে নির্ধারিত হয়।",
    ],
    primaryLink: {
      href: "/services",
      en: "Review service estimates",
      bn: "সার্ভিস ও আনুমানিক মূল্য দেখুন",
    },
    secondaryLink: {
      href: "/customer/payments",
      en: "Customer payment history",
      bn: "পেমেন্ট ইতিহাস দেখুন",
    },
  },
  {
    id: "service-complaints",
    number: "03",
    icon: <WarningOctagon size={18} aria-hidden={true} />,
    titleEn: "Service complaints & follow-up",
    titleBn: "সার্ভিস অভিযোগ ও ফলো-আপ",
    summaryEn:
      "If a repair feels incomplete, an estimate changed unexpectedly, or a visit did not meet expectations, raise a follow-up right away.",
    summaryBn:
      "কাজ অসম্পূর্ণ মনে হলে, অপ্রত্যাশিত খরচ নিয়ে প্রশ্ন থাকলে বা ভিজিট নিয়ে কোনো অভিযোগ থাকলে সরাসরি জানান।",
    pointsEn: [
      "Log a linked issue inside your Customer Support portal with your booking reference and details.",
      "Or contact Rasidul Hoque Chowdhury directly by phone or email with your Sylhet neighborhood and service date.",
      "Share photos or notes of the issue when emailing so review stays fast and clear.",
    ],
    pointsBn: [
      "কাস্টমার সাপোর্ট পোর্টালে আপনার বুকিং রেফারেন্স যুক্ত করে অভিযোগ বা ফলো-আপ নথিভুক্ত করুন।",
      "অথবা সরাসরি ফোন বা ইমেইলে রশিদুল হক চৌধুরীর সাথে সিলেটের এলাকা ও তারিখ উল্লেখ করে যোগাযোগ করুন।",
      "ইমেইল করার সময় সমস্যার বিবরণ বা ছবি যুক্ত করলে দ্রুত পর্যালোচনা করা সহজ হয়।",
    ],
    primaryLink: {
      href: "/customer/support",
      en: "Open customer support portal",
      bn: "কাস্টমার সাপোর্ট পোর্টাল",
    },
    secondaryLink: {
      href: "#support-contact-form",
      en: "Draft a complaint message",
      bn: "অভিযোগ বার্তা লিখুন",
    },
  },
  {
    id: "provider-assistance",
    number: "04",
    icon: <Wrench size={18} aria-hidden={true} />,
    titleEn: "Provider assistance",
    titleBn: "প্রোভাইডার ও টেকনিশিয়ান সহায়তা",
    summaryEn:
      "Support for Sylhet electricians, plumbers, AC technicians, cleaners, painters, and carpenters applying to join or coordinating jobs.",
    summaryBn:
      "সিলেটের ইলেকট্রিশিয়ান, প্লাম্বার, এসি টেকনিশিয়ান, ক্লিনার, পেইন্টার ও কার্পেন্টারদের আবেদন ও কাজের সমন্বয়ের সহায়তা।",
    pointsEn: [
      "Submit your trade profile, experience, and preferred Sylhet working areas via the Provider Application page.",
      "Check verification document status, schedule preferences, and job workflow inside the Provider Portal.",
      "Call or email the Sylhet contact desk directly if you need help updating your registered phone number.",
    ],
    pointsBn: [
      "প্রোভাইডার আবেদন পেজ থেকে আপনার কাজের ধরন, অভিজ্ঞতা ও সিলেটের পছন্দের এলাকা জমা দিন।",
      "প্রোভাইডার পোর্টাল থেকে ভেরিফিকেশন ডকুমেন্ট, সময়সূচি ও কাজের ধাপ পরিচালনা করুন।",
      "নিবন্ধিত মোবাইল নম্বর পরিবর্তন বা আবেদনের সহায়তার জন্য সরাসরি ফোন বা ইমেইলে যোগাযোগ করুন।",
    ],
    primaryLink: {
      href: "/technician/apply",
      en: "Apply as a provider",
      bn: "প্রোভাইডার হিসেবে আবেদন",
    },
    secondaryLink: {
      href: "/login/provider",
      en: "Provider portal login",
      bn: "প্রোভাইডার পোর্টাল লগইন",
    },
  },
];

const SUPPORT_FAQS: Array<{
  id: string;
  questionEn: string;
  questionBn: string;
  answerEn: string;
  answerBn: string;
}> = [
  {
    id: "how-to-contact",
    questionEn: "How do I reach Nearfix support in Sylhet?",
    questionBn: "সিলেটে Nearfix সাপোর্টে কীভাবে যোগাযোগ করব?",
    answerEn: `You can reach ${NEARFIX_SUPPORT_CONTACT.contactPerson} directly by calling ${NEARFIX_SUPPORT_CONTACT.phone} or emailing ${NEARFIX_SUPPORT_CONTACT.email}. Mention your Sylhet neighborhood and booking reference if you already have one.`,
    answerBn: `আপনি সরাসরি ${NEARFIX_SUPPORT_CONTACT.contactPersonBn}-এর সাথে ${NEARFIX_SUPPORT_CONTACT.phone} নম্বরে কল করে অথবা ${NEARFIX_SUPPORT_CONTACT.email} ঠিকানায় ইমেইল করে যোগাযোগ করতে পারেন। বুকিং রেফারেন্স থাকলে তা উল্লেখ করুন।`,
  },
  {
    id: "inspection-pricing",
    questionEn: "Will I be charged the ৳300 inspection fee on top of a repair?",
    questionBn: "মেরামত করালে কি ৳৩০০ পরিদর্শন ফি আলাদাভাবে দিতে হবে?",
    answerEn:
      "No. The demonstration pricing policy is designed so the ৳300 technician inspection fee is not charged twice when it is already included in another approved service charge. Replacement parts or extra scope always require your confirmation first.",
    answerBn:
      "না। অনুমোদিত মেরামত বা সার্ভিসিং চার্জের মধ্যে পরিদর্শন ফি অন্তর্ভুক্ত থাকলে ৳৩০০ ফি দুবার নেওয়া হয় না। অতিরিক্ত কাজ বা যন্ত্রাংশের খরচ সবসময় আপনার পূর্বসম্মতি সাপেক্ষে নির্ধারিত হয়।",
  },
  {
    id: "reschedule-cancel",
    questionEn: "Can I adjust or cancel a booking request?",
    questionBn: "আমি কি বুকিংয়ের সময় পরিবর্তন বা বাতিল করতে পারি?",
    answerEn:
      "Yes. In the Customer Dashboard under My Bookings, you can preview rescheduling or cancellation flows, or reach out directly by phone or email with your booking reference to request a change.",
    answerBn:
      "হ্যাঁ। কাস্টমার ড্যাশবোর্ডের আমার বুকিং অংশ থেকে সময় পরিবর্তন বা বাতিলের প্রিভিউ দেখতে পারেন, অথবা বুকিং রেফারেন্সসহ সরাসরি ফোন বা ইমেইলে জানাতে পারেন।",
  },
  {
    id: "complaint-process",
    questionEn: "What should I do if I have a complaint about a service visit?",
    questionBn: "কোনো সার্ভিস ভিজিট নিয়ে অভিযোগ থাকলে কী করব?",
    answerEn:
      "Share your booking reference, service date, and a short summary of the issue through the Customer Support page or by emailing therash792@gmail.com. Clear details help review scope, workmanship, or billing questions promptly.",
    answerBn:
      "কাস্টমার সাপোর্ট পেজ থেকে অথবা therash792@gmail.com ঠিকানায় বুকিং রেফারেন্স, তারিখ ও সমস্যার বিবরণ পাঠান। পরিষ্কার তথ্য থাকলে কাজের মান বা বিল সংক্রান্ত প্রশ্ন দ্রুত পর্যালোচনা করা যায়।",
  },
  {
    id: "provider-join",
    questionEn: "I am a technician in Sylhet. How can I join Nearfix?",
    questionBn: "আমি সিলেটের একজন টেকনিশিয়ান। Nearfix-এ কীভাবে যুক্ত হব?",
    answerEn:
      "Visit the Apply as a Provider page to submit your trade specialty, experience, and preferred Sylhet neighborhoods, or call 01610624584 if you have questions about onboarding.",
    answerBn:
      "প্রোভাইডার আবেদন পেজে আপনার কাজের দক্ষতা, অভিজ্ঞতা ও সিলেটের পছন্দের এলাকা জমা দিন, অথবা আবেদন সংক্রান্ত প্রশ্নের জন্য 01610624584 নম্বরে কল করুন।",
  },
];

export function SupportPageClient() {
  const { locale, pick } = useLanguage();
  const { toast } = useToast();
  const [copiedContact, setCopiedContact] = React.useState(false);

  const faqItems = React.useMemo<AccordionItemData[]>(
    () =>
      SUPPORT_FAQS.map((item) => ({
        id: item.id,
        question: locale === "bn" ? item.questionBn : item.questionEn,
        answer: locale === "bn" ? item.answerBn : item.answerEn,
      })),
    [locale],
  );

  const handleCopyAllContact = async () => {
    try {
      await navigator.clipboard.writeText(
        getFormattedSupportContactText(locale),
      );
      setCopiedContact(true);
      toast({
        title: pick("Contact details copied", "যোগাযোগের তথ্য কপি হয়েছে"),
        description: pick(
          `${NEARFIX_SUPPORT_CONTACT.contactPerson} · ${NEARFIX_SUPPORT_CONTACT.phone}`,
          `${NEARFIX_SUPPORT_CONTACT.contactPersonBn} · ${NEARFIX_SUPPORT_CONTACT.phone}`,
        ),
        variant: "success",
      });
      window.setTimeout(() => setCopiedContact(false), 2500);
    } catch {
      toast({
        title: pick("Clipboard unavailable", "ক্লিপবোর্ড ব্যবহার করা যায়নি"),
        description: pick(
          "Please use the Call or Email links directly.",
          "অনুগ্রহ করে সরাসরি কল বা ইমেইল লিংক ব্যবহার করুন।",
        ),
        variant: "warning",
      });
    }
  };

  return (
    <div className="bg-canvas text-fg-primary">
      {/* Editorial Hero Section */}
      <section
        aria-labelledby="support-hero-heading"
        className="border-b border-border-subtle bg-canvas"
      >
        <div className="mx-auto max-w-[1280px] px-4 pt-8 pb-14 sm:px-6 lg:px-8 lg:pt-10 lg:pb-20">
          <Breadcrumbs
            items={[
              { label: pick("Home", "হোম"), href: "/" },
              { label: pick("Help & Support", "সহায়তা ও সাপোর্ট") },
            ]}
          />

          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Friendly Support Headline & Direct Actions */}
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-brand-ink">
                {pick(
                  "Nearfix Help Center · Sylhet, Bangladesh",
                  "Nearfix হেল্প সেন্টার · সিলেট, বাংলাদেশ",
                )}
              </p>

              <h1
                id="support-hero-heading"
                className="mt-3 max-w-[18ch] font-display text-4xl font-medium leading-[1.12] tracking-tight text-fg-primary sm:text-5xl"
              >
                {pick(
                  "Friendly help whenever you need a hand.",
                  "যেকোনো প্রয়োজনে সহজ ও আন্তরিক সহায়তা।",
                )}
              </h1>

              <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-fg-secondary sm:text-lg">
                {pick(
                  "Whether you are booking a home service in Sylhet, reviewing an estimate, following up on a completed visit, or applying as a technician, reach our direct support contact without getting lost in automated menus.",
                  "সিলেটে হোম সার্ভিস বুকিং, আনুমানিক মূল্য জানা, সার্ভিস ফলো-আপ কিংবা প্রোভাইডার হিসেবে আবেদনের জন্য কোনো জটিলতা ছাড়াই সরাসরি সহায়তা নিন।",
                )}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={NEARFIX_SUPPORT_CONTACT.phoneHref}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-[var(--radius-md)] bg-brand px-5 text-sm font-medium text-on-brand transition-colors duration-150 hover:bg-brand-hover"
                >
                  <Phone size={16} weight="bold" aria-hidden={true} />
                  <span>
                    {pick("Call", "কল করুন")} {NEARFIX_SUPPORT_CONTACT.phone}
                  </span>
                </a>

                <a
                  href={NEARFIX_SUPPORT_CONTACT.emailHref}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-[var(--radius-md)] border border-border-default bg-surface px-5 text-sm font-medium text-fg-primary transition-colors duration-150 hover:border-border-strong hover:bg-subtle"
                >
                  <EnvelopeSimple size={16} aria-hidden={true} />
                  <span>{NEARFIX_SUPPORT_CONTACT.email}</span>
                </a>

                <LinkButton
                  href="/contact"
                  variant="ghost"
                  size="lg"
                  rightIcon={<ArrowRight size={15} aria-hidden={true} />}
                >
                  {pick("Full contact page", "যোগাযোগ পেজ")}
                </LinkButton>
              </div>
            </div>

            {/* Right: Custom Customer-Support Editorial Illustration */}
            <div className="lg:col-span-5">
              <div className="mx-auto max-w-md lg:max-w-none">
                <CustomerSupportIllustration />
                <p className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-fg-muted">
                  <span>
                    {pick("Direct contact:", "সরাসরি যোগাযোগ:")}{" "}
                    <strong className="font-medium text-fg-primary">
                      {locale === "bn"
                        ? NEARFIX_SUPPORT_CONTACT.contactPersonBn
                        : NEARFIX_SUPPORT_CONTACT.contactPerson}
                    </strong>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin size={13} className="text-brand-ink" aria-hidden={true} />
                    {locale === "bn"
                      ? NEARFIX_SUPPORT_CONTACT.locationBn
                      : NEARFIX_SUPPORT_CONTACT.location}
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Open Hairline-Divided Direct Channels Strip (No Repetitive Cards) */}
          <div className="mt-12 grid grid-cols-1 gap-6 border-t border-border-subtle pt-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-border-subtle">
            <div className="md:pr-8">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-brand-ink">
                <Phone size={14} aria-hidden={true} />
                {pick("Phone Support", "ফোন সাপোর্ট")}
              </p>
              <a
                href={NEARFIX_SUPPORT_CONTACT.phoneHref}
                className="mt-2 block font-mono text-xl font-semibold text-fg-primary transition-colors hover:text-brand-ink hover:underline"
              >
                {NEARFIX_SUPPORT_CONTACT.phone}
              </a>
              <p className="mt-1 text-xs leading-relaxed text-fg-secondary">
                {pick(
                  `Direct line to ${NEARFIX_SUPPORT_CONTACT.contactPerson} for Sylhet booking and service questions.`,
                  `সিলেটের বুকিং ও সার্ভিস সংক্রান্ত প্রশ্নের জন্য ${NEARFIX_SUPPORT_CONTACT.contactPersonBn}-এর সরাসরি নম্বর।`,
                )}
              </p>
            </div>

            <div className="md:px-8">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-brand-ink">
                <EnvelopeSimple size={14} aria-hidden={true} />
                {pick("Email Support", "ইমেইল সাপোর্ট")}
              </p>
              <a
                href={NEARFIX_SUPPORT_CONTACT.emailHref}
                className="mt-2 block break-all text-lg font-semibold text-fg-primary transition-colors hover:text-brand-ink hover:underline"
              >
                {NEARFIX_SUPPORT_CONTACT.email}
              </a>
              <p className="mt-1 text-xs leading-relaxed text-fg-secondary">
                {pick(
                  "Best for detailed questions, booking references, complaints, or provider onboarding inquiries.",
                  "বিস্তারিত প্রশ্ন, বুকিং রেফারেন্স, অভিযোগ বা প্রোভাইডার আবেদনের জন্য ইমেইল করুন।",
                )}
              </p>
            </div>

            <div className="md:pl-8">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-brand-ink">
                <MapPin size={14} aria-hidden={true} />
                {pick("Service Region", "সেবা অঞ্চল")}
              </p>
              <p className="mt-2 text-lg font-semibold text-fg-primary">
                {locale === "bn"
                  ? NEARFIX_SUPPORT_CONTACT.locationBn
                  : NEARFIX_SUPPORT_CONTACT.location}
              </p>
              <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs">
                <button
                  type="button"
                  onClick={handleCopyAllContact}
                  className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-brand-ink underline-offset-2 hover:underline"
                >
                  {copiedContact ? (
                    <Check size={13} aria-hidden={true} />
                  ) : (
                    <Copy size={13} aria-hidden={true} />
                  )}
                  <span>
                    {copiedContact
                      ? pick("Contact details copied", "তথ্য কপি হয়েছে")
                      : pick("Copy contact details", "যোগাযোগের তথ্য কপি করুন")}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Open Editorial Assistance Ledger (Booking, Payments, Complaints, Providers) */}
      <section
        aria-labelledby="support-topics-heading"
        className="border-b border-border-subtle bg-subtle/45"
      >
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-22">
          <div className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-brand-ink">
                {pick("Guided Assistance", "বিষয়ভিত্তিক সহায়তা")}
              </p>
              <h2
                id="support-topics-heading"
                className="mt-2 font-display text-3xl font-medium leading-tight text-fg-primary sm:text-4xl"
              >
                {pick(
                  "Choose what you need help with",
                  "যে বিষয়ে সহায়তা প্রয়োজন তা বেছে নিন",
                )}
              </h2>
            </div>

            <nav
              aria-label={pick("Jump to support topic", "সহায়তার বিষয়ে যান")}
              className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-fg-secondary"
            >
              {SUPPORT_TOPICS.map((topic) => (
                <a
                  key={topic.id}
                  href={`#${topic.id}`}
                  className="transition-colors hover:text-brand-ink hover:underline underline-offset-4"
                >
                  {pick(topic.titleEn, topic.titleBn)}
                </a>
              ))}
            </nav>
          </div>

          <div className="divide-y divide-border-subtle">
            {SUPPORT_TOPICS.map((topic) => (
              <article
                key={topic.id}
                id={topic.id}
                className="scroll-mt-24 grid grid-cols-1 gap-6 py-9 lg:grid-cols-12 lg:gap-10"
              >
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-2.5 text-brand-ink">
                    <span className="font-mono text-xs font-semibold">
                      {topic.number}
                    </span>
                    <span className="h-px w-5 bg-border-strong" aria-hidden={true} />
                    {topic.icon}
                  </div>
                  <h3 className="mt-2.5 font-display text-2xl font-medium text-fg-primary">
                    {pick(topic.titleEn, topic.titleBn)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
                    {pick(topic.summaryEn, topic.summaryBn)}
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <ul className="space-y-2.5 text-sm leading-relaxed text-fg-secondary">
                    {(locale === "bn" ? topic.pointsBn : topic.pointsEn).map(
                      (point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                            aria-hidden={true}
                          />
                          <span>{point}</span>
                        </li>
                      ),
                    )}
                  </ul>
                </div>

                <div className="flex flex-col items-start justify-center gap-2.5 lg:col-span-3 lg:items-end">
                  <LinkButton
                    href={topic.primaryLink.href}
                    variant="outline"
                    size="md"
                    rightIcon={<ArrowRight size={14} aria-hidden={true} />}
                  >
                    {pick(topic.primaryLink.en, topic.primaryLink.bn)}
                  </LinkButton>
                  {topic.secondaryLink ? (
                    <Link
                      href={topic.secondaryLink.href}
                      className="text-xs font-medium text-brand-ink underline-offset-4 hover:underline"
                    >
                      {pick(topic.secondaryLink.en, topic.secondaryLink.bn)}
                    </Link>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section
        id="support-faq"
        aria-labelledby="support-faq-heading"
        className="scroll-mt-20 border-b border-border-subtle bg-canvas"
      >
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-22">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-brand-ink">
                {pick("Frequently Asked Questions", "সাধারণ প্রশ্নোত্তর")}
              </p>
              <h2
                id="support-faq-heading"
                className="mt-2 font-display text-3xl font-medium leading-tight text-fg-primary sm:text-4xl"
              >
                {pick("Quick answers", "সহজ ও স্পষ্ট উত্তর")}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-fg-secondary">
                {pick(
                  "Practical answers about contacting Nearfix in Sylhet, BDT starter estimates, complaints, and technician onboarding.",
                  "সিলেটে যোগাযোগ, টাকায় আনুমানিক খরচ, অভিযোগ ও টেকনিশিয়ান আবেদন নিয়ে প্রয়োজনীয় উত্তর।",
                )}
              </p>
            </div>

            <div className="lg:col-span-8">
              <Accordion items={faqItems} defaultOpenId="how-to-contact" />
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Contact Form Section */}
      <section
        id="support-contact-form"
        aria-labelledby="support-form-heading"
        className="scroll-mt-20 bg-subtle/40"
      >
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-22">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-brand-ink">
                {pick("Write to Nearfix", "সরাসরি বার্তা")}
              </p>
              <h2
                id="support-form-heading"
                className="mt-2 font-display text-3xl font-medium leading-tight text-fg-primary sm:text-4xl"
              >
                {pick(
                  "Still have a question?",
                  "আরও কোনো প্রশ্ন আছে কি?",
                )}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-fg-secondary sm:text-base">
                {pick(
                  "Use this form to organize your booking question, payment query, service complaint, or provider request into a clean message draft.",
                  "বুকিং, পেমেন্ট, সার্ভিস অভিযোগ বা প্রোভাইডার সংক্রান্ত প্রশ্ন গুছিয়ে পাঠাতে নিচের ফর্মটি ব্যবহার করুন।",
                )}
              </p>

              <dl className="mt-7 space-y-4 border-t border-border-subtle pt-6 text-sm">
                <div>
                  <dt className="text-xs font-medium text-fg-muted">
                    {pick("Contact person", "যোগাযোগের ব্যক্তি")}
                  </dt>
                  <dd className="mt-0.5 font-medium text-fg-primary">
                    {locale === "bn"
                      ? NEARFIX_SUPPORT_CONTACT.contactPersonBn
                      : NEARFIX_SUPPORT_CONTACT.contactPerson}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-fg-muted">
                    {pick("Phone", "ফোন নম্বর")}
                  </dt>
                  <dd className="mt-0.5">
                    <a
                      href={NEARFIX_SUPPORT_CONTACT.phoneHref}
                      className="font-mono font-medium text-fg-primary hover:text-brand-ink hover:underline"
                    >
                      {NEARFIX_SUPPORT_CONTACT.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-fg-muted">
                    {pick("Email", "ইমেইল")}
                  </dt>
                  <dd className="mt-0.5">
                    <a
                      href={NEARFIX_SUPPORT_CONTACT.emailHref}
                      className="break-all font-medium text-fg-primary hover:text-brand-ink hover:underline"
                    >
                      {NEARFIX_SUPPORT_CONTACT.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-fg-muted">
                    {pick("Location", "অবস্থান")}
                  </dt>
                  <dd className="mt-0.5 text-fg-primary">
                    {locale === "bn"
                      ? NEARFIX_SUPPORT_CONTACT.locationBn
                      : NEARFIX_SUPPORT_CONTACT.location}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  leftIcon={
                    copiedContact ? (
                      <Check size={14} aria-hidden={true} />
                    ) : (
                      <Copy size={14} aria-hidden={true} />
                    )
                  }
                  onClick={handleCopyAllContact}
                >
                  {copiedContact
                    ? pick("Copied details", "কপি হয়েছে")
                    : pick("Copy contact details", "তথ্য কপি করুন")}
                </Button>
                <LinkButton href="/contact" variant="ghost" size="sm">
                  {pick("Go to Contact page", "যোগাযোগ পেজে যান")}
                </LinkButton>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactSupportForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
