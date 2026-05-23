"use client";

import { useState } from "react";
import { FAQItem } from "@/types";
import { cn } from "@/lib/utils";

interface AccordionProps {
  items: FAQItem[];
}

export function Accordion({ items }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div className="rounded-2xl border border-white/10 bg-white/[0.035]" key={item.question}>
            <button
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left text-[0.94rem] font-bold text-white md:px-5"
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
              type="button"
            >
              {item.question}
              <span className={cn("text-lg text-brand-red transition", isOpen && "rotate-45")}>+</span>
            </button>
            {isOpen ? (
              <div className="px-4 pb-4 text-[0.9rem] leading-6 text-zinc-300 md:px-5">{item.answer}</div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
