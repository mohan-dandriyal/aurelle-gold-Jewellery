"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ZoomIn } from "lucide-react";
import { useId, useMemo, useState } from "react";
import CollectionFilter from "@/components/jewellery/CollectionFilter";
import ImageLightbox from "@/components/jewellery/ImageLightbox";
import type { GalleryImage } from "@/types/template.type";

interface ImageGalleryProps {
  images: GalleryImage[];
  filters?: { id: string; label: string }[];
}

/** CSS-column masonry gallery with optional filter tabs and a lightbox preview. */
export default function ImageGallery({ images, filters }: ImageGalleryProps) {
  const [active, setActive] = useState("all");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const uid = useId();

  const visible = useMemo(() => (active === "all" ? images : images.filter((img) => img.category === active)), [images, active]);

  return (
    <div>
      {filters?.length ? <CollectionFilter options={filters} active={active} onChange={setActive} layoutId={`gallery-${uid}`} className="mb-10" label="Filter gallery" /> : null}

      <motion.ul layout className="columns-1 gap-4 xs:columns-2 lg:columns-3 xl:gap-5 [&>li]:mb-4 xl:[&>li]:mb-5">
        <AnimatePresence mode="popLayout">
          {visible.map((img, i) => (
            <motion.li
              key={img.id}
              layout
              className="break-inside-avoid"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -5% 0px" }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.06 }}
            >
              <button
                type="button"
                onClick={() => setLightbox(i)}
                className="group relative block w-full overflow-hidden rounded-md border border-line/60"
                aria-label={`Open image: ${img.alt}`}
              >
                <div className={img.orientation === "landscape" ? "relative aspect-[4/3]" : "relative aspect-[5/6]"}>
                  <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 360px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <span className="theme-dark absolute inset-0 flex items-end justify-between bg-gradient-to-t from-ink/80 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="text-left text-sm text-ivory">{img.alt}</span>
                  <ZoomIn className="h-5 w-5 shrink-0 text-gold-light" aria-hidden="true" />
                </span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <ImageLightbox images={visible} index={lightbox} onClose={() => setLightbox(null)} onChange={setLightbox} />
    </div>
  );
}
