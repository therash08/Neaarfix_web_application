import * as React from "react";
import { cn } from "@/lib/cn";

export interface BackdropProps {
  className?: string;
}

/**
 * Soft Lavender + Powder Blue + Pearl White mesh backdrop (CSS-only, Light & Dark aware).
 */
export function LavenderMeshBackground({ className }: BackdropProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 select-none", className)}
      style={{ background: "var(--grad-lavender-mesh)" }}
    />
  );
}

/**
 * Editorial Periwinkle -> Soft Purple -> Powder Blue directional sweep.
 */
export function PeriwinkleGradientBackground({ className }: BackdropProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 select-none", className)}
      style={{ background: "var(--grad-periwinkle)" }}
    />
  );
}

/**
 * Airy Powder Blue (#D9E8FA) -> Pearl White (#FCFBFF) surface backdrop.
 */
export function SoftBlueGradientBackground({ className }: BackdropProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 select-none", className)}
      style={{ background: "var(--grad-powder-blue)" }}
    />
  );
}

/**
 * Subtle architectural dot/line grid with radial edge fade so foreground typography
 * retains full contrast.
 */
export function SubtleGridBackdrop({
  variant = "lines",
  className,
}: BackdropProps & { variant?: "lines" | "dots" }) {
  const patternStyle: React.CSSProperties =
    variant === "dots"
      ? {
          backgroundImage:
            "radial-gradient(var(--border-strong) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
          maskImage:
            "radial-gradient(ellipse 75% 70% at 50% 45%, black 30%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 70% at 50% 45%, black 30%, transparent 100%)",
        }
      : {
          backgroundImage:
            "linear-gradient(to right, var(--border-subtle) 1px, transparent 1px), linear-gradient(to bottom, var(--border-subtle) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
          maskImage:
            "radial-gradient(ellipse 80% 75% at 50% 40%, black 25%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 75% at 50% 40%, black 25%, transparent 100%)",
        };

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 opacity-65 select-none dark:opacity-45",
        className,
      )}
      style={patternStyle}
    />
  );
}

/**
 * Haikei-inspired layered organic SVG wave & soft lavender/powder-blue blobs.
 * Pure vector (zero runtime JS), tinted via NearFix CSS variables.
 */
export function AbstractWaveBackdrop({
  tone = "lavender",
  className,
}: BackdropProps & { tone?: "lavender" | "indigo" }) {
  return (
    <svg
      viewBox="0 0 1200 320"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full select-none",
        className,
      )}
    >
      {tone === "indigo" ? (
        <>
          <path
            d="M0 220 C 260 120, 480 280, 760 190 C 960 125, 1090 160, 1200 120 L1200 320 L0 320 Z"
            fill="rgba(168, 181, 243, 0.14)"
          />
          <path
            d="M0 265 C 240 205, 520 300, 820 225 C 990 185, 1110 215, 1200 195 L1200 320 L0 320 Z"
            fill="rgba(228, 217, 250, 0.12)"
          />
          <circle cx="1060" cy="54" r="145" fill="rgba(217, 232, 250, 0.10)" />
        </>
      ) : (
        <>
          <path
            d="M0 225 C 280 135, 520 275, 810 185 C 990 130, 1110 165, 1200 130 L1200 320 L0 320 Z"
            fill="var(--surface-lavender)"
            fillOpacity="0.42"
          />
          <path
            d="M0 268 C 250 215, 560 295, 860 225 C 1020 190, 1130 220, 1200 200 L1200 320 L0 320 Z"
            fill="var(--surface-powder-blue)"
            fillOpacity="0.48"
          />
        </>
      )}
    </svg>
  );
}
