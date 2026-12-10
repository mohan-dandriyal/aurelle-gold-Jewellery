"use client";

import { Quote, Star } from "lucide-react";
import { A11y, Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import type { TestimonialItem } from "@/types/template.type";

interface TestimonialSliderProps {
  items: TestimonialItem[];
}

/** Testimonial carousel — three cards visible on desktop. */
export default function TestimonialSlider({ items }: TestimonialSliderProps) {
  return (
    <Swiper
      className="aurelle-swiper !pb-14"
      modules={[Pagination, Autoplay, A11y]}
      spaceBetween={24}
      slidesPerView={1}
      pagination={{ clickable: true }}
      autoplay={{ delay: 6000, disableOnInteraction: true, pauseOnMouseEnter: true }}
      breakpoints={{ 768: { slidesPerView: 2 }, 1100: { slidesPerView: 3 } }}
    >
      {items.map((t) => (
        <SwiperSlide key={t.id}>
          <figure className="card-frame flex h-full flex-col rounded-lg p-8">
            <Quote className="h-8 w-8 text-gold-antique" aria-hidden="true" />
            <div className="mt-5 flex gap-1" aria-label={`${t.rating} out of 5 stars`} role="img">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={i < t.rating ? "h-4 w-4 fill-gold text-gold" : "h-4 w-4 text-line"} aria-hidden="true" />
              ))}
            </div>
            <blockquote className="mt-5 flex-1 font-editorial text-lg italic leading-relaxed text-ivory/90">“{t.text}”</blockquote>
            <figcaption className="mt-7 border-t border-line/60 pt-5">
              <p className="font-display text-xl text-gold-light">{t.name}</p>
              <p className="text-xs uppercase tracking-[0.2em] text-muted">
                {t.location} · {t.jewellery}
              </p>
            </figcaption>
          </figure>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
