"use client";

import * as React from "react";
import {
  Check,
  CheckCircle,
  Copy,
  EnvelopeSimple,
  Info,
  PaperPlaneTilt,
  Phone,
  WarningCircle,
} from "@phosphor-icons/react";
import { BDPhoneInput } from "@/components/auth/bd-phone-input";
import { useLanguage } from "@/components/i18n/language-provider";
import { Button, Input, Textarea, useToast } from "@/components/ui";
import {
  buildSupportMailtoHref,
  NEARFIX_SUPPORT_CONTACT,
  type SupportDraftPayload,
} from "@/data/support-contact";
import { cn } from "@/lib/cn";
import { formatBDPhoneDisplay, isValidBDPhone } from "@/lib/phone";

export interface ContactSupportFormProps {
  /** Optional default topic/subject to prefill (e.g. from query string or section link). */
  initialSubject?: string;
  /** Optional heading override for embedding on /support vs /contact. */
  heading?: string;
  headingBn?: string;
  description?: string;
  descriptionBn?: string;
  className?: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  mobile?: string;
  subject?: string;
  message?: string;
}

const QUICK_TOPICS = [
  {
    id: "booking",
    en: "Booking assistance",
    bn: "বুকিং সহায়তা",
    subjectEn: "Booking assistance in Sylhet",
    subjectBn: "সিলেটে বুকিং সহায়তা",
  },
  {
    id: "payment",
    en: "Payment & estimate",
    bn: "পেমেন্ট ও আনুমানিক মূল্য",
    subjectEn: "Question about service estimate or payment",
    subjectBn: "সার্ভিসের আনুমানিক মূল্য বা পেমেন্ট সংক্রান্ত প্রশ্ন",
  },
  {
    id: "complaint",
    en: "Service complaint",
    bn: "সার্ভিস অভিযোগ",
    subjectEn: "Service complaint or workmanship follow-up",
    subjectBn: "সার্ভিস অভিযোগ বা কাজের মান সংক্রান্ত সহায়তা",
  },
  {
    id: "provider",
    en: "Provider assistance",
    bn: "প্রোভাইডার সহায়তা",
    subjectEn: "Service provider onboarding or schedule support",
    subjectBn: "প্রোভাইডার আবেদন বা কাজের সময়সূচি সহায়তা",
  },
] as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactSupportForm({
  initialSubject = "",
  heading = "Send a message",
  headingBn = "একটি বার্তা লিখুন",
  description = "Fill in your details below to prepare a support inquiry for Nearfix Sylhet.",
  descriptionBn = "Nearfix সিলেট সাপোর্টের জন্য নিচের তথ্যগুলো পূরণ করে আপনার বার্তা প্রস্তুত করুন।",
  className,
}: ContactSupportFormProps) {
  const { locale, pick } = useLanguage();
  const { toast } = useToast();

  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [mobileDigits, setMobileDigits] = React.useState("");
  const [subject, setSubject] = React.useState(initialSubject);
  const [bookingRef, setBookingRef] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [preparedDraft, setPreparedDraft] =
    React.useState<SupportDraftPayload | null>(null);
  const [copiedDraft, setCopiedDraft] = React.useState(false);

  const errorCount = Object.values(errors).filter(Boolean).length;

  const clearFieldError = (field: keyof FormErrors) => {
    setErrors((prev) =>
      prev[field] ? { ...prev, [field]: undefined } : prev,
    );
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (fullName.trim().length < 2) {
      nextErrors.fullName = pick(
        "Please enter your full name (at least 2 characters).",
        "অনুগ্রহ করে আপনার পূর্ণ নাম লিখুন (কমপক্ষে ২ অক্ষর)।",
      );
    }

    if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = pick(
        "Enter a valid email address so we know where to reply.",
        "উত্তর পাঠানোর জন্য একটি সঠিক ইমেইল ঠিকানা লিখুন।",
      );
    }

    if (!isValidBDPhone(mobileDigits)) {
      nextErrors.mobile = pick(
        "Enter a valid Bangladesh mobile number (10 digits starting with 1, e.g. 1610624584).",
        "একটি সঠিক বাংলাদেশি মোবাইল নম্বর দিন (১ দিয়ে শুরু ১০টি অঙ্ক, যেমন: 1610624584)।",
      );
    }

    if (subject.trim().length < 4) {
      nextErrors.subject = pick(
        "Please add a brief subject (at least 4 characters).",
        "অনুগ্রহ করে সংক্ষিপ্ত বিষয় লিখুন (কমপক্ষে ৪ অক্ষর)।",
      );
    }

    if (message.trim().length < 12) {
      nextErrors.message = pick(
        "Please share a few details about how we can help (at least 12 characters).",
        "আপনার প্রয়োজন সম্পর্কে বিস্তারিত লিখুন (কমপক্ষে ১২ অক্ষর)।",
      );
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const formattedMobile = formatBDPhoneDisplay(mobileDigits);
    const payload: SupportDraftPayload = {
      fullName: fullName.trim(),
      email: email.trim(),
      mobile: formattedMobile,
      subject: subject.trim(),
      bookingRef: bookingRef.trim() || undefined,
      message: message.trim(),
    };

    setErrors({});
    setPreparedDraft(payload);
    setCopiedDraft(false);

    toast({
      title: pick(
        "Message draft prepared (Frontend preview)",
        "বার্তার খসড়া প্রস্তুত হয়েছে (ফ্রন্টএন্ড প্রিভিউ)",
      ),
      description: pick(
        "No server submission occurred. Use Open in Email App or Call to reach Rasidul Hoque Chowdhury directly.",
        "সার্ভারে সরাসরি পাঠানো হয়নি। সরাসরি যোগাযোগের জন্য ইমেইল অ্যাপ খুলুন বা কল করুন।",
      ),
      variant: "info",
    });
  };

  const handleCopyDraft = async () => {
    if (!preparedDraft) return;
    const text = [
      `To: ${NEARFIX_SUPPORT_CONTACT.contactPerson} <${NEARFIX_SUPPORT_CONTACT.email}>`,
      `Subject: ${preparedDraft.subject}`,
      `From: ${preparedDraft.fullName} (${preparedDraft.email}, ${preparedDraft.mobile})`,
      ...(preparedDraft.bookingRef
        ? [`Booking Reference: ${preparedDraft.bookingRef}`]
        : []),
      "",
      preparedDraft.message,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(text);
      setCopiedDraft(true);
      toast({
        title: pick("Message draft copied", "বার্তার খসড়া কপি হয়েছে"),
        description: pick(
          "You can paste it into your email client or message.",
          "আপনি এখন এটি আপনার ইমেইল অ্যাপে পেস্ট করতে পারবেন।",
        ),
        variant: "success",
      });
      window.setTimeout(() => setCopiedDraft(false), 2500);
    } catch {
      toast({
        title: pick("Could not copy automatically", "স্বয়ংক্রিয়ভাবে কপি করা যায়নি"),
        description: pick(
          "Please select the draft text or use the Open in Email App link.",
          "অনুগ্রহ করে ইমেইল অ্যাপে খুলুন বাটনটি ব্যবহার করুন।",
        ),
        variant: "warning",
      });
    }
  };

  if (preparedDraft) {
    const mailtoHref = buildSupportMailtoHref(preparedDraft);

    return (
      <div
        className={cn(
          "rounded-[var(--radius-lg)] border-t-2 border-brand bg-surface p-6 sm:p-8",
          className,
        )}
        role="region"
        aria-live="polite"
        aria-label={pick(
          "Prepared support message preview",
          "প্রস্তুতকৃত সাপোর্ট বার্তা প্রিভিউ",
        )}
      >
        <div className="flex items-start gap-3.5 border-b border-border-subtle pb-5">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-brand-subtle text-brand-ink">
            <CheckCircle size={22} weight="fill" aria-hidden={true} />
          </span>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-brand-ink">
              {pick("Frontend preview · Draft ready", "ফ্রন্টএন্ড প্রিভিউ · খসড়া প্রস্তুত")}
            </p>
            <h3 className="mt-1 font-display text-2xl font-medium text-fg-primary">
              {pick(
                "Your message draft is ready to send",
                "আপনার বার্তার খসড়া পাঠানোর জন্য প্রস্তুত",
              )}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-fg-secondary">
              {pick(
                "This form currently runs as a frontend prototype and does not send messages over a server. To reach Nearfix Sylhet right away, open this draft in your email app or call directly.",
                "এই ফর্মটি বর্তমানে ফ্রন্টএন্ড প্রোটোটাইপ হিসেবে কাজ করে এবং সার্ভারের মাধ্যমে সরাসরি বার্তা পাঠায় না। এখনই যোগাযোগ করতে আপনার ইমেইল অ্যাপে খসড়াটি খুলুন অথবা সরাসরি কল করুন।",
              )}
            </p>
          </div>
        </div>

        {/* Summary of validated draft */}
        <dl className="mt-5 space-y-2.5 border-b border-border-subtle pb-5 text-sm">
          <div className="grid grid-cols-1 gap-1 sm:grid-cols-12">
            <dt className="text-xs font-medium text-fg-muted sm:col-span-4">
              {pick("From", "প্রেরক")}
            </dt>
            <dd className="text-fg-primary sm:col-span-8">
              {preparedDraft.fullName} ·{" "}
              <span className="font-mono text-xs">{preparedDraft.mobile}</span>
              <span className="block text-xs text-fg-secondary">
                {preparedDraft.email}
              </span>
            </dd>
          </div>

          <div className="grid grid-cols-1 gap-1 sm:grid-cols-12">
            <dt className="text-xs font-medium text-fg-muted sm:col-span-4">
              {pick("Subject", "বিষয়")}
            </dt>
            <dd className="font-medium text-fg-primary sm:col-span-8">
              {preparedDraft.subject}
            </dd>
          </div>

          {preparedDraft.bookingRef ? (
            <div className="grid grid-cols-1 gap-1 sm:grid-cols-12">
              <dt className="text-xs font-medium text-fg-muted sm:col-span-4">
                {pick("Booking reference", "বুকিং রেফারেন্স")}
              </dt>
              <dd className="font-mono text-xs font-medium text-fg-primary sm:col-span-8">
                {preparedDraft.bookingRef}
              </dd>
            </div>
          ) : null}

          <div className="grid grid-cols-1 gap-1 sm:grid-cols-12">
            <dt className="text-xs font-medium text-fg-muted sm:col-span-4">
              {pick("Message", "বার্তা")}
            </dt>
            <dd className="whitespace-pre-line text-sm leading-relaxed text-fg-secondary sm:col-span-8">
              {preparedDraft.message}
            </dd>
          </div>
        </dl>

        {/* Direct real handoff actions */}
        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <a
            href={mailtoHref}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-[var(--radius-md)] bg-brand px-4 text-sm font-medium text-on-brand transition-colors duration-150 hover:bg-brand-hover"
          >
            <EnvelopeSimple size={16} aria-hidden={true} />
            <span>{pick("Open in Email App", "ইমেইল অ্যাপে খুলুন")}</span>
          </a>

          <a
            href={NEARFIX_SUPPORT_CONTACT.phoneHref}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-[var(--radius-md)] border border-border-default bg-canvas px-4 text-sm font-medium text-fg-primary transition-colors duration-150 hover:border-border-strong hover:bg-subtle"
          >
            <Phone size={15} aria-hidden={true} />
            <span>
              {pick("Call", "কল করুন")} {NEARFIX_SUPPORT_CONTACT.phone}
            </span>
          </a>

          <Button
            type="button"
            variant="outline"
            size="md"
            leftIcon={
              copiedDraft ? (
                <Check size={15} aria-hidden={true} />
              ) : (
                <Copy size={15} aria-hidden={true} />
              )
            }
            onClick={handleCopyDraft}
          >
            {copiedDraft
              ? pick("Copied draft", "কপি হয়েছে")
              : pick("Copy message text", "বার্তা কপি করুন")}
          </Button>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-2 text-xs text-fg-muted">
          <span>
            {pick("Direct contact:", "সরাসরি যোগাযোগ:")}{" "}
            <strong className="font-medium text-fg-primary">
              {locale === "bn"
                ? NEARFIX_SUPPORT_CONTACT.contactPersonBn
                : NEARFIX_SUPPORT_CONTACT.contactPerson}
            </strong>{" "}
            ({NEARFIX_SUPPORT_CONTACT.email})
          </span>
          <button
            type="button"
            onClick={() => setPreparedDraft(null)}
            className="cursor-pointer font-medium text-brand-ink underline-offset-2 hover:underline"
          >
            {pick("Edit message", "বার্তা সম্পাদনা করুন")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "rounded-[var(--radius-lg)] border-t-2 border-brand bg-surface p-6 sm:p-8",
        className,
      )}
    >
      <div className="border-b border-border-subtle pb-5">
        <h2 className="font-display text-2xl font-medium text-fg-primary sm:text-[26px]">
          {pick(heading, headingBn)}
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-fg-secondary">
          {pick(description, descriptionBn)}
        </p>
      </div>

      {/* Quick topic starters */}
      <div className="mt-5">
        <p className="text-xs font-medium text-fg-muted">
          {pick("Common topics (optional shortcut):", "সাধারণ বিষয় (ঐচ্ছিক):")}
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {QUICK_TOPICS.map((topic) => {
            const targetSubject =
              locale === "bn" ? topic.subjectBn : topic.subjectEn;
            const isSelected = subject === targetSubject;
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => {
                  setSubject(targetSubject);
                  clearFieldError("subject");
                }}
                className={cn(
                  "cursor-pointer rounded-[var(--radius-md)] border px-3 py-1.5 text-xs font-medium transition-colors duration-150",
                  isSelected
                    ? "border-brand bg-brand-subtle text-brand-ink"
                    : "border-border-subtle bg-canvas text-fg-secondary hover:border-border-strong hover:text-fg-primary",
                )}
              >
                {pick(topic.en, topic.bn)}
              </button>
            );
          })}
        </div>
      </div>

      {errorCount > 0 ? (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-[var(--radius-md)] border border-danger-border bg-danger-bg px-3.5 py-3 text-xs leading-relaxed text-danger-fg"
        >
          <WarningCircle size={16} className="mt-0.5 shrink-0" aria-hidden={true} />
          <span>
            {pick(
              `Please review ${errorCount} highlighted ${errorCount === 1 ? "field" : "fields"} below before continuing.`,
              `এগিয়ে যাওয়ার আগে নিচের ${errorCount}টি চিহ্নিত ঘর যাচাই করুন।`,
            )}
          </span>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            id="contact-full-name"
            label={pick("Full name", "পূর্ণ নাম")}
            placeholder={pick("e.g., Tanvir Ahmed", "যেমন: তানভীর আহমেদ")}
            autoComplete="name"
            required
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              clearFieldError("fullName");
            }}
            error={errors.fullName}
          />

          <Input
            id="contact-email"
            type="email"
            label={pick("Email address", "ইমেইল ঠিকানা")}
            placeholder="name@example.com"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              clearFieldError("email");
            }}
            error={errors.email}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <BDPhoneInput
            id="contact-mobile"
            label={pick("Mobile number", "মোবাইল নম্বর")}
            required
            value={mobileDigits}
            onChange={(digits) => {
              setMobileDigits(digits);
              clearFieldError("mobile");
            }}
            error={errors.mobile}
            hint={pick("Bangladesh mobile (+880)", "বাংলাদেশি মোবাইল (+৮৮০)")}
          />

          <Input
            id="contact-booking-ref"
            label={pick(
              "Related booking reference (optional)",
              "সম্পর্কিত বুকিং রেফারেন্স (ঐচ্ছিক)",
            )}
            placeholder={pick("e.g., NF-SYL-0155", "যেমন: NF-SYL-0155")}
            value={bookingRef}
            onChange={(e) => setBookingRef(e.target.value)}
            hint={pick(
              "Include if asking about an existing booking.",
              "নির্দিষ্ট বুকিং নিয়ে প্রশ্ন হলে উল্লেখ করুন।",
            )}
          />
        </div>

        <Input
          id="contact-subject"
          label={pick("Subject", "বিষয়")}
          placeholder={pick(
            "Briefly summarize your question or request",
            "আপনার প্রশ্ন বা অনুরোধ সংক্ষেপে লিখুন",
          )}
          required
          value={subject}
          onChange={(e) => {
            setSubject(e.target.value);
            clearFieldError("subject");
          }}
          error={errors.subject}
        />

        <Textarea
          id="contact-message"
          label={pick("Message", "বার্তা")}
          rows={5}
          required
          placeholder={pick(
            "Share your Sylhet area, service type, or question so we can assist clearly...",
            "আপনার সিলেটের এলাকা, সার্ভিসের ধরন বা বিস্তারিত প্রশ্ন লিখুন...",
          )}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            clearFieldError("message");
          }}
          error={errors.message}
        />

        {/* Transparent prototype notice */}
        <div className="flex items-start gap-2 rounded-[var(--radius-md)] bg-subtle/80 px-3.5 py-2.5 text-xs leading-relaxed text-fg-secondary">
          <Info
            size={15}
            className="mt-0.5 shrink-0 text-brand-ink"
            aria-hidden={true}
          />
          <span>
            {pick(
              "Frontend preview: submitting validates your details and prepares a ready-to-send email draft for therash792@gmail.com. No backend server delivery is active yet.",
              "ফ্রন্টএন্ড প্রিভিউ: ফর্মটি আপনার তথ্য যাচাই করে therash792@gmail.com-এ পাঠানোর জন্য একটি প্রস্তুত ইমেইল খসড়া তৈরি করে। এখনো লাইভ সার্ভার ডেলিভারি যুক্ত হয়নি।",
            )}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <Button
            type="submit"
            size="lg"
            rightIcon={<PaperPlaneTilt size={16} aria-hidden={true} />}
          >
            {pick("Prepare message draft", "বার্তার খসড়া তৈরি করুন")}
          </Button>

          <span className="text-xs text-fg-muted">
            {pick("Or call", "অথবা কল করুন")}{" "}
            <a
              href={NEARFIX_SUPPORT_CONTACT.phoneHref}
              className="font-mono font-medium text-fg-primary hover:text-brand-ink hover:underline"
            >
              {NEARFIX_SUPPORT_CONTACT.phone}
            </a>
          </span>
        </div>
      </form>
    </div>
  );
}
