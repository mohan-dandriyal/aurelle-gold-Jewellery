import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { JewelleryItem } from "@/types/template.type";
import { cn } from "@/lib/utils";

interface JewelleryCardProps {
  item: Pick<JewelleryItem, "slug" | "name" | "typeLabel" | "collectionLabel" | "image" | "imageAlt">;
  className?: string;
  sizes?: string;
  /**
   * default   — image with details below.
   * editorial — taller 4:5 image with details below.
   * overlay   — desktop (lg+) shows the image only; the details box slides over the image
   *             on hover or keyboard focus. Smaller screens keep details below (no hover there).
   */
  variant?: "default" | "editorial" | "overlay";
}

/** Jewellery product card — image with hover zoom, name, category and View Details link. */
export default function JewelleryCard({ item, className, sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw", variant = "default" }: JewelleryCardProps) {
  const overlay = variant === "overlay";
  return (
    <article className={cn("group card-frame relative flex h-full flex-col overflow-hidden rounded-lg transition-colors duration-500 hover:border-gold/70", className)}>
      <Link href={`/jewellery/${item.slug}`} className="theme-dark relative block overflow-hidden" tabIndex={-1} aria-hidden="true">
        <div className={cn("relative", variant === "editorial" ? "aspect-[4/5]" : overlay ? "aspect-square lg:aspect-[4/5]" : "aspect-square")}>
          <Image src={item.image} alt="" fill sizes={sizes} className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]" />
          <div className={cn("absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-80", overlay && "lg:opacity-0 lg:transition-opacity lg:duration-500 lg:group-hover:opacity-100 lg:group-focus-within:opacity-100")} />
        </div>
      </Link>
      <div
        className={cn(
          "flex flex-1 flex-col p-5",
          overlay &&
            "lg:absolute lg:inset-x-3 lg:bottom-3 lg:flex-none lg:rounded-md lg:border lg:border-gold/40 lg:bg-ink/85 lg:backdrop-blur-md lg:translate-y-6 lg:opacity-0 lg:transition-all lg:duration-500 lg:ease-out lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100 motion-reduce:lg:translate-y-0",
        )}
      >
        <p className="text-[0.68rem] uppercase tracking-[0.28em] text-gold-antique">
          {item.typeLabel} · {item.collectionLabel}
        </p>
        <h3 className="mt-2 font-display text-2xl text-ivory">
          <Link href={`/jewellery/${item.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {item.name}
          </Link>
        </h3>
        <span className="mt-auto inline-flex items-center gap-2 pt-4 text-xs uppercase tracking-[0.22em] text-gold transition-colors group-hover:text-gold-light">
          View Details
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}
