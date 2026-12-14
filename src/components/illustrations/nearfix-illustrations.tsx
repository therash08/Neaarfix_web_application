import * as React from "react";
import { cn } from "@/lib/cn";

interface IllustrationProps {
  className?: string;
}

/**
 * Editorial architectural illustration of a Sylhet home and service technician.
 * Uses semantic CSS variables so Light and Dark themes render with crisp contrast.
 */
export function HeroHomeTechIllustration({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 320 156"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-auto w-full", className)}
      aria-hidden="true"
    >
      {/* Subtle architectural grid backdrop */}
      <rect
        x="1"
        y="1"
        width="318"
        height="154"
        rx="10"
        fill="var(--bg-subtle)"
        stroke="var(--border-subtle)"
      />
      {/* Gentle Sylhet valley horizon curve */}
      <path
        d="M12 126C64 114 114 132 168 122C222 112 268 118 308 124"
        stroke="var(--border-default)"
        strokeWidth="1.25"
        strokeDasharray="3 4"
      />
      {/* Baseline ground */}
      <line
        x1="20"
        y1="132"
        x2="300"
        y2="132"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Home structure (Left / Center-Left) */}
      <g>
        {/* Main house wall */}
        <path
          d="M42 74L104 34L166 74V132H42V74Z"
          fill="var(--bg-surface)"
          stroke="var(--fg-primary)"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        {/* Pitched roof overhang */}
        <path
          d="M32 78L104 30L176 78"
          stroke="var(--brand-primary)"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Warm lit window */}
        <rect
          x="58"
          y="80"
          width="34"
          height="24"
          rx="3"
          fill="var(--brand-subtle)"
          stroke="var(--brand-primary)"
          strokeWidth="1.5"
        />
        <line
          x1="75"
          y1="80"
          x2="75"
          y2="104"
          stroke="var(--brand-primary)"
          strokeWidth="1.25"
        />
        <line
          x1="58"
          y1="92"
          x2="92"
          y2="92"
          stroke="var(--brand-primary)"
          strokeWidth="1.25"
        />
        {/* Split AC outdoor/indoor architectural detail */}
        <rect
          x="108"
          y="74"
          width="40"
          height="13"
          rx="2.5"
          fill="var(--bg-subtle)"
          stroke="var(--accent-secondary)"
          strokeWidth="1.4"
        />
        <line
          x1="114"
          y1="82"
          x2="142"
          y2="82"
          stroke="var(--accent-secondary)"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        {/* Entry door */}
        <rect
          x="114"
          y="96"
          width="28"
          height="36"
          rx="2"
          fill="var(--accent-warm-subtle)"
          stroke="var(--fg-primary)"
          strokeWidth="1.5"
        />
        <circle cx="136" cy="114" r="1.75" fill="var(--accent-warm)" />
        {/* Roofline Sylhet location pin badge */}
        <g transform="translate(154 22)">
          <path
            d="M12 0C5.37 0 0 5.18 0 11.57C0 18.88 10.65 26.75 11.1 27.08C11.64 27.47 12.36 27.47 12.9 27.08C13.35 26.75 24 18.88 24 11.57C24 5.18 18.63 0 12 0Z"
            fill="var(--brand-primary)"
          />
          <circle cx="12" cy="11.2" r="4.2" fill="var(--fg-on-brand)" />
        </g>
      </g>

      {/* Professional Technician Figure (Right) */}
      <g transform="translate(202 44)">
        {/* Head */}
        <circle
          cx="32"
          cy="18"
          r="10.5"
          fill="var(--bg-surface)"
          stroke="var(--fg-primary)"
          strokeWidth="1.75"
        />
        {/* Neat cap brim */}
        <path
          d="M22 15C24 9.5 31 8 39 10.5L46 13.5"
          stroke="var(--brand-primary)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Torso / clean service shirt */}
        <path
          d="M17 44C17 35.8 23.2 31 32 31C40.8 31 47 35.8 47 44V62H17V44Z"
          fill="var(--brand-subtle)"
          stroke="var(--fg-primary)"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        {/* Collar detail */}
        <path
          d="M27 31.5L32 37L37 31.5"
          stroke="var(--brand-primary)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Legs */}
        <path
          d="M23 62V86M41 62V86"
          stroke="var(--fg-primary)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Clipboard / checklist held in left hand */}
        <rect
          x="1"
          y="40"
          width="19"
          height="24"
          rx="3"
          fill="var(--bg-surface)"
          stroke="var(--accent-secondary)"
          strokeWidth="1.6"
        />
        <line
          x1="5.5"
          y1="47"
          x2="15.5"
          y2="47"
          stroke="var(--accent-secondary)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <line
          x1="5.5"
          y1="52.5"
          x2="13.5"
          y2="52.5"
          stroke="var(--fg-muted)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M5.5 58L7.8 60L12 56"
          stroke="var(--success-solid)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Compact service toolbox beside technician */}
        <g transform="translate(52 62)">
          <rect
            x="0"
            y="6"
            width="32"
            height="20"
            rx="3"
            fill="var(--bg-surface)"
            stroke="var(--fg-primary)"
            strokeWidth="1.6"
          />
          <path
            d="M10 6V3.5C10 2.4 10.9 1.5 12 1.5H20C21.1 1.5 22 2.4 22 3.5V6"
            stroke="var(--fg-primary)"
            strokeWidth="1.6"
          />
          <line
            x1="0"
            y1="14"
            x2="32"
            y2="14"
            stroke="var(--border-default)"
            strokeWidth="1.4"
          />
          <rect
            x="13"
            y="12"
            width="6"
            height="4"
            rx="1"
            fill="var(--accent-warm)"
          />
        </g>
      </g>
    </svg>
  );
}

