"use client";

import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";
import {
  getInteractive3DCapability,
  type Interactive3DCapability,
} from "@/lib/motion/capabilities";

interface ThreeErrorBoundaryState {
  hasError: boolean;
}

class ThreeErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  ThreeErrorBoundaryState
> {
  state: ThreeErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ThreeErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export interface ThreeSceneBoundaryProps {
  /** Lazy-loaded R3F / Three.js / Spline scene rendered only when capable and in view. */
  children: React.ReactNode;
  /** High-resolution static photograph rendered when WebGL is unavailable, reduced-motion is set, or before scroll. */
  fallbackImageSrc: string;
  fallbackImageAlt: string;
  className?: string;
  /** Optional custom fallback overlay or interactive 2D hotspot view. */
  fallbackOverlay?: React.ReactNode;
  onCapabilityDetected?: (info: Interactive3DCapability) => void;
}

/**
 * Reusable lazy-loading, capability-checked boundary preparing NearFix for
 * the future interactive 3D Living Room (React Three Fiber + Drei + Three.js).
 *
 * Verified compatibility (package.json):
 * - three ^0.188.0
 * - @react-three/fiber ^9.8.2 (React 19 compatible)
 * - @react-three/drei ^10.7.9
 */
export function ThreeSceneBoundary({
  children,
  fallbackImageSrc,
  fallbackImageAlt,
  className,
  fallbackOverlay,
  onCapabilityDetected,
}: ThreeSceneBoundaryProps) {
  const hostRef = React.useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = React.useState(false);
  const [capability, setCapability] =
    React.useState<Interactive3DCapability | null>(null);

  React.useEffect(() => {
    const detected = getInteractive3DCapability();
    setCapability(detected);
    onCapabilityDetected?.(detected);
  }, [onCapabilityDetected]);

  React.useEffect(() => {
    const node = hostRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const staticFallback = (
    <div className="relative h-full w-full overflow-hidden bg-subtle">
      <Image
        src={fallbackImageSrc}
        alt={fallbackImageAlt}
        fill
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="object-cover"
      />
      {fallbackOverlay}
    </div>
  );

  const shouldMount3D = Boolean(inView && capability?.canRender3D);

  return (
    <div
      ref={hostRef}
      data-3d-state={
        shouldMount3D
          ? "ready"
          : (capability?.fallbackReason ?? "awaiting-viewport")
      }
      className={cn("relative overflow-hidden rounded-[12px]", className)}
    >
      {shouldMount3D ? (
        <ThreeErrorBoundary fallback={staticFallback}>
          <React.Suspense fallback={staticFallback}>{children}</React.Suspense>
        </ThreeErrorBoundary>
      ) : (
        staticFallback
      )}
    </div>
  );
}
