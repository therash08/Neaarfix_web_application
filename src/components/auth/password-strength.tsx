"use client";

import * as React from "react";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { evaluatePasswordStrength } from "@/lib/auth/validation";
import type { TranslationKey } from "@/i18n";
import { cn } from "@/lib/cn";

export function PasswordStrength({ password }: { password: string }) {
  if (!password) return null;

  const { score } = evaluatePasswordStrength(password);

  const labelKey: TranslationKey =
    score <= 1
      ? "auth.strengthWeak"
      : score === 2
        ? "auth.strengthFair"
        : score === 3
          ? "auth.strengthGood"
          : "auth.strengthStrong";

  const barColor =
    score <= 1
      ? "bg-red-500"
      : score === 2
        ? "bg-amber-500"
        : score === 3
          ? "bg-sky-500"
          : "bg-emerald-500";

  return (
    <div className="mt-2 space-y-1.5" aria-live="polite">
      <div className="grid grid-cols-4 gap-1.5">
        {[1, 2, 3, 4].map((step) => (
          <span
            key={step}
            className={cn(
              "h-1.5 rounded-full transition-colors duration-200",
              step <= score ? barColor : "bg-border-subtle",
            )}
          />
        ))}
      </div>
      <div className="flex items-center justify-between text-xs text-fg-muted">
        <BilingualText tKey="auth.passwordHint" bothLayout="primary-only" />
        <span className="font-semibold text-fg-secondary">
          <BilingualText tKey={labelKey} bothLayout="primary-only" />
        </span>
      </div>
    </div>
  );
}
