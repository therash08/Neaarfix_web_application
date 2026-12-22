"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

/**
 * Versioned asset path for the owner-supplied official NearFix raster/vector logo
 * ("NearFix — SMART HOME REPAIR & MAINTENANCE").
 * Note: `public/images/logo` in the workspace was inspected and found to be 0 bytes.
 * Once the non-empty original image file is placed at `public/brand/nearfix-logo-v3.png`,
 * set `OFFICIAL_LOGO_AVAILABLE = true` (or keep auto-fallback enabled) to display it everywhere.
 */
export const OFFICIAL_LOGO_ASSET_PATH = "/brand/nearfix-logo-v3.png";
export const OFFICIAL_LOGO_AVAILABLE = false;

export type BrandLogoPlacement =
  | "splash"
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
  splash: "w-[264px] sm:w-[392px]",
  "navbar-desktop": "w-[136px]",
  "navbar-mobile": "w-[126px]",
  footer: "w-[148px]",
  auth: "w-[196px]",
  sidebar: "w-[136px]",
  loading: "w-[220px]",
};

/**
 * NearFix house-and-technician symbol matching the favicon (`/icon.svg`).
 * Preserves aspect ratio and restrained royal blue (#244E87 / #183A66) palette.
 */
export function BrandMarkSvg({ className }: { className?: string }) {
  const gradId = React.useId();

  return (
    <svg
      viewBox="0 0 48 48"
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
          x2="44"
          y2="44"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#173D65" />
          <stop offset="100%" stopColor="#2458AC" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="11" fill={`url(#${gradId})`} />
      {/* House Roof & Frame */}
      <path
        d="M24 9.5L9.5 21.2C9.18 21.46 9 21.85 9 22.26V36.5C9 37.6 9.9 38.5 11 38.5H37C38.1 38.5 39 37.6 39 36.5V22.26C39 21.85 38.82 21.46 38.5 21.2L24 9.5Z"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Technician Hardhat & Wrench Symbol Inside Home */}
      <path
        d="M19.2 24.2C19.2 21.65 21.35 19.6 24 19.6C26.65 19.6 28.8 21.65 28.8 24.2H19.2Z"
        fill="#9AC0F5"
      />
      <path
        d="M17.8 24.4H30.2"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M21.2 33.5L26.2 28.5M26.2 28.5C27.4 28.8 28.7 28.2 29.1 27C29.3 26.3 29.2 25.6 28.8 25.1L27.3 26.6L25.9 25.2L27.4 23.7C26.9 23.3 26.2 23.2 25.5 23.4C24.3 23.8 23.7 25.1 24 26.3L19 31.3"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Unified NearFix BrandLogo used across Splash, Navbar, Mobile Drawer, Footer,
 * Login/Registration, Customer/Provider/Admin Dashboards, and Loading states.
 */
export function BrandLogo({
  variant = "compact",
  placement = "navbar-desktop",
  surface = "auto",
  showTagline,
  className,
}: BrandLogoProps) {
  const [assetFailed, setAssetFailed] = React.useState(false);
  const isIconOnly = variant === "icon";
  const isSplash = placement === "splash";
  const withTagline = showTagline ?? (variant === "full" || isSplash);

  if (OFFICIAL_LOGO_AVAILABLE && !assetFailed && !isIconOnly) {
    return (
      <span
        className={cn(
          "inline-flex shrink-0 items-center select-none",
          surface === "light-pill" &&
            "rounded-[10px] bg-[#FFFCF7] px-3 py-1.5 ring-1 ring-black/10",
          surface === "auto" &&
            "dark:rounded-[10px] dark:bg-[#F7F3EA] dark:px-2.5 dark:py-1",
          PLACEMENT_WIDTHS[placement],
          className,
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={OFFICIAL_LOGO_ASSET_PATH}
          alt="NearFix — Smart Home Repair & Maintenance"
          onError={() => setAssetFailed(true)}
          className="h-auto w-full object-contain"
        />
      </span>
    );
  }

  const iconDims = isSplash
    ? "h-[52px] w-[52px] sm:h-[78px] sm:w-[78px]"
    : placement === "navbar-mobile" || placement === "sidebar"
      ? "h-8 w-8"
      : placement === "auth" || placement === "loading"
        ? "h-10 w-10"
        : placement === "footer"
          ? "h-9 w-9"
          : "h-8 w-8";

  const wordmarkSize = isSplash
    ? "text-[2.15rem] sm:text-[3.25rem]"
    : placement === "navbar-mobile" || placement === "sidebar"
      ? "text-[1.15rem]"
      : placement === "auth" || placement === "loading"
        ? "text-[1.45rem]"
        : placement === "footer"
          ? "text-[1.25rem]"
          : "text-[1.2rem]";

  const taglineSize = isSplash
    ? "mt-1.5 whitespace-nowrap text-[7.5px] sm:text-[10.5px] tracking-[0.09em] sm:tracking-[0.13em]"
    : "mt-1 text-[8px] tracking-[0.11em]";

  const isLightBadge = surface === "light-pill";
  const isOnDark = surface === "on-dark";

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center select-none",
        isSplash ? "w-[264px] justify-center gap-2.5 sm:w-[392px] sm:gap-4" : "gap-2.5",
        isLightBadge &&
          "rounded-[10px] bg-[#FFFCF7] px-3.5 py-2 ring-1 ring-black/10",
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
              "font-sans font-bold tracking-[-0.025em] leading-none",
              wordmarkSize,
            )}
          >
            <span
              className={
                isLightBadge
                  ? "text-[#173D65]"
                  : isOnDark
                    ? "text-[#FFFFFF]"
                    : "text-[#173D65] dark:text-[#F7F3EA]"
              }
            >
              Near
            </span>
            <span
              className={
                isLightBadge
                  ? "text-[#3269D7]"
                  : isOnDark
                    ? "text-[#7DD3FC]"
                    : "text-[#3269D7] dark:text-[#5B93F5]"
              }
            >
              Fix
            </span>
          </span>

          {withTagline ? (
            <span
              className={cn(
                "font-sans font-semibold uppercase leading-none",
                taglineSize,
                isLightBadge
                  ? "text-[#55554F]"
                  : isOnDark
                    ? "text-[#D4DBE4]"
                    : "text-[#55554F] dark:text-[#C4BFB4]",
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
