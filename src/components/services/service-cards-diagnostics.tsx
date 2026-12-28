"use client";

import * as React from "react";
import { Check, Copy, RefreshCw } from "lucide-react";
import { getPublicBuildInfo } from "@/config/release";

export interface ServiceCardsDiagnosticsProps {
  layoutMode: "grid" | "list";
  renderedCount: number;
}

interface DiagnosticsSnapshot {
  version: string;
  phase: string;
  shortCommitSha: string;
  viewportWidth: number;
  viewportHeight: number;
  layoutMode: "grid" | "list";
  renderedCount: number;
  gridColumns: number;
  gridGap: string;
  cardHeightPx: number;
  imageHeightPx: number;
  bodyHeightPx: number;
  titleExists: boolean;
  descriptionExists: boolean;
  priceExists: boolean;
  actionExists: boolean;
  bodyDisplay: string;
  bodyOpacity: string;
  bodyVisibility: string;
  bodyContentVisibility: string;
  bodyTransform: string;
  bodyColor: string;
  bodyBackgroundColor: string;
  cardBackgroundColor: string;
  topElementAtBodyCenter: string;
  swControlled: boolean;
  cssModuleActive: boolean;
}

function measureDiagnostics(
  layoutMode: "grid" | "list",
  renderedCount: number,
): DiagnosticsSnapshot {
  const build = getPublicBuildInfo();
  const grid = document.querySelector<HTMLElement>("[data-nf-service-grid]");
  const card = grid?.querySelector<HTMLElement>("[data-nf-service-card]") ?? null;
  const img = card?.querySelector<HTMLElement>("[data-nf-service-image]") ?? null;
  const body = card?.querySelector<HTMLElement>("[data-nf-service-body]") ?? null;
  const title = card?.querySelector<HTMLElement>("[data-nf-service-title]") ?? null;
  const desc =
    card?.querySelector<HTMLElement>("[data-nf-service-description]") ?? null;
  const price = card?.querySelector<HTMLElement>("[data-nf-service-price]") ?? null;
  const action =
    card?.querySelector<HTMLElement>("[data-nf-service-action]") ?? null;

  const hasVisibleRect = (el: HTMLElement | null) => {
    if (!el) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };

  let gridColumns = 0;
  let gridGap = "n/a";
  if (grid) {
    const gcs = getComputedStyle(grid);
    gridGap = gcs.gap || gcs.rowGap || "0px";
    if (layoutMode === "list") {
      gridColumns = 1;
    } else if (gcs.gridTemplateColumns && gcs.gridTemplateColumns !== "none") {
      gridColumns = gcs.gridTemplateColumns
        .trim()
        .split(/\s+/)
        .filter(Boolean).length;
    }
  }

  const bcs = body ? getComputedStyle(body) : null;
  const ccs = card ? getComputedStyle(card) : null;

  let topElementAtBodyCenter = "none";
  if (body) {
    const br = body.getBoundingClientRect();
    if (br.width > 0 && br.height > 0) {
      const cx = br.left + br.width / 2;
      const cy = br.top + br.height / 2;
      if (
        cx < 0 ||
        cy < 0 ||
        cx >= window.innerWidth ||
        cy >= window.innerHeight
      ) {
        topElementAtBodyCenter = "off-screen (click Re-measure in view)";
      } else {
        const hit = document.elementsFromPoint(cx, cy)[0] as
          | HTMLElement
          | undefined;
        if (hit) {
          const nfAttr = Array.from(hit.attributes).find((a) =>
            a.name.startsWith("data-nf-"),
          )?.name;
          topElementAtBodyCenter = nfAttr
            ? `${hit.tagName.toLowerCase()}[${nfAttr}]`
            : hit.tagName.toLowerCase();
        }
      }
    }
  }

  const gridClass = grid ? String(grid.className || "") : "";
  const cardClass = card ? String(card.className || "") : "";
  const cssModuleActive = Boolean(
    cardClass.includes("serviceCard") &&
      (gridClass.includes("serviceGrid") || gridClass.includes("serviceList")) &&
      bcs?.display === "block",
  );

  return {
    version: build.version,
    phase: build.phase,
    shortCommitSha: build.shortCommitSha,
    viewportWidth: window.innerWidth,
    viewportHeight: window.innerHeight,
    layoutMode,
    renderedCount,
    gridColumns,
    gridGap,
    cardHeightPx: card ? Math.round(card.getBoundingClientRect().height) : 0,
    imageHeightPx: img ? Math.round(img.getBoundingClientRect().height) : 0,
    bodyHeightPx: body ? Math.round(body.getBoundingClientRect().height) : 0,
    titleExists: hasVisibleRect(title),
    descriptionExists: hasVisibleRect(desc),
    priceExists: hasVisibleRect(price),
    actionExists: hasVisibleRect(action),
    bodyDisplay: bcs?.display ?? "n/a",
    bodyOpacity: bcs?.opacity ?? "n/a",
    bodyVisibility: bcs?.visibility ?? "n/a",
    bodyContentVisibility: bcs?.contentVisibility ?? "n/a",
    bodyTransform: bcs?.transform ?? "n/a",
    bodyColor: bcs?.color ?? "n/a",
    bodyBackgroundColor: bcs?.backgroundColor ?? "n/a",
    cardBackgroundColor: ccs?.backgroundColor ?? "n/a",
    topElementAtBodyCenter,
    swControlled:
      typeof navigator !== "undefined" &&
      Boolean(navigator.serviceWorker?.controller),
    cssModuleActive,
  };
}