/**
 * Customer Portal role illustration (home booking & clear schedule).
 */
export function CustomerPortalIllustration({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 120 76"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-16 w-auto", className)}
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="118"
        height="74"
        rx="8"
        fill="var(--role-customer-bg)"
        stroke="var(--role-customer-border)"
      />
      {/* Stylized home */}
      <path
        d="M22 38L44 21L66 38V61H22V38Z"
        fill="var(--bg-surface)"
        stroke="var(--role-customer-fg)"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M17 40L44 19L71 40"
        stroke="var(--brand-primary)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="38"
        y="44"
        width="12"
        height="17"
        rx="1.5"
        fill="var(--role-customer-bg)"
        stroke="var(--role-customer-fg)"
        strokeWidth="1.4"
      />
      {/* Booking confirmation mini-card */}
      <rect
        x="62"
        y="24"
        width="42"
        height="34"
        rx="5"
        fill="var(--bg-surface)"
        stroke="var(--role-customer-fg)"
        strokeWidth="1.6"
      />
      <line
        x1="69"
        y1="34"
        x2="95"
        y2="34"
        stroke="var(--brand-primary)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line
        x1="69"
        y1="42"
        x2="87"
        y2="42"
        stroke="var(--fg-muted)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="94" cy="49" r="6" fill="var(--success-bg)" stroke="var(--success-solid)" strokeWidth="1.4" />
      <path
        d="M91.5 49L93.3 50.8L96.8 47.2"
        stroke="var(--success-solid)"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Service Provider Portal role illustration (field dispatch & tools).
 */
