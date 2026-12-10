"use client";

import { Search } from "lucide-react";
import { useId, useMemo, useState } from "react";
import FAQAccordion from "@/components/common/FAQAccordion";
import CollectionFilter from "@/components/jewellery/CollectionFilter";
import type { FaqCategory } from "@/types/template.type";

interface FaqBrowserProps {
  categories: FaqCategory[];
  searchable?: boolean;
  searchPlaceholder?: string;
  emptyText?: string;
}

/** FAQ with category tabs and live client-side search. */
export default function FaqBrowser({ categories, searchable, searchPlaceholder, emptyText }: FaqBrowserProps) {
  const [active, setActive] = useState("all");
  const [query, setQuery] = useState("");
  const uid = useId();
  const showTabs = categories.length > 1;

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return categories
      .filter((c) => active === "all" || c.id === active)
      .map((c) => ({ ...c, items: c.items.filter((i) => !q || `${i.question} ${i.answer}`.toLowerCase().includes(q)) }))
      .filter((c) => c.items.length);
  }, [categories, active, query]);

  return (
    <div className="mx-auto max-w-4xl">
      {searchable && (
        <label className="relative mx-auto mb-8 block max-w-xl">
          <span className="sr-only">{searchPlaceholder}</span>
          <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-gold" aria-hidden="true" />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={searchPlaceholder} className="field min-h-14 rounded-full pl-14 text-lg" />
        </label>
      )}
      {showTabs && (
        <CollectionFilter
          options={[{ id: "all", label: "All" }, ...categories.map((c) => ({ id: c.id, label: c.label }))]}
          active={active}
          onChange={setActive}
          layoutId={`faq-${uid}`}
          label="FAQ categories"
          className="mb-12"
        />
      )}
      <div aria-live="polite">
        {groups.length === 0 && <p className="py-8 text-center text-muted">{emptyText}</p>}
        {groups.map((group) => (
          <div key={group.id} className="mb-12 last:mb-0">
            {showTabs && <h3 className="eyebrow mb-4">{group.label}</h3>}
            <FAQAccordion items={group.items} />
          </div>
        ))}
      </div>
    </div>
  );
}
