"use client";

import * as React from "react";

export const WELCOME_SPLASH_SESSION_KEY = "nearfix-welcome-splash-seen";
export const WELCOME_SPLASH_REVEAL_EVENT = "nearfix:splash-reveal";

/**
 * Phase 5.1 Non-Blocking WelcomeSplash.
 * Immediately marks the session as revealed without obscuring the homepage hero
 * or delaying service discovery. Preserves exported constants for compatibility.
 */
export function WelcomeSplash() {
  React.useEffect(() => {
    try {
      window.sessionStorage.setItem(WELCOME_SPLASH_SESSION_KEY, "1");
    } catch {
      // Ignore storage error
    }
    try {
      window.dispatchEvent(new CustomEvent(WELCOME_SPLASH_REVEAL_EVENT));
    } catch {
      // Ignore if CustomEvent unavailable
    }
  }, []);

  return null;
}
