"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AccordionItem {
  id: string;
  title: string;
  content: string | React.ReactNode;
  category?: string;
}

interface AccordionProps {
  items: AccordionItem[];
  defaultOpenId?: string;
  allowMultiple?: boolean;
  className?: string;
}

export function Accordion({
  items,
  defaultOpenId,
  allowMultiple = false,
  className,
}: AccordionProps) {
  const [openIds, setOpenIds] = useState<string[]>(
    defaultOpenId ? [defaultOpenId] : []
  );

  const toggleItem = (id: string) => {
    if (allowMultiple) {
      setOpenIds((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
      );
    } else {
      setOpenIds((prev) => (prev.includes(id) ? [] : [id]));
    }
  };

  return (
    <div className={cn("divide-y divide-range-border border-y border-range-border", className)}>
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        const headerId = `accordion-header-${item.id}`;
        const panelId = `accordion-panel-${item.id}`;

        return (
          <div key={item.id} className="group transition-colors">
            <h3>
              <button
                type="button"
                id={headerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="flex w-full items-center justify-between py-5 text-left transition-colors hover:text-range-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-range-lime"
              >
                <span className="font-display text-base md:text-lg font-semibold text-range-ivory group-hover:text-range-lime">
                  {item.title}
                </span>
                <span
                  className={cn(
                    "ml-4 flex h-7 w-7 shrink-0 items-center justify-center rounded border border-range-border bg-range-surface text-range-muted transition-transform duration-200 group-hover:border-range-lime/40 group-hover:text-range-lime",
                    isOpen && "rotate-180 border-range-lime/50 text-range-lime"
                  )}
                >
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={headerId}
              hidden={!isOpen}
              className={cn(
                "overflow-hidden transition-all duration-300",
                isOpen ? "pb-6 opacity-100" : "max-h-0 opacity-0"
              )}
            >
              <div className="prose prose-invert max-w-none text-sm md:text-base leading-relaxed text-range-ivory-dim">
                {typeof item.content === "string" ? (
                  <p>{item.content}</p>
                ) : (
                  item.content
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
