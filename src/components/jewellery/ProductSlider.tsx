"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useId } from "react";
import { A11y, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import JewelleryCard from "@/components/jewellery/JewelleryCard";
import type { GridItem } from "@/components/jewellery/JewelleryGrid";

interface ProductSliderProps {
  items: GridItem[];
  /** Card style; "overlay" shows image-only cards on desktop with details revealed on hover. */
  cardVariant?: "default" | "overlay";
}

/** Swiper carousel of jewellery cards with custom gold navigation. */
export default function ProductSlider({ items, cardVariant = "default" }: ProductSliderProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return (
    <div className="relative">
      <Swiper
        className="aurelle-swiper !pb-14"
        modules={[Navigation, Pagination, A11y]}
        spaceBetween={20}
        slidesPerView={1.15}
        navigation={{ prevEl: `#prev-${id}`, nextEl: `#next-${id}` }}
        pagination={{ clickable: true }}
        breakpoints={{
          480: { slidesPerView: 1.6 },
          768: { slidesPerView: 2.4, spaceBetween: 24 },
          1024: { slidesPerView: 3.2 },
          1280: { slidesPerView: 4, spaceBetween: 28 },
        }}
      >
        {items.map((item) => (
          <SwiperSlide key={item.slug}>
            <JewelleryCard item={item} variant={cardVariant} sizes="(min-width: 1280px) 25vw, (min-width: 768px) 40vw, 85vw" />
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="pointer-events-none absolute -top-24 right-0 hidden gap-3 md:flex">
        <button id={`prev-${id}`} type="button" aria-label="Previous jewellery" className="pointer-events-auto grid h-12 w-12 place-items-center rounded-full border border-line text-gold-light transition-colors hover:border-gold hover:bg-gold hover:text-ink disabled:opacity-40">
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <button id={`next-${id}`} type="button" aria-label="Next jewellery" className="pointer-events-auto grid h-12 w-12 place-items-center rounded-full border border-line text-gold-light transition-colors hover:border-gold hover:bg-gold hover:text-ink disabled:opacity-40">
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
