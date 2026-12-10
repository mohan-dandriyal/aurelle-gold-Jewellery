"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useId, useState, type KeyboardEvent } from "react";
import type { ResolvedTypeItem } from "@/components/sections/TypeShowcase";
import { cn } from "@/lib/utils";

interface TypeTabsProps {
  items: ResolvedTypeItem[];
}

/** Accessible tabs: vertical list on desktop, scrollable pills on mobile. */
export default function TypeTabs({ items }: TypeTabsProps) {
  const [active, setActive] = useState(0);
  const uid = useId();
  const item = items[active];

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowRight" && e.key !== "ArrowUp" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const dir = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1;
    const next = (active + dir + items.length) % items.length;
    setActive(next);
    document.getElementById(`${uid}-tab-${next}`)?.focus();
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[300px_1fr] lg:gap-14">
      <div role="tablist" aria-orientation="vertical" className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:border-l lg:border-line/60 lg:pb-0">
        {items.map((t, i) => (
          <button
            key={t.id}
            id={`${uid}-tab-${i}`}
            role="tab"
            type="button"
            aria-selected={i === active}
            aria-controls={`${uid}-panel`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={onKey}
            className={cn(
              "relative shrink-0 whitespace-nowrap rounded-full border px-5 py-2.5 text-left transition-colors lg:-ml-px lg:rounded-none lg:border-0 lg:border-l lg:px-7 lg:py-4",
              i === active ? "border-gold text-gold-light lg:border-gold" : "border-line text-muted hover:text-ivory lg:border-transparent"
            )}
          >
            <span className="font-display text-xl lg:text-3xl">{t.title}</span>
          </button>
        ))}
      </div>

      <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${active}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={item.id}
            className="grid gap-8 md:grid-cols-[0.9fr_1.1fr]"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45 }}
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-line/70">
              <Image src={item.image} alt={item.alt} fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
            </div>
            <div className="flex flex-col">
              <h3 className="font-display text-4xl text-ivory">{item.title}</h3>
              <p className="mt-3 text-lg text-muted">{item.description}</p>
              <ul className="mt-6 space-y-3">
                {item.products.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/jewellery/${p.slug}`} className="group card-frame flex items-center gap-4 rounded-md p-2.5 pr-4 transition-colors hover:border-gold/70">
                      <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded">
                        <Image src={p.image} alt={p.imageAlt} fill sizes="64px" className="object-cover" />
                      </span>
                      <span className="flex-1">
                        <span className="block font-display text-xl text-ivory">{p.name}</span>
                        <span className="text-xs text-muted">{p.shortDescription}</span>
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-gold transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
              {item.link && (
                <Link href={item.link} className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-gold hover:text-gold-light">
                  Explore {item.title} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
