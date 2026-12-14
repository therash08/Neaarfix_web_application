import * as React from "react";
import { WarningCircle } from "@phosphor-icons/react/dist/ssr";
import { cn } from "@/lib/cn";

export interface ErrorStateProps {
  title: string;
  description: string;
  code?: string;
  action?: React.ReactNode;
  className?: string;
}

export function ErrorState({
  title,
  description,
  code,
  action,
  className,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col items-start gap-4 rounded-[var(--radius-lg)] border border-danger-border bg-danger-bg/60 p-5 sm:flex-row sm:items-center sm:justify-between",
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-surface text-danger-fg border border-danger-border">
          <WarningCircle size={20} aria-hidden={true} />
        </span>
        <div>
          <h3 className="text-sm font-semibold text-fg-primary">{title}</h3>
          <p className="mt-0.5 max-w-xl text-sm leading-relaxed text-fg-secondary">
            {description}
          </p>
          {code ? (
            <p className="mt-1.5 font-mono text-xs text-fg-muted">
              Reference: {code}
            </p>
          ) : null}
        </div>
      </div>
      {action ? <div className="flex shrink-0 flex-wrap gap-2">{action}</div> : null}
    </div>
  );
}
