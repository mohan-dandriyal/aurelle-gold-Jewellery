import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface CollectionCardProps {
  title: string;
  subtitle?: string;
  description?: string;
  url: string;
  image: string;
  alt: string;
  className?: string;
  sizes?: string;
  /** Visual size, used to scale the title. */
  emphasis?: "large" | "normal";
}

/** Image-led collection tile with a gold arrow and overlaid editorial title. */
export default function CollectionCard({ title, subtitle, description, url, image, alt, className, sizes = "(min-width: 1024px) 33vw, 100vw", emphasis = "normal" }: CollectionCardProps) {
  return (
    <Link href={url} className={cn("theme-dark group relative block h-full min-h-[280px] overflow-hidden rounded-lg border border-line/70", className)}>
      <Image src={image} alt={alt} fill sizes={sizes} className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink from-5% via-ink/65 via-35% to-transparent to-70% transition-opacity duration-500 group-hover:opacity-90" />
      <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 sm:inset-x-7 sm:bottom-7">
        <div className="[text-shadow:0_1px_14px_rgb(0_0_0/0.55)]">
          {subtitle && <p className="eyebrow mb-2 text-gold-light">{subtitle}</p>}
          <h3 className={cn("font-display text-ivory", emphasis === "large" ? "text-4xl sm:text-5xl" : "text-3xl")}>{title}</h3>
          {description && <p className="mt-2 max-w-xs text-sm text-ivory/90">{description}</p>}
        </div>
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/70 text-gold-light transition-colors duration-500 group-hover:bg-gold group-hover:text-ink">
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
