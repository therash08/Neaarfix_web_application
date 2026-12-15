"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

/**
 * Official versioned asset path for the user-supplied NearFix logo SVG.
 * Once `nearfix-logo-tagline (1).svg` is placed at `public/brand/nearfix-v2.svg`,
 * toggle OFFICIAL_LOGO_AVAILABLE to `true` to render the exact file directly.
 */
export const OFFICIAL_LOGO_ASSET_PATH = "/brand/nearfix-v2.svg?v=1.0.1";
export const OFFICIAL_LOGO_AVAILABLE = false;

export type BrandLogoPlacement =
  | "navbar-desktop"
  | "navbar-mobile"
  | "footer"
  | "auth"
  | "sidebar"
  | "loading";

export interface BrandLogoProps {
  variant?: "full" | "compact" | "icon";
  placement?: BrandLogoPlacement;
  /** Use "light-pill" on dark/navy surfaces so navy-blue brand artwork stays readable. */
  surface?: "auto" | "light-pill" | "on-dark";
  showTagline?: boolean;
  className?: string;
}

const PLACEMENT_WIDTHS: Record<BrandLogoPlacement, string> = {
  "navbar-desktop": "w-[172px]",
  "navbar-mobile": "w-[134px]",
  footer: "w-[196px]",
  auth: "w-[210px]",
  sidebar: "w-[144px]",
  loading: "w-[216px]",
};

/**
 * NearFix architectural house-and-precision-repair emblem in official brand colours:
 * Navy #123B67, Primary Blue #2D6CDF, Sky Blue #8DB6FF.
 */
export function BrandMarkSvg({ className }: { className?: string }) {
  const gradId = React.useId();

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-full w-full shrink-0", className)}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={gradId}
          x1="4"
          y1="4"
          x2="36"
          y2="36"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#123B67" />
          <stop offset="100%" stopColor="#2D6CDF" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="10" fill={`url(#${gradId})`} />
      {/* Roofline & home silhouette */}
      <path
        d="M20 7.5L8.2 16.9C7.75 17.26 7.5 17.8 7.5 18.38V23.4C7.5 27.9 11.2 31.1 19.1 33.9C19.68 34.1 20.32 34.1 20.9 33.9C28.8 31.1 32.5 27.9 32.5 23.4V18.38C32.5 17.8 32.25 17.26 31.8 16.9L20 7.5Z"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Sky-blue precision hex core */}
      <path
        d="M20 15.6L24.7 18.3V23.7L20 26.4L15.3 23.7V18.3L20 15.6Z"
        stroke="#8DB6FF"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="21" r="2" fill="#FFFFFF" />
    </svg>
  );
}

/**
 * Reusable NearFix BrandLogo component.
 * Preserves aspect ratio (`object-contain`), provides readable light/dark treatments,
 * and integrates cleanly across Navbar, Footer, Auth, Dashboards, and Loading screens.
 */
export function BrandLogo({
  variant = "compact",
  placement = "navbar-desktop",
  surface = "auto",
  showTagline,
  className,
}: BrandLogoProps) {
  const isIconOnly = variant === "icon";
  const withTagline = showTagline ?? variant === "full";

  if (OFFICIAL_LOGO_AVAILABLE && !isIconOnly) {
    return (
      <span
        className={cn(
          "inline-flex shrink-0 items-center select-none",
          surface === "light-pill" &&
            "rounded-xl bg-[#FFFFFF] px-3 py-1.5 shadow-sm ring-1 ring-white/15",
          surface === "auto" &&
            "dark:rounded-xl dark:bg-[#F8FAFC] dark:px-2.5 dark:py-1",
          PLACEMENT_WIDTHS[placement],
          className,
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={OFFICIAL_LOGO_ASSET_PATH}
          alt="NearFix — Smart Home Repair & Maintenance"
          className="h-auto w-full object-contain"
        />
      </span>
    );
  }

  const iconDims =
    placement === "navbar-mobile"
      ? "h-8 w-8"
      : placement === "sidebar"
        ? "h-8 w-8"
        : placement === "auth" || placement === "loading"
          ? "h-10 w-10"
          : placement === "footer"
            ? "h-10 w-10"
            : "h-9 w-9";

  const wordmarkSize =
    placement === "navbar-mobile"
      ? "text-[1.15rem]"
      : placement === "sidebar"
        ? "text-[1.15rem]"
        : placement === "auth" || placement === "loading"
          ? "text-2xl"
          : placement === "footer"
            ? "text-[1.4rem]"
            : "text-[1.3rem]";

  const isLightBadge = surface === "light-pill";
  const isOnDark = surface === "on-dark";

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-2.5 select-none",
        isLightBadge &&
          "rounded-xl bg-[#FFFFFF] px-3.5 py-2 shadow-sm ring-1 ring-white/15",
        className,
      )}
    >
      <span className={cn("inline-flex shrink-0", iconDims)}>
        <BrandMarkSvg />
      </span>

      {!isIconOnly ? (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-sans font-extrabold tracking-[-0.03em] leading-none",
              wordmarkSize,
            )}
          >
            <span
              className={
                isLightBadge
                  ? "text-[#123B67]"
                  : isOnDark
                    ? "text-[#FFFFFF]"
                    : "text-[#123B67] dark:text-[#F8FAFC]"
              }
            >
              Near
            </span>
            <span
              className={
                isLightBadge
                  ? "text-[#2D6CDF]"
                  : isOnDark
                    ? "text-[#8DB6FF]"
                    : "text-[#2D6CDF] dark:text-[#5B9BFF]"
              }
            >
              Fix
            </span>
          </span>

          {withTagline ? (
            <span
              className={cn(
                "mt-1 font-sans text-[8.5px] font-bold uppercase tracking-[0.11em] leading-none",
                isLightBadge
                  ? "text-[#4A5E78]"
                  : isOnDark
                    ? "text-[#D6E4FA]"
                    : "text-[#4A5E78] dark:text-[#8DB6FF]",
              )}
            >
              Smart Home Repair &amp; Maintenance
            </span>
          ) : null}
        </span>
      ) : null}
    </span>
  );
}
