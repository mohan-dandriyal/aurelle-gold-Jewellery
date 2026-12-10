"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Expand } from "lucide-react";
import { useRef, useState, type MouseEvent } from "react";
import ImageLightbox from "@/components/jewellery/ImageLightbox";
import type { ImageAsset } from "@/types/template.type";
import { cn } from "@/lib/utils";

interface ProductImageGalleryProps {
  images: ImageAsset[];
  name: string;
  zoomHint: string;
}

/** Main image with hover-zoom lens, thumbnail strip and fullscreen lightbox. */
export default function ProductImageGallery({ images, name, zoomHint }: ProductImageGalleryProps) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const current = images[active];

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    setZoom({ x: ((e.clientX - rect.left) / rect.width) * 100, y: ((e.clientY - rect.top) / rect.height) * 100 });
  };

  return (
    <div className="flex min-w-0 flex-col gap-4 md:flex-row-reverse">
      <div className="min-w-0 flex-1">
        <div
          ref={frameRef}
          className="card-frame relative aspect-square cursor-zoom-in overflow-hidden rounded-lg"
          onMouseMove={onMove}
          onMouseLeave={() => setZoom(null)}
          onClick={() => setLightbox(active)}
          role="button"
          tabIndex={0}
          aria-label={`Expand image of ${name}`}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setLightbox(active);
            }
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div key={current.src} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
              <Image
                src={current.src}
                alt={current.alt}
                fill
                priority={active === 0}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-300 ease-out"
                style={zoom ? { transform: "scale(2)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
              />
            </motion.div>
          </AnimatePresence>
          <span className="theme-dark pointer-events-none absolute bottom-3 right-3 flex items-center gap-2 rounded-full bg-ink/75 px-3 py-1.5 text-[0.7rem] uppercase tracking-[0.18em] text-gold-light backdrop-blur">
            <Expand className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{zoomHint}</span>
          </span>
        </div>
      </div>

      <ul className="flex gap-3 overflow-x-auto pb-1 md:w-24 md:flex-col md:overflow-visible" aria-label="Image thumbnails">
        {images.map((img, i) => (
          <li key={img.src} className="shrink-0">
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show image ${i + 1}: ${img.alt}`}
              aria-current={i === active}
              className={cn(
                "relative block h-20 w-20 overflow-hidden rounded-md border transition-colors md:h-24 md:w-24",
                i === active ? "border-gold" : "border-line/70 opacity-70 hover:opacity-100"
              )}
            >
              <Image src={img.src} alt="" fill sizes="96px" className="object-cover" />
            </button>
          </li>
        ))}
      </ul>

      <ImageLightbox images={images} index={lightbox} onClose={() => setLightbox(null)} onChange={setLightbox} />
    </div>
  );
}
