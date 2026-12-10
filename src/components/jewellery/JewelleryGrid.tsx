"use client";

import { AnimatePresence, motion } from "motion/react";
import { Search } from "lucide-react";
import { useId, useMemo, useState } from "react";
import CollectionFilter from "@/components/jewellery/CollectionFilter";
import JewelleryCard from "@/components/jewellery/JewelleryCard";
import type { JewelleryItem } from "@/types/template.type";
import { cn } from "@/lib/utils";

export type GridItem = Pick<JewelleryItem, "slug" | "name" | "typeLabel" | "collectionLabel" | "image" | "imageAlt" | "tags">;

interface JewelleryGridProps {
  items: GridItem[];
  filters?: { id: string; label: string }[];
  searchable?: boolean;
  columns: 3 | 4;
  layout?: "grid" | "editorial";
  limit?: number;
}

/** Responsive jewellery grid with optional client-side category filter and search. */
export default function JewelleryGrid({ items, filters, searchable, columns, layout = "grid", limit }: JewelleryGridProps) {
  const [active, setActive] = useState("all");
  const [query, setQuery] = useState("");
  const uid = useId();

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = items.filter((item) => {
      const matchesFilter = active === "all" || item.tags.includes(active);
      const matchesQuery = !q || `${item.name} ${item.typeLabel} ${item.tags.join(" ")}`.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
    return limit && active === "all" && !q ? filtered.slice(0, limit) : filtered;
  }, [items, active, query, limit]);

  const editorial = layout === "editorial";

  return (
    <div>
      {(filters?.length || searchable) && (
        <div className="mb-10 flex flex-col items-center gap-5">
          {filters?.length ? <CollectionFilter options={filters} active={active} onChange={setActive} layoutId={`filter-${uid}`} /> : null}
          {searchable && (
            <label className="relative w-full max-w-md">
              <span className="sr-only">Search this collection</span>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gold" aria-hidden="true" />
              <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search this collection…" className="field rounded-full pl-11" />
            </label>
          )}
        </div>
      )}

      <motion.ul
        layout
        className={cn(
          "grid gap-5 sm:grid-cols-2 md:gap-6",
          columns === 4 ? "lg:grid-cols-3 xl:grid-cols-4" : "lg:grid-cols-3",
          editorial && "lg:[&>li:nth-child(3n+2)]:translate-y-10"
        )}
      >
        <AnimatePresence mode="popLayout">
          {visible.map((item, i) => (
            <motion.li
              key={item.slug}
              layout
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -5% 0px" }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.6, delay: (i % columns) * 0.08 }}
            >
              <JewelleryCard item={item} variant={editorial ? "editorial" : "default"} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <p aria-live="polite" className="sr-only">
        {visible.length} pieces shown
      </p>
      {visible.length === 0 && <p className="py-10 text-center text-muted">No pieces match your selection. Try another filter.</p>}
    </div>
  );
}
