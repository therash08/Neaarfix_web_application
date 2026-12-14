import * as React from "react";
import { FolderOpen } from "@phosphor-icons/react/dist/ssr";
import { cn } from "@/lib/cn";

export interface EmptyStateProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  title,
  description,
  icon,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-[var(--radius-lg)] border border-dashed border-border-default bg-surface px-6 py-10 text-center",
        className,
      )}
    >
      <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border border-border-subtle bg-subtle text-fg-secondary">
        {icon ?? <FolderOpen size={22} aria-hidden={true} />}
      </div>
      <h3 className="text-base font-semibold text-fg-primary">{title}</h3>
      <p className="mt-1 max-w-sm text-sm leading-relaxed text-fg-secondary">
        {description}
      </p>
      {action ? <div className="mt-5 flex flex-wrap justify-center gap-2.5">{action}</div> : null}
    </div>
  );
}
