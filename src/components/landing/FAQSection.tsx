"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import type { TranslationKey } from "@/i18n";
import { cn } from "@/lib/cn";

const FAQ_ENTRIES: Array<{
  id: string;
  qKey: TranslationKey;
  aKey: TranslationKey;
}> = [
  { id: "what-is-nearfix", qKey: "landing.faq1Q", aKey: "landing.faq1A" },
  { id: "how-to-find", qKey: "landing.faq2Q", aKey: "landing.faq2A" },
  { id: "create-account", qKey: "landing.faq3Q", aKey: "landing.faq3A" },
  { id: "how-to-book", qKey: "landing.faq4Q", aKey: "landing.faq4A" },
  { id: "bengali-support", qKey: "landing.faq5Q", aKey: "landing.faq5A" },
  { id: "become-provider", qKey: "landing.faq6Q", aKey: "landing.faq6A" },
  { id: "check-prices", qKey: "landing.faq7Q", aKey: "landing.faq7A" },
  { id: "supported-areas", qKey: "landing.faq8Q", aKey: "landing.faq8A" },
];

/**
 * Step 16 — Accessible Animated Bilingual FAQ Accordion (8 practical questions).
 * Full keyboard support, ARIA controls, smooth height transition, respects reduced motion.
 */
export function FAQSection() {
  const [openId, setOpenId] = React.useState<string | null>(FAQ_ENTRIES[0].id);
  const prefersReduced = useReducedMotion();

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <AnimatedSection
      id="faq"
      className="border-b border-border-subtle bg-canvas py-16 sm:py-20"
    >
      <div className="nf-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrowKey="landing.faqEyebrow"
              titleKey="landing.faqTitle"
              subtitleKey="landing.faqSubtitle"
            />
          </div>

          <div className="divide-y divide-border-subtle rounded-[var(--radius-xl)] border border-border-subtle bg-surface shadow-[var(--shadow-xs)] lg:col-span-8">
            {FAQ_ENTRIES.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const btnId = `faq-btn-${item.id}`;

              return (
                <div key={item.id}>
                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(item.id)}
                      className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-subtle/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus-ring sm:px-6"
                    >
                      <BilingualText
                        tKey={item.qKey}
                        bothLayout="stacked"
                        className="text-sm font-bold text-fg-primary sm:text-base"
                        bnClassName="mt-0.5 text-xs font-medium text-fg-secondary sm:text-sm"
                      />
                      <ChevronDown
                        className={cn(
                          "h-5 w-5 shrink-0 text-fg-muted transition-transform duration-200",
                          isOpen && "rotate-180 text-brand",
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={btnId}
                        initial={
                          prefersReduced
                            ? false
                            : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={
                          prefersReduced
                            ? undefined
                            : { height: 0, opacity: 0 }
                        }
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pt-0.5 sm:px-6">
                          <BilingualText
                            as="p"
                            tKey={item.aKey}
                            bothLayout="stacked"
                            className="text-sm leading-relaxed text-fg-secondary"
                            bnClassName="mt-1.5 text-xs leading-relaxed text-fg-muted sm:text-sm"
                          />
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