export function ProviderPortalIllustration({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 120 76"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-16 w-auto", className)}
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="118"
        height="74"
        rx="8"
        fill="var(--role-provider-bg)"
        stroke="var(--role-provider-border)"
      />
      {/* Tool kit box */}
      <rect
        x="18"
        y="32"
        width="44"
        height="28"
        rx="4"
        fill="var(--bg-surface)"
        stroke="var(--role-provider-fg)"
        strokeWidth="1.75"
      />
      <path
        d="M32 32V27C32 25.3 33.3 24 35 24H45C46.7 24 48 25.3 48 27V32"
        stroke="var(--role-provider-fg)"
        strokeWidth="1.75"
      />
      <line
        x1="18"
        y1="43"
        x2="62"
        y2="43"
        stroke="var(--role-provider-border)"
        strokeWidth="1.5"
      />
      <rect x="36" y="40" width="8" height="6" rx="1.5" fill="var(--accent-secondary)" />
      {/* Route & schedule card */}
      <rect
        x="68"
        y="18"
        width="36"
        height="42"
        rx="5"
        fill="var(--bg-surface)"
        stroke="var(--role-provider-fg)"
        strokeWidth="1.6"
      />
      <circle cx="77" cy="29" r="3" fill="var(--accent-secondary)" />
      <line x1="83" y1="29" x2="97" y2="29" stroke="var(--role-provider-fg)" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="77" y1="33" x2="77" y2="43" stroke="var(--role-provider-border)" strokeWidth="1.4" strokeDasharray="2 2" />
      <circle cx="77" cy="47" r="3" stroke="var(--accent-secondary)" strokeWidth="1.6" fill="var(--bg-surface)" />
      <line x1="83" y1="47" x2="95" y2="47" stroke="var(--fg-muted)" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Admin Portal role illustration (restrained operations grid & governance).
 */
export function AdminPortalIllustration({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 120 76"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-14 w-auto", className)}
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="118"
        height="74"
        rx="8"
        fill="var(--role-admin-bg)"
        stroke="var(--role-admin-border)"
      />
      {/* Operations console frame */}
      <rect
        x="18"
        y="17"
        width="60"
        height="42"
        rx="4"
        fill="var(--bg-surface)"
        stroke="var(--role-admin-fg)"
        strokeWidth="1.6"
      />
      <line x1="18" y1="27" x2="78" y2="27" stroke="var(--role-admin-border)" strokeWidth="1.4" />
      <rect x="24" y="33" width="18" height="20" rx="2" fill="var(--role-admin-bg)" stroke="var(--role-admin-border)" />
      <line x1="48" y1="36" x2="71" y2="36" stroke="var(--role-admin-fg)" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="48" y1="43" x2="67" y2="43" stroke="var(--fg-muted)" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="48" y1="50" x2="62" y2="50" stroke="var(--fg-muted)" strokeWidth="1.5" strokeLinecap="round" />
      {/* Governance shield */}
      <path
        d="M91 23L103 27.5V37.5C103 45.2 97.9 50.8 91 53.5C84.1 50.8 79 45.2 79 37.5V27.5L91 23Z"
        fill="var(--bg-surface)"
        stroke="var(--accent-warm)"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M86.5 38.5L89.6 41.6L95.8 35.2"
        stroke="var(--accent-warm)"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * 4-step How It Works custom architectural illustrations.
 */
