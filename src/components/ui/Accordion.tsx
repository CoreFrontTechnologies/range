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
    <div className={cn("divide-y divide-[#E5DDD0] border-y border-[#E5DDD0]", className)}>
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
                className="flex w-full items-center justify-between py-5 text-left transition-colors hover:text-[#B35022] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B35022]"
              >
                <span className="font-serif text-base md:text-xl font-bold text-[#1C1917] group-hover:text-[#B35022]">
                  {item.title}
                </span>
                <span
                  className={cn(
                    "ml-4 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#E0D8CB] bg-white text-[#78716C] transition-all duration-200 group-hover:border-[#B35022]/40 group-hover:text-[#B35022]",
                    isOpen && "rotate-180 border-[#B35022]/50 text-[#B35022] bg-[#FAF7F2]"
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
              <div className="max-w-none text-sm md:text-base leading-relaxed text-[#44403C]">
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
