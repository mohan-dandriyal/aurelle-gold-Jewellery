"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import Container from "@/components/common/Container";
import type { HeroSliderData } from "@/types/template.type";
import { cn } from "@/lib/utils";

interface HeroSliderProps {
  data: HeroSliderData;
  /** Visually hidden page heading (the slides themselves use h2). */
  heading?: string;
}

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Editorial split hero: copy on the left, the photograph in an arched frame on the
 * right, over a deep emerald panel. Slides crossfade on a timer (off for reduced motion).
 */
export default function HeroSlider({ data, heading }: HeroSliderProps) {
  const slides = data.slides;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const slide = slides[index];

  const go = useCallback((dir: number) => setIndex((i) => (i + dir + slides.length) % slides.length), [slides.length]);

  useEffect(() => {
    if (reduce || paused || slides.length < 2) return;
    const t = window.setTimeout(() => go(1), data.autoplayDelay);
    return () => window.clearTimeout(t);
  }, [index, reduce, paused, go, data.autoplayDelay, slides.length]);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured collections"
      className="relative overflow-hidden bg-ink pt-28 pb-14 lg:pt-52 lg:pb-20"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <h1 className="sr-only">{heading ?? `${slides[0]?.title} — ${slides[0]?.subtitle}`}</h1>

      {/* Emerald panel behind the photograph */}
      <div className="theme-emerald absolute inset-y-0 right-0 hidden w-[38%] bg-ink lg:block" aria-hidden="true">
        <div className="absolute inset-0 opacity-30 [background:radial-gradient(80%_60%_at_70%_20%,rgb(220_188_120/0.35),transparent_70%)]" />
      </div>

      <Container className="relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        {/* Copy */}
        <div className="order-2 lg:order-1" aria-live={paused ? "polite" : "off"}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5, ease }}
            >
              <p className="eyebrow flex items-center gap-4">
                <span className="h-px w-10 bg-gold" aria-hidden="true" />
                {slide.eyebrow}
              </p>
              <h2 className="mt-6 font-display text-[3.1rem] leading-[0.98] text-ivory xs:text-6xl md:text-7xl xl:text-[5.4rem]">{slide.title}</h2>
              <p className="mt-4 font-editorial text-2xl italic text-gold-light sm:text-3xl">{slide.subtitle}</p>
              <p className="mt-6 max-w-md text-base text-muted md:text-lg">{slide.description}</p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link href={slide.button.url} className="btn-solid group">
                  {slide.button.text}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                {data.secondaryButton && (
                  <Link href={data.secondaryButton.url} className="btn-gold">
                    {data.secondaryButton.text}
                  </Link>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="mt-12 flex items-center gap-6">
            <p className="font-display text-lg text-ivory tabular-nums">
              {pad(index + 1)} <span className="text-muted">/ {pad(slides.length)}</span>
            </p>
            <div className="flex flex-1 gap-2" role="tablist" aria-label="Choose slide">
              {slides.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Slide ${i + 1}: ${s.title}`}
                  onClick={() => setIndex(i)}
                  className="group relative h-6 flex-1"
                >
                  <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-line" />
                  <span className={cn("absolute left-0 top-1/2 h-[2px] -translate-y-1/2 bg-gold transition-[width] duration-500", i === index ? "w-full" : "w-0 group-hover:w-1/3")} />
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => go(-1)} aria-label="Previous slide" className="grid h-11 w-11 place-items-center rounded-full border border-line text-ivory transition-colors hover:border-gold hover:text-gold">
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next slide" className="grid h-11 w-11 place-items-center rounded-full border border-line text-ivory transition-colors hover:border-gold hover:text-gold">
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Photograph in an arched frame */}
        <div className="relative order-1 mx-auto w-full max-w-[520px] lg:order-2">
          <div className="absolute -inset-3 rounded-t-[999px] rounded-b-[2rem] border border-gold/50 sm:-inset-4" aria-hidden="true" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[1.6rem] bg-card shadow-[0_40px_80px_-40px_var(--shadow-strong)]">
            <AnimatePresence initial={false}>
              <motion.div
                key={slide.id}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease }}
              >
                <Image src={slide.image} alt={slide.imageAlt} fill priority={index === 0} sizes="(min-width: 1024px) 520px, 90vw" className="object-cover" />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="theme-emerald absolute -bottom-6 -left-4 hidden rounded-2xl bg-ink px-6 py-5 shadow-xl sm:block lg:-left-12">
            <p className="font-display text-3xl text-gold-light">{pad(index + 1)}</p>
            <p className="mt-1 text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-muted">{slide.eyebrow}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