export function HowItWorksStepIllustration({
  step,
  className,
}: IllustrationProps & { step: 1 | 2 | 3 | 4 }) {
  return (
    <svg
      viewBox="0 0 88 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-14 w-auto", className)}
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="86"
        height="62"
        rx="8"
        fill="var(--bg-surface)"
        stroke="var(--border-subtle)"
      />
      {step === 1 ? (
        <>
          <rect x="14" y="14" width="38" height="36" rx="4" fill="var(--bg-subtle)" stroke="var(--border-default)" strokeWidth="1.4" />
          <line x1="21" y1="24" x2="43" y2="24" stroke="var(--brand-primary)" strokeWidth="2" strokeLinecap="round" />
          <line x1="21" y1="32" x2="45" y2="32" stroke="var(--fg-muted)" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="21" y1="40" x2="37" y2="40" stroke="var(--fg-muted)" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="62" cy="34" r="11" fill="var(--brand-subtle)" stroke="var(--brand-primary)" strokeWidth="1.75" />
          <path d="M70 42L76 48" stroke="var(--brand-primary)" strokeWidth="2.1" strokeLinecap="round" />
        </>
      ) : null}

      {step === 2 ? (
        <>
          <rect x="15" y="16" width="40" height="34" rx="4" fill="var(--bg-subtle)" stroke="var(--fg-primary)" strokeWidth="1.5" />
          <line x1="15" y1="26" x2="55" y2="26" stroke="var(--border-default)" strokeWidth="1.4" />
          <line x1="25" y1="12" x2="25" y2="19" stroke="var(--brand-primary)" strokeWidth="2" strokeLinecap="round" />
          <line x1="45" y1="12" x2="45" y2="19" stroke="var(--brand-primary)" strokeWidth="2" strokeLinecap="round" />
          <rect x="22" y="32" width="10" height="8" rx="1.5" fill="var(--brand-primary)" />
          <rect x="37" y="32" width="10" height="8" rx="1.5" fill="var(--bg-surface)" stroke="var(--border-default)" />
          <circle cx="64" cy="40" r="11" fill="var(--bg-surface)" stroke="var(--accent-secondary)" strokeWidth="1.75" />
          <path d="M64 34V40L68 42.5" stroke="var(--accent-secondary)" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : null}

      {step === 3 ? (
        <>
          <circle cx="24" cy="34" r="10" fill="var(--brand-subtle)" stroke="var(--brand-primary)" strokeWidth="1.6" />
          <path d="M20 34H28M24 30V38" stroke="var(--brand-primary)" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M35 34H53" stroke="var(--brand-primary)" strokeWidth="1.75" strokeDasharray="3 3" />
          <circle cx="64" cy="27" r="7" fill="var(--accent-secondary-subtle)" stroke="var(--accent-secondary)" strokeWidth="1.6" />
          <path d="M52 47C52 40.8 57.4 37 64 37C70.6 37 76 40.8 76 47" stroke="var(--accent-secondary)" strokeWidth="1.75" strokeLinecap="round" />
        </>
      ) : null}

      {step === 4 ? (
        <>
          <path d="M20 33L44 16L68 33V50H20V33Z" fill="var(--bg-subtle)" stroke="var(--fg-primary)" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="44" cy="36" r="10" fill="var(--success-bg)" stroke="var(--success-solid)" strokeWidth="1.75" />
          <path d="M39.5 36L42.8 39.2L49 32.8" stroke="var(--success-solid)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : null}
    </svg>
  );
}

/**
 * Small architectural benefit spot illustration.
 */
export function BenefitSpotIllustration({
  variant,
  className,
}: IllustrationProps & {
  variant: "discovery" | "booking" | "sylhet" | "clarity" | "updates" | "support";
}) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-10 w-10 shrink-0", className)}
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="42"
        height="42"
        rx="8"
        fill="var(--bg-subtle)"
        stroke="var(--border-subtle)"
      />
      {variant === "discovery" ? (
        <>
          <circle cx="20" cy="20" r="7.5" stroke="var(--brand-primary)" strokeWidth="1.8" fill="var(--brand-subtle)" />
          <path d="M25.5 25.5L31 31" stroke="var(--brand-primary)" strokeWidth="2" strokeLinecap="round" />
        </>
      ) : null}
      {variant === "booking" ? (
        <>
          <rect x="12" y="13" width="20" height="19" rx="3" fill="var(--bg-surface)" stroke="var(--brand-primary)" strokeWidth="1.6" />
          <line x1="12" y1="19" x2="32" y2="19" stroke="var(--brand-border)" strokeWidth="1.4" />
          <path d="M18 25.5L20.8 28L26.5 22.5" stroke="var(--success-solid)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : null}
      {variant === "sylhet" ? (
        <>
          <path
            d="M22 10C16.8 10 13 13.8 13 18.8C13 24.8 20.9 32.3 21.4 32.8C21.75 33.1 22.25 33.1 22.6 32.8C23.1 32.3 31 24.8 31 18.8C31 13.8 27.2 10 22 10Z"
            fill="var(--accent-secondary-subtle)"
            stroke="var(--accent-secondary)"
            strokeWidth="1.75"
          />
          <circle cx="22" cy="18.6" r="3.2" fill="var(--accent-secondary)" />
        </>
      ) : null}
      {variant === "clarity" ? (
        <>
          <rect x="13" y="11" width="18" height="22" rx="2.5" fill="var(--bg-surface)" stroke="var(--fg-primary)" strokeWidth="1.6" />
          <line x1="17" y1="17" x2="27" y2="17" stroke="var(--brand-primary)" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="17" y1="22" x2="27" y2="22" stroke="var(--fg-muted)" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="17" y1="27" x2="23" y2="27" stroke="var(--fg-muted)" strokeWidth="1.5" strokeLinecap="round" />
        </>
      ) : null}
      {variant === "updates" ? (
        <>
          <path d="M22 12C17.5 12 14.5 15.2 14.5 19.5V25L12 28H32L29.5 25V19.5C29.5 15.2 26.5 12 22 12Z" fill="var(--accent-warm-subtle)" stroke="var(--accent-warm)" strokeWidth="1.65" strokeLinejoin="round" />
          <path d="M19.5 31C20.2 32.2 21 32.8 22 32.8C23 32.8 23.8 32.2 24.5 31" stroke="var(--accent-warm)" strokeWidth="1.65" strokeLinecap="round" />
        </>
      ) : null}
      {variant === "support" ? (
        <>
          <path d="M13 15C13 13.3 14.3 12 16 12H28C29.7 12 31 13.3 31 15V24C31 25.7 29.7 27 28 27H20L15 31.5V27H16C14.3 27 13 25.7 13 24V15Z" fill="var(--brand-subtle)" stroke="var(--brand-primary)" strokeWidth="1.65" strokeLinejoin="round" />
          <line x1="18" y1="18.5" x2="26" y2="18.5" stroke="var(--brand-primary)" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="18" y1="22.5" x2="23.5" y2="22.5" stroke="var(--brand-primary)" strokeWidth="1.5" strokeLinecap="round" />
        </>
      ) : null}
    </svg>
  );
}

/**
 * Editorial coordination diagram for the Platform Overview section:
 * Homeowner Request <-> Nearfix Sylhet Desk <-> Skilled Provider Visit.
 */
export function PlatformOverviewIllustration({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 420 168"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-auto w-full", className)}
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="418"
        height="166"
        rx="10"
        fill="var(--bg-subtle)"
        stroke="var(--border-subtle)"
      />
      {/* Connecting dotted architectural rail */}
      <path
        d="M114 84H168M252 84H306"
        stroke="var(--brand-primary)"
        strokeWidth="1.75"
        strokeDasharray="4 4"
        strokeLinecap="round"
      />
      <path
        d="M162 79L169 84L162 89M300 79L307 84L300 89"
        stroke="var(--brand-primary)"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Node 1: Sylhet Home */}
      <g>
        <rect
          x="24"
          y="42"
          width="90"
          height="84"
          rx="8"
          fill="var(--bg-surface)"
          stroke="var(--border-default)"
        />
        <path
          d="M46 78L69 60L92 78V104H46V78Z"
          fill="var(--brand-subtle)"
          stroke="var(--brand-primary)"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <rect
          x="63"
          y="85"
          width="12"
          height="19"
          rx="1.5"
          fill="var(--bg-surface)"
          stroke="var(--fg-primary)"
          strokeWidth="1.4"
        />
        <circle cx="88" cy="56" r="5" fill="var(--accent-warm)" />
      </g>

      {/* Node 2: Nearfix Sylhet Coordination */}
      <g>
        <rect
          x="168"
          y="34"
          width="84"
          height="100"
          rx="10"
          fill="var(--bg-surface)"
          stroke="var(--brand-primary)"
          strokeWidth="1.75"
        />
        <circle
          cx="210"
          cy="66"
          r="15"
          fill="var(--brand-subtle)"
          stroke="var(--brand-primary)"
          strokeWidth="1.6"
        />
        <path
          d="M204 66L208.5 70.5L217 61.5"
          stroke="var(--brand-primary)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="186"
          y1="96"
          x2="234"
          y2="96"
          stroke="var(--fg-primary)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <line
          x1="194"
          y1="108"
          x2="226"
          y2="108"
          stroke="var(--fg-muted)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </g>

      {/* Node 3: Skilled Provider */}
      <g>
        <rect
          x="306"
          y="42"
          width="90"
          height="84"
          rx="8"
          fill="var(--bg-surface)"
          stroke="var(--border-default)"
        />
        <circle
          cx="351"
          cy="66"
          r="10"
          fill="var(--accent-secondary-subtle)"
          stroke="var(--accent-secondary)"
          strokeWidth="1.6"
        />
        <path
          d="M333 104C333 92 340 86 351 86C362 86 369 92 369 104"
          fill="var(--accent-secondary-subtle)"
          stroke="var(--accent-secondary)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <rect
          x="364"
          y="88"
          width="18"
          height="14"
          rx="2.5"
          fill="var(--accent-warm-subtle)"
          stroke="var(--accent-warm)"
          strokeWidth="1.4"
        />
      </g>
    </svg>
  );
}

