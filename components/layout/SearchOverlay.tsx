"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import Container from "@/components/common/Container";
import type { HeaderData, SearchItem } from "@/types/template.type";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
  labels: HeaderData["search"];
  items: SearchItem[];
}

/** Client-side jewellery search across the static catalogue. */
export default function SearchOverlay({ open, onClose, labels, items }: SearchOverlayProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  useLockBodyScroll(open);
  useEscapeKey(open, onClose);

  useEffect(() => {
    if (open) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 80);
      return () => window.clearTimeout(t);
    }
  }, [open]);

  const results = useMemo(() => {
    const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    return items.filter((item) => terms.every((t) => item.keywords.includes(t))).slice(0, 8);
  }, [items, query]);

  const close = () => {
    setQuery("");
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={labels.title}
          className="fixed inset-0 z-[80] overflow-y-auto bg-ink/96 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Container className="max-w-3xl py-8 sm:py-14">
            <div className="flex items-center justify-between">
              <p className="eyebrow">{labels.title}</p>
              <button type="button" onClick={close} aria-label="Close search" className="grid h-11 w-11 place-items-center rounded-full border border-line text-gold-light hover:border-gold">
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <label className="mt-8 flex items-center gap-4 border-b border-gold/60 pb-4">
              <Search className="h-6 w-6 shrink-0 text-gold" aria-hidden="true" />
              <span className="sr-only">{labels.title}</span>
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={labels.placeholder}
                className="w-full bg-transparent font-display text-2xl text-ivory placeholder:text-muted/50 focus:outline-none sm:text-4xl"
              />
            </label>

            {!query && (
              <div className="mt-6 flex flex-wrap gap-2">
                {labels.suggestions.map((s) => (
                  <button key={s} type="button" onClick={() => setQuery(s)} className="rounded-full border border-line px-4 py-2 text-sm text-muted transition-colors hover:border-gold hover:text-gold-light">
                    {s}
                  </button>
                ))}
              </div>
            )}

            <div aria-live="polite" className="mt-8">
              {query && results.length === 0 && <p className="text-muted">{labels.emptyText}</p>}
              <ul className="grid gap-3">
                {results.map((item) => (
                  <li key={item.slug}>
                    <Link href={`/jewellery/${item.slug}`} onClick={close} className="group flex items-center gap-4 rounded-md border border-line/60 bg-card/60 p-3 transition-colors hover:border-gold/70">
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded">
                        <Image src={item.image} alt={item.imageAlt} fill sizes="64px" className="object-cover" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-display text-xl text-ivory">{item.name}</p>
                        <p className="text-xs uppercase tracking-[0.2em] text-muted">{item.typeLabel}</p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-gold transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
