"use client";

import * as React from "react";
import Link from "next/link";
import {
  EnvelopeSimple,
  MapPin,
  Phone,
  UserCircle,
} from "@phosphor-icons/react";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { useLanguage } from "@/components/i18n/language-provider";
import { useTechnicianPortal } from "@/components/technician/technician-portal-context";
import {
  Badge,
  Button,
  Card,
  Checkbox,
  Input,
  LinkButton,
  Select,
  useToast,
} from "@/components/ui";
import { NEARFIX_SUPPORT_CONTACT } from "@/data/support-contact";
import type { TechnicianProfileState } from "@/types/technician";

export default function ProviderSettingsPage() {
  const { locale, pick } = useLanguage();
  const { profile, updateProfile } = useTechnicianPortal();
  const { toast } = useToast();

  const [name, setName] = React.useState(profile.name);
  const [tradeTitle, setTradeTitle] = React.useState(profile.tradeTitle);
  const [phone, setPhone] = React.useState(profile.phone);
  const [hub, setHub] = React.useState(profile.dispatchHub);
  const [payoutMethod, setPayoutMethod] = React.useState<
    TechnicianProfileState["preferredPayoutMethod"]
  >(profile.preferredPayoutMethod);
  const [smsAlerts, setSmsAlerts] = React.useState(profile.smsJobAlerts);
  const [lowData, setLowData] = React.useState(profile.lowDataMode);

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    updateProfile({
      name: name.trim() || profile.name,
      tradeTitle: tradeTitle.trim() || profile.tradeTitle,
      phone: phone.trim() || profile.phone,
      dispatchHub: hub.trim() || profile.dispatchHub,
      preferredPayoutMethod: payoutMethod,
      smsJobAlerts: smsAlerts,
      lowDataMode: lowData,
    });
    toast({
      title: pick(
        "Provider settings updated (Demo)",
        "প্রোভাইডার সেটিংস আপডেট হয়েছে (ডেমো)",
      ),
      description: pick(
        "Changes apply to this local browser session.",
        "পরিবর্তনগুলো এই লোকাল ব্রাউজার সেশনে সংরক্ষিত হয়েছে।",
      ),
      variant: "success",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 border-b border-border-subtle pb-5 sm:flex-row sm:items-end">
        <div>
          <Badge variant="neutral">
            {profile.badgeCode} · {pick("Sylhet Provider", "সিলেট প্রোভাইডার")}
          </Badge>
          <h1 className="mt-2 font-display text-3xl font-medium leading-tight text-fg-primary">
            {pick("Provider Settings", "প্রোভাইডার সেটিংস")}
          </h1>
          <p className="mt-1 text-sm text-fg-secondary">
            {pick(
              "Update your display trade profile, language, field alerts, and demo payout preference.",
              "আপনার প্রোফাইল, ভাষা, অ্যালার্ট এবং ডেমো পেমেন্ট মাধ্যম পরিচালনা করুন।",
            )}
          </p>
        </div>

        <LinkButton href="/provider/verification" variant="outline" size="lg" className="h-11">
          {pick("Verification docs", "ভেরিফিকেশন ডকুমেন্ট")}
        </LinkButton>
      </div>

      <form onSubmit={handleSave} className="grid gap-6 lg:grid-cols-12">
        <Card className="space-y-4 p-5 lg:col-span-7">
          <h2 className="text-sm font-semibold text-fg-primary">
            {pick("Profile & Sylhet hub details", "প্রোফাইল ও সিলেট ডেস্ক তথ্য")}
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label={pick("Full name", "পূর্ণ নাম")}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Input
              label={pick("Primary trade specialization", "মূল কাজের দক্ষতা")}
              value={tradeTitle}
              onChange={(e) => setTradeTitle(e.target.value)}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label={pick("Mobile number (+880)", "মোবাইল নম্বর (+৮৮০)")}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <Input
              label={pick("Sylhet coordination desk", "সিলেট সমন্বয় ডেস্ক")}
              value={hub}
              onChange={(e) => setHub(e.target.value)}
            />
          </div>

          <Select
            label={pick(
              "Preferred demo payout method",
              "পছন্দের ডেমো পেমেন্ট মাধ্যম",
            )}
            value={payoutMethod}
            onValueChange={(value) =>
              setPayoutMethod(
                value as TechnicianProfileState["preferredPayoutMethod"],
              )
            }
            options={[
              { value: "bKash (Demo)", label: "bKash (Demo)" },
              { value: "Nagad (Demo)", label: "Nagad (Demo)" },
              { value: "Bank Transfer (Demo)", label: "Bank Transfer (Demo)" },
            ]}
          />

          <div className="flex justify-end border-t border-border-subtle pt-4">
            <Button type="submit" size="lg" className="h-11">
              {pick("Save changes (Demo)", "পরিবর্তন সংরক্ষণ (ডেমো)")}
            </Button>
          </div>
        </Card>

        <div className="space-y-5 lg:col-span-5">
          <Card className="space-y-4 p-5">
            <h2 className="text-sm font-semibold text-fg-primary">
              {pick("Language & field preferences", "ভাষা ও ফিল্ড পছন্দসমূহ")}
            </h2>

            <div className="flex items-center justify-between gap-3 rounded-[var(--radius-md)] border border-border-subtle bg-subtle/60 px-3.5 py-2.5">
              <div>
                <p className="text-xs font-semibold text-fg-primary">
                  {pick("Interface language", "পোর্টালের ভাষা")}
                </p>
                <p className="text-[11px] text-fg-muted">
                  {pick(
                    "Switch between English & Bangla",
                    "ইংরেজি বা বাংলা ভাষা বেছে নিন",
                  )}
                </p>
              </div>
              <LanguageSwitcher />
            </div>

            <div className="space-y-3 border-t border-border-subtle pt-3">
              <Checkbox
                label={pick(
                  "Receive simulated SMS dispatch alerts",
                  "কাজের জন্য সিমুলেটেড এসএমএস অ্যালার্ট চালু রাখুন",
                )}
                checked={smsAlerts}
                onCheckedChange={(v) => setSmsAlerts(Boolean(v))}
              />
              <Checkbox
                label={pick(
                  "Low-data field mode (compact previews on mobile network)",
                  "লো-ডেটা ফিল্ড মোড (মোবাইল নেটওয়ার্কে সাশ্রয়ী প্রিভিউ)",
                )}
                checked={lowData}
                onCheckedChange={(v) => setLowData(Boolean(v))}
              />
            </div>

            <div className="border-t border-border-subtle pt-3">
              <LinkButton
                href="/technician/apply"
                variant="outline"
                size="sm"
                className="w-full"
              >
                {pick(
                  "View public provider onboarding page",
                  "পাবলিক প্রোভাইডার আবেদন ফর্ম দেখুন",
                )}
              </LinkButton>
            </div>
          </Card>

          {/* Centralized Provider Support Contact */}
          <div className="space-y-3 rounded-[var(--radius-xl)] bg-subtle/75 p-5">
            <h2 className="text-sm font-semibold text-fg-primary">
              {pick("Provider Support Contact", "প্রোভাইডার সাপোর্ট যোগাযোগ")}
            </h2>
            <p className="text-xs leading-relaxed text-fg-secondary">
              {pick(
                "Need assistance with verification documents, schedule changes, or Sylhet job coordination?",
                "ভেরিফিকেশন ডকুমেন্ট, সময়সূচি পরিবর্তন বা সিলেট জব সমন্বয়ে সহায়তা প্রয়োজন?",
              )}
            </p>
            <ul className="space-y-2.5 border-t border-border-subtle pt-3 text-xs text-fg-secondary">
              <li className="flex items-center gap-2 text-fg-primary">
                <UserCircle size={15} className="shrink-0 text-brand-ink" aria-hidden={true} />
                <span className="font-medium">
                  {locale === "bn"
                    ? NEARFIX_SUPPORT_CONTACT.contactPersonBn
                    : NEARFIX_SUPPORT_CONTACT.contactPerson}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={15} className="shrink-0 text-brand-ink" aria-hidden={true} />
                <a
                  href={NEARFIX_SUPPORT_CONTACT.phoneHref}
                  className="font-mono font-medium text-fg-primary hover:text-brand-ink hover:underline"
                >
                  {NEARFIX_SUPPORT_CONTACT.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <EnvelopeSimple size={15} className="shrink-0 text-brand-ink" aria-hidden={true} />
                <a
                  href={NEARFIX_SUPPORT_CONTACT.emailHref}
                  className="break-all font-medium text-fg-primary hover:text-brand-ink hover:underline"
                >
                  {NEARFIX_SUPPORT_CONTACT.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={15} className="shrink-0 text-brand-ink" aria-hidden={true} />
                <span>
                  {locale === "bn"
                    ? NEARFIX_SUPPORT_CONTACT.locationBn
                    : NEARFIX_SUPPORT_CONTACT.location}
                </span>
              </li>
            </ul>
            <div className="flex flex-wrap gap-3 border-t border-border-subtle pt-3 text-xs font-medium">
              <Link
                href="/support#provider-assistance"
                className="text-brand-ink underline-offset-4 hover:underline"
              >
                {pick("Provider help guide", "প্রোভাইডার সহায়তা নির্দেশিকা")}
              </Link>
              <Link
                href="/contact"
                className="text-brand-ink underline-offset-4 hover:underline"
              >
                {pick("Contact page", "যোগাযোগ পেজ")}
              </Link>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
