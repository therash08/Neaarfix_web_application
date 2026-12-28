/**
 * Client-side hardware, WebGL, reduced-motion, and data-saving capability checks.
 * All helpers are SSR-safe and release temporary WebGL probe contexts immediately.
 */

export interface WebGLSupportInfo {
  supported: boolean;
  webgl2: boolean;
}

export interface Interactive3DCapability {
  canRender3D: boolean;
  webglSupported: boolean;
  webgl2: boolean;
  reducedMotion: boolean;
  dataSaver: boolean;
  lowEndDevice: boolean;
  fallbackReason: string | null;
}

interface NavigatorConnectionLike {
  saveData?: boolean;
  effectiveType?: string;
}

type NavigatorWithExtras = Navigator & {
  connection?: NavigatorConnectionLike;
  deviceMemory?: number;
};

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isDataSaverEnabled(): boolean {
  if (typeof navigator === "undefined") return false;
  const conn = (navigator as NavigatorWithExtras).connection;
  if (!conn) return false;
  return (
    Boolean(conn.saveData) ||
    conn.effectiveType === "slow-2g" ||
    conn.effectiveType === "2g"
  );
}

export function isCoarsePointerDevice(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(pointer: coarse)").matches;
}

export function isLowEndDevice(): boolean {
  if (typeof navigator === "undefined") return false;
  const nav = navigator as NavigatorWithExtras;
  const cores = typeof nav.hardwareConcurrency === "number" ? nav.hardwareConcurrency : 8;
  const memory = typeof nav.deviceMemory === "number" ? nav.deviceMemory : 8;
  return cores <= 4 || memory <= 4;
}

let cachedWebGL: WebGLSupportInfo | null = null;

export function detectWebGLSupport(): WebGLSupportInfo {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return { supported: false, webgl2: false };
  }
  if (cachedWebGL) return cachedWebGL;

  try {
    const canvas = document.createElement("canvas");
    const gl2 = canvas.getContext("webgl2", {
      powerPreference: "low-power",
      failIfMajorPerformanceCaveat: true,
    });
    if (gl2) {
      const loseExt = gl2.getExtension("WEBGL_lose_context");
      loseExt?.loseContext();
      cachedWebGL = { supported: true, webgl2: true };
      return cachedWebGL;
    }

    const gl1 =
      canvas.getContext("webgl", {
        powerPreference: "low-power",
        failIfMajorPerformanceCaveat: true,
      }) ||
      canvas.getContext("experimental-webgl");

    if (gl1 && "getExtension" in gl1) {
      const loseExt = (gl1 as WebGLRenderingContext).getExtension("WEBGL_lose_context");
      loseExt?.loseContext();
      cachedWebGL = { supported: true, webgl2: false };
      return cachedWebGL;
    }
  } catch {
    // WebGL unavailable or blocked by browser policy
  }

  cachedWebGL = { supported: false, webgl2: false };
  return cachedWebGL;
}

/**
 * Determines whether the lightweight desktop WebGL hero shader background
 * should mount, or gracefully fall back to the pure CSS aura.
 */
export function canUseWebGLBackground(): boolean {
  if (typeof window === "undefined") return false;
  if (window.innerWidth < 1024) return false;
  if (prefersReducedMotion()) return false;
  if (isDataSaverEnabled()) return false;
  if (isCoarsePointerDevice()) return false;
  if (isLowEndDevice()) return false;
  return detectWebGLSupport().supported;
}

/**
 * Capability profile for the upcoming interactive 3D Living Room experience.
 */
export function getInteractive3DCapability(): Interactive3DCapability {
  const reducedMotion = prefersReducedMotion();
  const dataSaver = isDataSaverEnabled();
  const lowEndDevice = isLowEndDevice();
  const gl = detectWebGLSupport();

  let fallbackReason: string | null = null;
  if (!gl.supported) fallbackReason = "webgl-unavailable";
  else if (reducedMotion) fallbackReason = "prefers-reduced-motion";
  else if (dataSaver) fallbackReason = "data-saver-enabled";
  else if (lowEndDevice) fallbackReason = "low-end-device";

  return {
    canRender3D: fallbackReason === null,
    webglSupported: gl.supported,
    webgl2: gl.webgl2,
    reducedMotion,
    dataSaver,
    lowEndDevice,
    fallbackReason,
  };
}
