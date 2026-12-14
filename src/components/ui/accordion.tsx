"use client";

import * as React from "react";
import { CaretDown } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";

export interface AccordionItemData {
  id: string;
  question: string;
  answer: string;
}

export interface AccordionProps {
  items: AccordionItemData[];
  defaultOpenId?: string;
  allowMultiple?: boolean;
  className?: string;
}

/**
 * Accessible WAI-ARIA accordion with full keyboard navigation
 * (ArrowUp, ArrowDown, Home, End, Enter, Space).
 */
export function Accordion({
  items,
  defaultOpenId,
  allowMultiple = false,
  className,
}: AccordionProps) {
  const [openIds, setOpenIds] = React.useState<string[]>(() =>
    defaultOpenId ? [defaultOpenId] : [],
  );
  const triggerRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const baseId = React.useId();

  const toggleItem = (id: string) => {
    setOpenIds((prev) => {
      const isOpen = prev.includes(id);
      if (allowMultiple) {
        return isOpen ? prev.filter((item) => item !== id) : [...prev, id];
      }
      return isOpen ? [] : [id];
    });
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const count = items.length;
    if (count === 0) return;

    let nextIndex: number | null = null;
    if (event.key === "ArrowDown") {
      nextIndex = (index + 1) % count;
    } else if (event.key === "ArrowUp") {
      nextIndex = (index - 1 + count) % count;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      triggerRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div
      className={cn(
        "divide-y divide-border-subtle border-y border-border-subtle",
        className,
      )}
    >
      {items.map((item, index) => {
        const isOpen = openIds.includes(item.id);
        const triggerId = `${baseId}-trigger-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;

        return (
          <div key={item.id} className="py-1">
            <h3>
              <button
                ref={(el) => {
                  triggerRefs.current[index] = el;
                }}
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left text-base font-medium text-fg-primary transition-colors duration-150 hover:text-brand-ink"
              >
                <span className="leading-snug">{item.question}</span>
                <CaretDown
                  size={18}
                  aria-hidden={true}
                  className={cn(
                    "shrink-0 text-fg-muted transition-transform duration-150",
                    isOpen && "rotate-180 text-brand-ink",
                  )}
                />
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
              className="pb-5 pr-8 text-sm leading-relaxed text-fg-secondary"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