/**
 * Custom editorial illustration for the Nearfix Help & Support page.
 * Depicts calm human coordination in Sylhet: support coordinator, phone/message care, and home roofline.
 */
export function CustomerSupportIllustration({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 380 230"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-auto w-full", className)}
      aria-hidden="true"
    >
      {/* Warm architectural backdrop */}
      <rect
        x="1"
        y="1"
        width="378"
        height="228"
        rx="12"
        fill="var(--bg-subtle)"
        stroke="var(--border-subtle)"
      />

      {/* Subtle architectural baseline & soft horizon */}
      <path
        d="M20 184C92 172 162 192 238 180C292 172 332 178 360 182"
        stroke="var(--border-default)"
        strokeWidth="1.25"
        strokeDasharray="4 4"
      />
      <line
        x1="28"
        y1="194"
        x2="352"
        y2="194"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Left: Sylhet Home & Service Note */}
      <g transform="translate(34 86)">
        <path
          d="M12 44L56 12L100 44V108H12V44Z"
          fill="var(--bg-surface)"
          stroke="var(--fg-primary)"
          strokeWidth="1.65"
          strokeLinejoin="round"
        />
        <path
          d="M4 48L56 9L108 48"
          stroke="var(--brand-primary)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Sunlit window */}
        <rect
          x="26"
          y="54"
          width="26"
          height="22"
          rx="3"
          fill="var(--brand-subtle)"
          stroke="var(--brand-primary)"
          strokeWidth="1.4"
        />
        <line
          x1="39"
          y1="54"
          x2="39"
          y2="76"
          stroke="var(--brand-primary)"
          strokeWidth="1.2"
        />
        <line
          x1="26"
          y1="65"
          x2="52"
          y2="65"
          stroke="var(--brand-primary)"
          strokeWidth="1.2"
        />
        {/* Home door */}
        <rect
          x="64"
          y="64"
          width="24"
          height="44"
          rx="2"
          fill="var(--accent-warm-subtle)"
          stroke="var(--fg-primary)"
          strokeWidth="1.5"
        />
        <circle cx="82" cy="86" r="1.75" fill="var(--accent-warm)" />
      </g>

      {/* Connecting message arc between home and support coordinator */}
      <path
        d="M124 88C152 54 198 46 234 62"
        stroke="var(--brand-primary)"
        strokeWidth="1.65"
        strokeDasharray="4 4"
        strokeLinecap="round"
      />

      {/* Floating dialogue card above center */}
      <g transform="translate(136 28)">
        <rect
          x="0"
          y="0"
          width="104"
          height="52"
          rx="8"
          fill="var(--bg-surface)"
          stroke="var(--brand-primary)"
          strokeWidth="1.6"
        />
        <path
          d="M24 52L18 62L36 52"
          fill="var(--bg-surface)"
          stroke="var(--brand-primary)"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <line
          x1="14"
          y1="18"
          x2="66"
          y2="18"
          stroke="var(--brand-primary)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="14"
          y1="29"
          x2="86"
          y2="29"
          stroke="var(--fg-muted)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <line
          x1="14"
          y1="38"
          x2="58"
          y2="38"
          stroke="var(--fg-muted)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle
          cx="86"
          cy="18"
          r="6.5"
          fill="var(--success-bg)"
          stroke="var(--success-solid)"
          strokeWidth="1.4"
        />
        <path
          d="M83.3 18L85.3 20L89 16"
          stroke="var(--success-solid)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Right: Friendly Support Coordinator at Desk */}
      <g transform="translate(212 72)">
        {/* Desk surface */}
        <rect
          x="8"
          y="96"
          width="124"
          height="26"
          rx="4"
          fill="var(--bg-surface)"
          stroke="var(--border-strong)"
          strokeWidth="1.5"
        />

        {/* Coordinator figure */}
        <circle
          cx="70"
          cy="34"
          r="15"
          fill="var(--bg-surface)"
          stroke="var(--fg-primary)"
          strokeWidth="1.75"
        />
        {/* Headset arc & mic */}
        <path
          d="M53 33C53 22 60.5 15 70 15C79.5 15 87 22 87 33"
          stroke="var(--brand-primary)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <rect
          x="50"
          y="29"
          width="5"
          height="10"
          rx="2.5"
          fill="var(--brand-primary)"
        />
        <rect
          x="85"
          y="29"
          width="5"
          height="10"
          rx="2.5"
          fill="var(--brand-primary)"
        />
        <path
          d="M86 38C84 44 79 46 73 46"
          stroke="var(--brand-primary)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {/* Calm smile */}
        <path
          d="M65.5 38.5C67.5 40.5 72.5 40.5 74.5 38.5"
          stroke="var(--fg-primary)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Shoulders / attire */}
        <path
          d="M42 78C42 62 53 54 70 54C87 54 98 62 98 78V96H42V78Z"
          fill="var(--brand-subtle)"
          stroke="var(--fg-primary)"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M63 54.5L70 62L77 54.5"
          stroke="var(--brand-primary)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Open desk notebook / call log */}
        <rect
          x="22"
          y="78"
          width="36"
          height="24"
          rx="3"
          fill="var(--bg-surface)"
          stroke="var(--accent-secondary)"
          strokeWidth="1.5"
        />
        <line
          x1="28"
          y1="86"
          x2="51"
          y2="86"
          stroke="var(--accent-secondary)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <line
          x1="28"
          y1="93"
          x2="45"
          y2="93"
          stroke="var(--fg-muted)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* Phone handset icon badge beside coordinator */}
        <g transform="translate(102 64)">
          <rect
            x="0"
            y="0"
            width="28"
            height="28"
            rx="7"
            fill="var(--accent-warm-subtle)"
            stroke="var(--accent-warm)"
            strokeWidth="1.5"
          />
          <path
            d="M10.5 9.5C10.5 14.8 14.7 19 20 19L21 17.5L18.2 15.8L17 17C15 16.2 13.3 14.5 12.5 12.5L13.7 11.3L12 8.5L10.5 9.5Z"
            stroke="var(--accent-warm)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </g>
      </g>
    </svg>
  );
}
