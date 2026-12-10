"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef } from "react";
import type { ImageAsset } from "@/types/template.type";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";

interface ImageLightboxProps {
  images: ImageAsset[];
  index: number | null;
  onClose: () => void;
  onChange: (index: number) => void;
}

/** Fullscreen image viewer with keyboard (←/→/Esc) and swipe-friendly controls. */
export default function ImageLightbox({ images, index, onClose, onChange }: ImageLightboxProps) {
  const open = index !== null;
  const closeRef = useRef<HTMLButtonElement>(null);
  useLockBodyScroll(open);

  const step = useCallback(
    (dir: 1 | -1) => {
      if (index === null) return;
      onChange((index + dir + images.length) % images.length);
    },
    [index, images.length, onChange]
  );

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, step]);

  const current = index !== null ? images[index] : null;

  return (
    <AnimatePresence>
      {open && current && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          className="theme-dark fixed inset-0 z-[90] flex items-center justify-center bg-black/92 p-4 backdrop-blur-md sm:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <AnimatePresence mode="wait">
            <motion.figure
              key={current.src}
              className="relative h-full max-h-[85vh] w-full max-w-5xl"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4 }}
              onClick={(e) => e.stopPropagation()}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, info) => {
                if (info.offset.x < -80) step(1);
                if (info.offset.x > 80) step(-1);
              }}
            >
              <Image src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
              <figcaption className="absolute inset-x-0 -bottom-8 text-center text-sm text-muted">
                {current.alt} · {index! + 1} / {images.length}
              </figcaption>
            </motion.figure>
          </AnimatePresence>

          <button ref={closeRef} type="button" onClick={onClose} aria-label="Close preview" className="absolute right-4 top-4 grid h-12 w-12 place-items-center rounded-full border border-line bg-ink/80 text-gold-light hover:border-gold">
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          {images.length > 1 && (
            <>
              <button type="button" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous image" className="absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-line bg-ink/80 text-gold-light hover:border-gold sm:left-6">
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button type="button" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next image" className="absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-line bg-ink/80 text-gold-light hover:border-gold sm:right-6">
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
