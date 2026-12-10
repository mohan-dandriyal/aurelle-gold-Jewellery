"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface FilterOption {
  id: string;
  label: string;
}

interface CollectionFilterProps {
  options: FilterOption[];
  active: string;
  onChange: (id: string) => void;
  label?: string;
  layoutId: string;
  className?: string;
}

/** Pill-style tab filter with an animated active indicator. */
export default function CollectionFilter({ options, active, onChange, label = "Filter", layoutId, className }: CollectionFilterProps) {
  return (
    <div role="group" aria-label={label} className={cn("flex flex-wrap justify-center gap-2", className)}>
      {options.map((opt) => {
        const selected = opt.id === active;
        return (
          <button
            key={opt.id}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(opt.id)}
            className={cn(
              "relative min-h-11 rounded-full border px-5 py-2 text-xs uppercase tracking-[0.2em] transition-colors duration-300",
              selected ? "border-gold text-ink" : "border-line text-muted hover:border-gold-antique hover:text-ivory"
            )}
          >
            {selected && (
              <motion.span layoutId={layoutId} className="absolute inset-0 rounded-full bg-gradient-to-r from-gold-antique via-gold to-gold-light" transition={{ duration: 0.45 }} />
            )}
            <span className="relative">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
