import * as React from "react";
import { cn } from "@/lib/cn";

export interface NearfixLogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  layout?: "full" | "compact" | "mark";
  tone?: "auto" | "light" | "dark";
  showMarkOnly?: boolean;
  showBanglaSub?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: { box: "h-7 w-7", text: "text-base", sub: "text-[10px]" },
  md: { box: "h-8 w-8", text: "text-[1.15rem]", sub: "text-[11px]" },
  lg: { box: "h-10 w-10", text: "text-2xl", sub: "text-xs" },
  xl: { box: "h-12 w-12", text: "text-3xl", sub: "text-xs" },
};

/**
 * Nearfix bespoke geometric brand mark:
 * Combines a gabled roofline (home), a subtle tapered anchor base (location / near),
 * and an architectural hex-notch core (precision repair / fix).
 */
export function NearfixMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={cn("h-full w-full", className)}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Gabled roof + tapered location-pin house silhouette */}
      <path
        d="M16 3.5L4.75 12.6C4.28 12.98 4 13.55 4 14.16V18.8C4 22.95 7.45 25.9 15.1 28.7C15.68 28.91 16.32 28.91 16.9 28.7C24.55 25.9 28 22.95 28 18.8V14.16C28 13.55 27.72 12.98 27.25 12.6L16 3.5Z"
        stroke="currentColor"
        strokeWidth="2.15"
        strokeLinejoin="round"
      />
      {/* Precision hex-nut / open-spanner interior notch */}
      <path
        d="M16 11.4L20.4 13.95V19.05L16 21.6L11.6 19.05V13.95L16 11.4Z"
        stroke="currentColor"
        strokeWidth="1.95"
        strokeLinejoin="round"
      />
      {/* Pinpoint craft core */}
      <circle cx="16" cy="16.5" r="1.75" fill="currentColor" />
    </svg>
  );
}

export function NearfixLogo({
  size = "md",
  layout = "full",
  tone = "auto",
  showMarkOnly = false,
  showBanglaSub = false,
  className,
}: NearfixLogoProps) {
  const dims = SIZE_MAP[size];
  const markOnly = showMarkOnly || layout === "mark";
  const isCompact = layout === "compact";

  const boxTone =
    tone === "light"
      ? "bg-[#9CB9EE] text-[#171A20]"
      : tone === "dark"
        ? "bg-[#244F91] text-[#FFFCF7]"
        : "bg-brand text-on-brand";

  const textTone =
    tone === "light"
      ? "text-[#F2EFE8]"
      : tone === "dark"
        ? "text-[#252B32]"
        : "text-fg-primary";

  const subTone =
    tone === "light"
      ? "text-[#B2B7C0]"
      : tone === "dark"
        ? "text-[#68665F]"
        : "text-fg-muted";

  return (
    <span
      className={cn(
        "inline-flex items-center select-none",
        isCompact ? "gap-2" : "gap-2.5",
        className,
      )}
    >
      <span
        className={cn(
          "inline-flex shrink-0 items-center justify-center rounded-[var(--radius-md)] p-1.5",
          dims.box,
          boxTone,
        )}
        aria-hidden="true"
      >
        <NearfixMark />
      </span>

      {!markOnly ? (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-display font-semibold tracking-[-0.025em] leading-none",
              dims.text,
              textTone,
            )}
          >
            Nearfix
          </span>
          {showBanglaSub ? (
            <span
              lang="bn"
              className={cn("mt-0.5 font-bangla font-medium leading-none", dims.sub, subTone)}
            >
              নিয়ারফিক্স · সিলেট
            </span>
          ) : null}
        </span>
      ) : null}
    </span>
  );
}
