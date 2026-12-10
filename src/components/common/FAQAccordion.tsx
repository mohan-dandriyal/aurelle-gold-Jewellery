"use client";

import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { useId, useState } from "react";
import type { FaqItem } from "@/types/template.type";
import { cn } from "@/lib/utils";

interface FAQAccordionProps {
  items: FaqItem[];
  defaultOpen?: string | null;
}

/** Accessible single-open accordion with animated height. */
export default function FAQAccordion({ items, defaultOpen = null }: FAQAccordionProps) {
  const [open, setOpen] = useState<string | null>(defaultOpen);
  const uid = useId();

  return (
    <ul className="divide-y divide-line/60 border-y border-line/60">
      {items.map((item) => {
        const isOpen = open === item.id;
        const panelId = `${uid}-${item.id}-panel`;
        const buttonId = `${uid}-${item.id}-button`;
        return (
          <li key={item.id}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : item.id)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left"
              >
                <span className={cn("font-display text-xl transition-colors sm:text-2xl", isOpen ? "text-gold-light" : "text-ivory")}>{item.question}</span>
                <span className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-500", isOpen ? "rotate-45 border-gold bg-gold text-ink" : "border-line text-gold")}>
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="overflow-hidden"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45 }}
                >
                  <p className="max-w-2xl pb-6 pr-12 text-muted">{item.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
