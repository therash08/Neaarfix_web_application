"use client";

import * as React from "react";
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
import type { TechnicianProfileState } from "@/types/technician";

export default function ProviderSettingsPage() {
  const { pick } = useLanguage();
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
        </div>
      </form>
    </div>
  );
}
