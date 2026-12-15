"use client";

import * as React from "react";
import { ArrowRight, Info, MapPin } from "@phosphor-icons/react";
import { useLanguage } from "@/components/i18n/language-provider";
import { usePublicShell } from "@/components/layout/public-shell-context";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { Button, LinkButton } from "@/components/ui";
import { getAreaById, MOCK_SERVICE_AREAS } from "@/data/mock-areas";
import { cn } from "@/lib/cn";

export function SylhetSection() {
  const { locale, pick } = useLanguage();
  const { selectedAreaId, setSelectedAreaId, openBooking } = usePublicShell();
  const activeArea = getAreaById(selectedAreaId);

  return (
    <section
      id="sylhet"
      aria-labelledby="sylhet-heading"
      className="scroll-mt-20 border-b border-border-default bg-canvas"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Launch City Story */}
          <ScrollReveal className="lg:col-span-5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-ink">
              {pick("06 — Launch City · Bangladesh", "০৬ — লঞ্চ সিটি · বাংলাদেশ")}
            </p>

            <h2
              id="sylhet-heading"
              className="mt-2.5 font-display text-3xl font-medium leading-[1.12] text-fg-primary sm:text-[2.5rem]"
            >
              {pick(
                "Starting in Sylhet City, built to grow thoughtfully.",
                "সিলেট সিটি দিয়ে শুরু, ধাপে ধাপে বিস্তারের জন্য নির্মিত।",
              )}
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-fg-secondary sm:text-base">
              {pick(
                "Nearfix is designed around Sylhet households first—supporting English and Bangla preferences, BDT (৳) estimates, and local neighborhood selection while keeping our city structure ready for future expansion across Bangladesh.",
                "Nearfix প্রথম থেকেই সিলেটের পরিবারগুলোর প্রয়োজনকে সামনে রেখে তৈরি—বাংলা ও ইংরেজি ভাষা, টাকা (৳)-এ আনুমানিক খরচ এবং স্থানীয় এলাকা নির্বাচনের সুবিধা নিয়ে, যা ভবিষ্যতে দেশের অন্যান্য শহরেও সম্প্রসারণযোগ্য।",
              )}
            </p>

            {/* Quiet Non-Coverage Note (Open Hairline Accent, No Box) */}
            <div className="mt-7 flex items-start gap-3 border-l-2 border-accent-secondary py-1 pl-4 text-xs leading-relaxed text-fg-secondary">
              <Info
                size={16}
                className="mt-0.5 shrink-0 text-accent-secondary"
                aria-hidden={true}
              />
              <p>
                <strong className="font-semibold text-fg-primary">
                  {pick("Sample location options:", "নমুনা এলাকার তথ্য:")}
                </strong>{" "}
                {pick(
                  "The neighborhoods shown here are initial editable sample choices for Sylhet City and do not confirm verified live technician availability in every area.",
                  "এখানে প্রদর্শিত এলাকাগুলো সিলেট শহরের প্রাথমিক ও পরিবর্তনযোগ্য নমুনা এলাকা—এগুলো সব এলাকায় তাৎক্ষণিক টেকনিশিয়ান উপস্থিতি নিশ্চিত করে না।",
                )}
              </p>
            </div>
          </ScrollReveal>

          {/* Right Open Interactive Sylhet Neighborhood Directory (Zero Outer Box) */}
          <ScrollReveal delayMs={90} className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-default pb-4">
              <div className="flex items-center gap-2">
                <MapPin
                  size={16}
                  weight="fill"
                  className="text-brand"
                  aria-hidden={true}
                />
                <h3 className="text-sm font-semibold text-fg-primary">
                  {pick(
                    "Sylhet City — Sample Neighborhood Choices",
                    "সিলেট সিটি — নমুনা এলাকা নির্বাচন",
                  )}
                </h3>
              </div>
              <span className="font-mono text-xs text-fg-muted">
                {pick("Sylhet · 3100", "সিলেট · ৩১০০")}
              </span>
            </div>

            <div
              role="radiogroup"
              aria-label={pick(
                "Select a sample Sylhet neighborhood",
                "সিলেটের একটি নমুনা এলাকা বেছে নিন",
              )}
              className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3"
            >
              {MOCK_SERVICE_AREAS.map((area) => {
                const isSelected = area.id === selectedAreaId;
                return (
                  <button
                    key={area.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedAreaId(area.id)}
                    className={cn(
                      "group flex cursor-pointer flex-col items-start border-b-2 px-3 py-3 text-left transition-[background-color,border-color,color] duration-150",
                      isSelected
                        ? "border-brand bg-surface text-brand-ink"
                        : "border-border-subtle bg-transparent text-fg-primary hover:border-border-strong hover:bg-subtle/70",
                    )}
                  >
                    <span className="flex w-full items-center justify-between gap-2">
                      <span className="font-display text-base font-medium leading-snug">
                        {locale === "bn" ? area.nameBn : area.name}
                      </span>
                      <span
                        className={cn(
                          "h-2 w-2 shrink-0 rounded-full transition-colors duration-150",
                          isSelected ? "bg-brand" : "bg-border-default group-hover:bg-border-strong",
                        )}
                        aria-hidden={true}
                      />
                    </span>
                    <span
                      lang={locale === "bn" ? "en" : "bn"}
                      className="mt-0.5 text-xs text-fg-muted"
                    >
                      {locale === "bn" ? area.name : area.nameBn}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-border-default pt-6 sm:flex-row sm:items-center">
              <div className="text-sm text-fg-secondary">
                <span className="font-medium text-fg-primary">
                  {pick("Selected sample area:", "নির্বাচিত নমুনা এলাকা:")}
                </span>{" "}
                {locale === "bn"
                  ? `${activeArea.nameBn}, সিলেট`
                  : `${activeArea.name}, Sylhet`}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <LinkButton
                  href={`/services?area=${activeArea.id}`}
                  variant="outline"
                  size="sm"
                >
                  {pick("Explore services", "সার্ভিস দেখুন")}
                </LinkButton>
                <Button
                  size="sm"
                  rightIcon={<ArrowRight size={14} aria-hidden={true} />}
                  onClick={() => openBooking()}
                >
                  {pick("Start booking preview", "বুকিং প্রিভিউ শুরু করুন")}
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