/**
 * Opt-in read-only diagnostic panel shown ONLY on /services?debugCards=1.
 * Exposes solely public build info and layout metrics — never cookies, tokens,
 * storage contents, personal data, or query values.
 */
export function ServiceCardsDiagnostics({
  layoutMode,
  renderedCount,
}: ServiceCardsDiagnosticsProps) {
  const [snapshot, setSnapshot] = React.useState<DiagnosticsSnapshot | null>(
    null,
  );
  const [copied, setCopied] = React.useState(false);

  const runMeasure = React.useCallback(() => {
    setSnapshot(measureDiagnostics(layoutMode, renderedCount));
  }, [layoutMode, renderedCount]);

  React.useEffect(() => {
    const raf = window.requestAnimationFrame(runMeasure);
    const t = window.setTimeout(runMeasure, 260);
    window.addEventListener("resize", runMeasure);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(t);
      window.removeEventListener("resize", runMeasure);
    };
  }, [runMeasure]);

  const handleCopy = async () => {
    const data = snapshot ?? measureDiagnostics(layoutMode, renderedCount);
    const text = JSON.stringify(data, null, 2);
    let ok = false;
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        ok = true;
      } catch {
        ok = false;
      }
    }
    if (!ok) {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "true");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch {
        ok = false;
      }
    }
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const rows: Array<[string, string]> = snapshot
    ? [
        ["Build", `v${snapshot.version} · ${snapshot.phase} (${snapshot.shortCommitSha})`],
        ["Viewport", `${snapshot.viewportWidth} × ${snapshot.viewportHeight}px`],
        ["Layout / Cols", `${snapshot.layoutMode} · ${snapshot.gridColumns} cols · gap ${snapshot.gridGap}`],
        ["Heights (first card)", `card ${snapshot.cardHeightPx}px · img ${snapshot.imageHeightPx}px · body ${snapshot.bodyHeightPx}px`],
        ["Elements visible", `title:${snapshot.titleExists} · desc:${snapshot.descriptionExists} · price:${snapshot.priceExists} · action:${snapshot.actionExists}`],
        ["Body display / vis", `${snapshot.bodyDisplay} · opacity ${snapshot.bodyOpacity} · ${snapshot.bodyVisibility}`],
        ["content-visibility", `${snapshot.bodyContentVisibility} · transform ${snapshot.bodyTransform}`],
        ["Body color / bg", `${snapshot.bodyColor} / ${snapshot.bodyBackgroundColor}`],
        ["Card bg", snapshot.cardBackgroundColor],
        ["Hit @ body center", snapshot.topElementAtBodyCenter],
        ["Service Worker", snapshot.swControlled ? "controlled" : "none"],
        ["CSS Module active", snapshot.cssModuleActive ? "true" : "false"],
      ]
    : [];

  return (
    <section
      data-nf-diagnostics="true"
      aria-label="Service card diagnostics"
      className="rounded-[12px] border border-brand-border bg-surface p-3.5 text-xs text-fg-primary shadow-[var(--shadow-sm)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-2">
        <div>
          <strong className="font-mono text-[11px] font-bold uppercase tracking-wider text-brand-ink">
            Card Diagnostics (opt-in)
          </strong>
          <span className="ml-2 text-[11px] text-fg-muted">
            Safe layout &amp; public build metrics only
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={runMeasure}
            className="inline-flex cursor-pointer items-center gap-1 rounded-[8px] border border-border-default bg-canvas px-2.5 py-1 text-[11px] font-semibold text-fg-primary hover:bg-subtle"
          >
            <RefreshCw className="h-3 w-3" aria-hidden="true" />
            <span>Re-measure</span>
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex cursor-pointer items-center gap-1 rounded-[8px] bg-brand-button px-2.5 py-1 text-[11px] font-semibold text-on-brand hover:bg-brand-button-hover"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" aria-hidden="true" />
                <span>Copy Diagnostics</span>
              </>
            )}
          </button>
        </div>
      </div>

      <dl className="mt-2.5 grid grid-cols-1 gap-x-6 gap-y-1 font-mono text-[11px] sm:grid-cols-2 xl:grid-cols-3">
        {rows.map(([label, val]) => (
          <div key={label} className="flex flex-wrap items-baseline gap-1.5">
            <dt className="shrink-0 font-semibold text-fg-muted">{label}:</dt>
            <dd className="min-w-0 break-all text-fg-primary">{val}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
