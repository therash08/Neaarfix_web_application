/**
 * NearFix Phase 5.1A — Centralized Motion Duration & Easing Tokens.
 *
 * Calibrated timing bands:
 * - Micro interactions: 150–250ms
 * - Card interactions: 200–350ms
 * - Section reveals: 400–650ms
 * - Hero entrance: 500–800ms
 */

export const MOTION_DURATION = {
  /** Micro interactions: buttons, toggles, nav indicators (180ms) */
  micro: 0.18,
  /** Dropdowns, search suggestions, drawers (220ms) */
  ui: 0.22,
  /** Card hover, image zoom, icon play-once (280ms) */
  card: 0.28,
  /** Scroll-triggered section reveals (500ms) */
  reveal: 0.5,
  /** Hero entrance choreography (600ms) */
  hero: 0.6,
  /** Stagger interval between sibling elements (55ms) */
  stagger: 0.055,
} as const;

export const MOTION_EASE = {
  /** Primary smooth deceleration curve */
  out: [0.22, 1, 0.36, 1] as const,
  /** Standard symmetrical UI curve */
  standard: [0.4, 0, 0.2, 1] as const,
  /** Gentle tactile spring for active indicator pills */
  springIndicator: {
    type: "spring" as const,
    stiffness: 420,
    damping: 34,
    mass: 0.7,
  },
} as const;

export const GSAP_EASE = {
  out: "power3.out",
  subtle: "power2.out",
} as const;
