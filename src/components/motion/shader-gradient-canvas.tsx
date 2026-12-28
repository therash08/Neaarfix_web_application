"use client";

import * as React from "react";

export interface ShaderGradientCanvasProps {
  theme: "light" | "dark";
  paused: boolean;
}

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  uniform vec3 uColorD;

  void main() {
    vec2 uv = vUv;
    float t = uTime * 0.12;

    float wave1 = sin(uv.x * 2.0 + t) * cos(uv.y * 1.6 - t * 0.65);
    float wave2 = cos((uv.x - uv.y) * 2.2 + t * 0.5);

    float m1 = smoothstep(-0.75, 0.9, wave1) * 0.45;
    float m2 = smoothstep(-0.55, 0.95, wave2) * 0.30;

    // Whisper-subtle soft lavender tint in upper-right quadrant only
    float radial = smoothstep(0.95, 0.12, distance(uv, vec2(0.76, 0.80)));

    vec3 base = mix(uColorA, uColorB, m1);
    base = mix(base, uColorD, m2 * 0.45);
    vec3 finalColor = mix(base, uColorC, radial * (0.28 + 0.08 * sin(t)));

    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

type RgbTuple = readonly [number, number, number];

/**
 * Exact sRGB channel tuples (0..1) so ShaderMaterial outputs exact CSS hex values
 * without Three.js linear-color darkening.
 * Light Mode: #FFFFFF, #F8F8FA, #F2EEFF, #F5F5F5
 * Dark Mode:  #121212, #191919, #211E29, #17171B
 */
const LIGHT_RGB: Record<"a" | "b" | "c" | "d", RgbTuple> = {
  a: [255 / 255, 255 / 255, 255 / 255], // #FFFFFF
  b: [248 / 255, 248 / 255, 250 / 255], // #F8F8FA
  c: [242 / 255, 238 / 255, 255 / 255], // #F2EEFF
  d: [245 / 255, 245 / 255, 245 / 255], // #F5F5F5
};

const DARK_RGB: Record<"a" | "b" | "c" | "d", RgbTuple> = {
  a: [18 / 255, 18 / 255, 18 / 255], // #121212
  b: [25 / 255, 25 / 255, 25 / 255], // #191919
  c: [33 / 255, 30 / 255, 41 / 255], // #211E29
  d: [23 / 255, 23 / 255, 27 / 255], // #17171B
};

/**
 * Single ultra-lightweight Three.js GLSL shader plane rendered ONLY inside
 * the homepage hero on capable desktop devices.
 *
 * - Outputs exact sRGB palette values for zero seam against #FFFFFF / #121212.
 * - Pauses requestAnimationFrame when offscreen or tab is hidden.
 * - Properly disposes geometry, material, and WebGL renderer on unmount.
 */
export function ShaderGradientCanvas({
  theme,
  paused,
}: ShaderGradientCanvasProps) {
  const hostRef = React.useRef<HTMLDivElement | null>(null);
  const pausedRef = React.useRef(paused);
  const themeRef = React.useRef(theme);
  const uniformsRef = React.useRef<{
    uColorA: { value: { set: (x: number, y: number, z: number) => void } };
    uColorB: { value: { set: (x: number, y: number, z: number) => void } };
    uColorC: { value: { set: (x: number, y: number, z: number) => void } };
    uColorD: { value: { set: (x: number, y: number, z: number) => void } };
  } | null>(null);

  pausedRef.current = paused;
  themeRef.current = theme;

  React.useEffect(() => {
    const uniforms = uniformsRef.current;
    if (!uniforms) return;
    const p = theme === "dark" ? DARK_RGB : LIGHT_RGB;
    uniforms.uColorA.value.set(p.a[0], p.a[1], p.a[2]);
    uniforms.uColorB.value.set(p.b[0], p.b[1], p.b[2]);
    uniforms.uColorC.value.set(p.c[0], p.c[1], p.c[2]);
    uniforms.uColorD.value.set(p.d[0], p.d[1], p.d[2]);
  }, [theme]);

  React.useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let disposed = false;
    let rafId = 0;
    let cleanupFn: (() => void) | null = null;

    import("three")
      .then((THREE) => {
        if (disposed || !hostRef.current) return;

        const width = Math.max(host.clientWidth, 320);
        const height = Math.max(host.clientHeight, 240);

        const renderer = new THREE.WebGLRenderer({
          antialias: false,
          alpha: true,
          powerPreference: "low-power",
          depth: false,
          stencil: false,
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setSize(width, height, false);
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        renderer.domElement.style.display = "block";
        host.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

        const p = themeRef.current === "dark" ? DARK_RGB : LIGHT_RGB;
        const uniforms = {
          uTime: { value: 0 },
          uColorA: { value: new THREE.Vector3(p.a[0], p.a[1], p.a[2]) },
          uColorB: { value: new THREE.Vector3(p.b[0], p.b[1], p.b[2]) },
          uColorC: { value: new THREE.Vector3(p.c[0], p.c[1], p.c[2]) },
          uColorD: { value: new THREE.Vector3(p.d[0], p.d[1], p.d[2]) },
        };
        uniformsRef.current = uniforms;

        const geometry = new THREE.PlaneGeometry(2, 2);
        const material = new THREE.ShaderMaterial({
          vertexShader: VERTEX_SHADER,
          fragmentShader: FRAGMENT_SHADER,
          uniforms,
          depthWrite: false,
          depthTest: false,
        });
        const mesh = new THREE.Mesh(geometry, material);
        scene.add(mesh);

        const handleResize = () => {
          if (!hostRef.current) return;
          const w = Math.max(hostRef.current.clientWidth, 320);
          const h = Math.max(hostRef.current.clientHeight, 240);
          renderer.setSize(w, h, false);
        };
        window.addEventListener("resize", handleResize, { passive: true });

        let lastTime = performance.now();
        const renderFrame = (now: number) => {
          if (disposed) return;
          const dt = Math.min((now - lastTime) / 1000, 0.1);
          lastTime = now;
          if (!pausedRef.current && !document.hidden) {
            uniforms.uTime.value += dt;
            renderer.render(scene, camera);
          }
          rafId = window.requestAnimationFrame(renderFrame);
        };

        renderer.render(scene, camera);
        rafId = window.requestAnimationFrame(renderFrame);

        cleanupFn = () => {
          window.removeEventListener("resize", handleResize);
          if (rafId) window.cancelAnimationFrame(rafId);
          geometry.dispose();
          material.dispose();
          renderer.dispose();
          if (renderer.domElement.parentNode === host) {
            host.removeChild(renderer.domElement);
          }
          uniformsRef.current = null;
        };
      })
      .catch(() => {
        // Silent fallback to CSS layer underneath
      });

    return () => {
      disposed = true;
      cleanupFn?.();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      data-testid="hero-shader-canvas"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
