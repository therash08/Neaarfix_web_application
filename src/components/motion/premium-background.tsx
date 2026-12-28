"use client";

import * as React from "react";
import { useTheme } from "@/components/theme/theme-provider";
import { cn } from "@/lib/cn";
import {
  canUseWebGLBackground,
  isDataSaverEnabled,
  prefersReducedMotion,
} from "@/lib/motion/capabilities";
import { ShaderGradientCanvas } from "./shader-gradient-canvas";

export interface PremiumBackgroundProps {
  className?: string;
}

/**
 * Extremely subtle, neutral ShaderGradient-inspired background scoped strictly
 * to the homepage hero container.
 *
 * - Light Mode palette: #FFFFFF, #F8F8FA, #F2EEFF, #F5F5F5
 * - Dark Mode palette: #121212, #191919, #211E29
 * - Renders an instant zero-JS CSS mesh fallback for SSR, mobile, reduced-motion,
 *   data-saver, low-end devices, or WebGL-unavailable environments.
 * - Mounts at most ONE lightweight Three.js shader canvas on capable desktops and
 *   automatically pauses rendering when scrolled outside the viewport.
 */
export function PremiumBackground({ className }: PremiumBackgroundProps) {
  const { resolvedTheme } = useTheme();
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const [useWebGL, setUseWebGL] = React.useState(false);
  const [inView, setInView] = React.useState(true);
  const [allowCssDrift, setAllowCssDrift] = React.useState(false);

  React.useEffect(() => {
    const sync = () => {
      const reduced = prefersReducedMotion();
      const saveData = isDataSaverEnabled();
      setAllowCssDrift(!reduced && !saveData);
      setUseWebGL(canUseWebGLBackground());
    };
    sync();
    window.addEventListener("resize", sync, { passive: true });
    return () => window.removeEventListener("resize", sync);
  }, []);

  // Pause rendering whenever the hero leaves the viewport
  React.useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        setInView(visible);
      },
      { threshold: 0.01 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      data-bg-mode={useWebGL ? "webgl" : "css-fallback"}
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden select-none",
        className,
      )}
    >
      {/* Lightweight CSS neutral gradient layer (always present as instant SSR & fallback) */}
      <div
        className={cn(
          "nf-hero-ambient-mesh absolute inset-0",
          allowCssDrift && inView && !useWebGL && "nf-hero-ambient-animate",
        )}
      />

      {/* Optional single WebGL GLSL shader on capable desktop hardware */}
      {useWebGL ? (
        <ShaderGradientCanvas theme={resolvedTheme} paused={!inView} />
      ) : null}

      {/* Soft bottom fade to exact page canvas so hero transitions seamlessly */}
      <div
        className="absolute inset-x-0 bottom-0 h-20"
        style={{
          background:
            "linear-gradient(to bottom, transparent, var(--bg-canvas))",
        }}
      />
    </div>
  );
}
