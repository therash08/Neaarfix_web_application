import * as React from "react";
import { BrandLogo, BrandMarkSvg } from "./brand-logo";

export interface NearfixLogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  layout?: "full" | "compact" | "mark";
  tone?: "auto" | "light" | "dark";
  showMarkOnly?: boolean;
  showBanglaSub?: boolean;
  className?: string;
}

export function NearfixMark({ className }: { className?: string }) {
  return <BrandMarkSvg className={className} />;
}

/**
 * Backward-compatible wrapper delegating to the unified Phase 01 BrandLogo component.
 */
export function NearfixLogo({
  size = "md",
  layout = "compact",
  tone = "auto",
  showMarkOnly = false,
  showBanglaSub = false,
  className,
}: NearfixLogoProps) {
  const variant =
    showMarkOnly || layout === "mark"
      ? "icon"
      : layout === "full" || showBanglaSub
        ? "full"
        : "compact";

  const placement =
    size === "sm"
      ? "sidebar"
      : size === "lg" || size === "xl"
        ? "auth"
        : "navbar-desktop";

  const surface = tone === "light" ? "on-dark" : "auto";

  return (
    <BrandLogo
      variant={variant}
      placement={placement}
      surface={surface}
      className={className}
    />
  );
}
