"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import CollectionCard from "@/components/jewellery/CollectionCard";
import CollectionFilter from "@/components/jewellery/CollectionFilter";
import type { CollectionDirectoryData } from "@/types/template.type";
import { cn } from "@/lib/utils";

interface CollectionDirectoryProps {
  data: CollectionDirectoryData;
}

const SPAN = {
  tall: "lg:row-span-2 min-h-[420px]",
  wide: "sm:col-span-2 min-h-[300px]",
  small: "min-h-[300px]",
} as const;

/** All-collections browser: category filters over an asymmetrical grid. */
export default function CollectionDirectory({ data }: CollectionDirectoryProps) {
  const [active, setActive] = useState("all");
  const items = active === "all" ? data.items : data.items.filter((i) => i.tags.includes(active));

  return (
    <section className="section-spacing">
      <Container>
        <SectionHeader subtitle={data.subtitle} title={data.title} description={data.description} />
        <CollectionFilter options={data.filters} active={active} onChange={setActive} layoutId="collection-directory" className="mb-12" label="Filter collections" />
        <motion.ul layout className="grid auto-rows-[minmax(300px,auto)] gap-5 sm:grid-cols-2 lg:grid-cols-3 [grid-auto-flow:dense]">
          <AnimatePresence mode="popLayout">
            {items.map((item, i) => (
              <motion.li
                key={item.id}
                layout
                className={cn(SPAN[item.size])}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
              >
                <CollectionCard
                  title={item.title}
                  description={item.description}
                  url={item.url}
                  image={item.image}
                  alt={item.alt}
                  emphasis={item.size === "small" ? "normal" : "large"}
                  sizes={item.size === "wide" ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
                />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </Container>
    </section>
  );
}
