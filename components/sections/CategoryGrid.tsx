import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StaggerGroup, StaggerItem } from "@/components/animations/Stagger";
import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import type { CategoryGridData } from "@/types/template.type";
import { cn } from "@/lib/utils";

interface CategoryGridProps {
  data: CategoryGridData;
}

const GRID: Record<CategoryGridData["layout"], string> = {
  six: "grid-cols-2 lg:grid-cols-3",
  four: "grid-cols-2 lg:grid-cols-4",
  three: "grid-cols-1 xs:grid-cols-2 md:grid-cols-3",
};

/** Corner ornaments that draw in on hover. */
const CORNERS = [
  "left-3 top-3 border-l border-t rounded-tl-md origin-top-left",
  "right-3 top-3 border-r border-t rounded-tr-md origin-top-right",
  "bottom-3 left-3 border-b border-l rounded-bl-md origin-bottom-left",
  "bottom-3 right-3 border-b border-r rounded-br-md origin-bottom-right",
];

/**
 * Velvet category cards: gold frame, floating index number, corner
 * ornaments, a light sweep, a lifted card and a rotating arrow button.
 * Pure CSS hover effects, so this stays a server component.
 */
export default function CategoryGrid({ data }: CategoryGridProps) {
  return (
    <section className="relative overflow-hidden section-spacing">
      {/* Soft gold glow behind the grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[70%] -translate-x-1/2 rounded-full bg-gold/5 blur-3xl"
      />

      <Container className="relative">
        <SectionHeader
          subtitle={data.subtitle}
          title={data.title}
          description={data.description}
        />

        <StaggerGroup
          className={cn("grid gap-4 md:gap-6", GRID[data.layout])}
          stagger={0.1}
        >
          {data.items.map((item, index) => (
            <StaggerItem key={item.id}>
              <Link
                href={item.url}
                className={cn(
                  "theme-dark group relative block overflow-hidden rounded-xl",
                  "border border-gold-antique/50 bg-ink",
                  "transition-all duration-500 ease-out",
                  "hover:-translate-y-2 hover:border-gold-light",
                  "hover:shadow-[0_28px_60px_-20px_rgba(212,175,55,0.45)]",
                  "focus-visible:-translate-y-2 focus-visible:outline-none",
                  "focus-visible:ring-2 focus-visible:ring-gold-light"
                )}
              >
                <div
                  className={cn(
                    "relative overflow-hidden",
                    data.layout === "three" ? "aspect-[4/5]" : data.layout === "six" ? "aspect-[4/5] lg:aspect-[5/4]" : "aspect-[3/4]"
                  )}
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, 50vw"
                    className="object-cover transition-all duration-[900ms] ease-out group-hover:scale-[1.1] group-hover:brightness-110"
                  />

                  {/* Bottom fade for text, deepens on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink from-5% via-ink/60 via-40% to-transparent to-75% transition-opacity duration-500 group-hover:opacity-95" />

                  {/* Top fade so the index number reads on bright photos */}
                  <div aria-hidden="true" className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-ink/70 to-transparent" />

                  {/* Warm gold tint on hover */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-gold/0 via-transparent to-gold/25 opacity-0 mix-blend-soft-light transition-opacity duration-500 group-hover:opacity-100" />

                  {/* Light sweep */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-all duration-[1100ms] ease-out group-hover:left-[160%] group-hover:opacity-100"
                  />

                  {/* Inner frame */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2 rounded-lg border border-gold-light/0 transition-colors duration-500 group-hover:border-gold-light/40"
                  />

                  {/* Corner ornaments */}
                  {CORNERS.map((pos) => (
                    <span
                      key={pos}
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute size-4 scale-50 border-gold-light opacity-0",
                        "transition-all duration-500 ease-out group-hover:scale-100 group-hover:opacity-100",
                        pos
                      )}
                    />
                  ))}

                  {/* Index number */}
                  <div
                    aria-hidden="true"
                    className="absolute left-4 top-4 flex items-center gap-2 transition-transform duration-500 group-hover:translate-x-1 sm:left-5 sm:top-5"
                  >
                    <span className="font-display text-sm tracking-[0.2em] text-gold-light [text-shadow:0_1px_14px_rgb(0_0_0/0.55)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="h-px w-5 bg-gold-light transition-all duration-500 group-hover:w-9" />
                  </div>
                </div>

                {/* Title block */}
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 sm:p-5">
                  <div className="min-w-0 flex-1 text-center transition-transform duration-500 ease-out [text-shadow:0_1px_14px_rgb(0_0_0/0.55)] group-hover:-translate-y-1">
                    <h3 className="font-display text-2xl text-ivory sm:text-3xl">
                      {item.title}
                    </h3>

                    {/* Ornament line that grows on hover */}
                    <span
                      aria-hidden="true"
                      className="my-1.5 flex items-center justify-center gap-1.5"
                    >
                      <span className="h-px w-5 bg-gold transition-all duration-500 group-hover:w-10" />
                      <span className="size-1.5 rotate-45 border border-gold transition-transform duration-500 group-hover:rotate-[225deg] group-hover:bg-gold" />
                      <span className="h-px w-5 bg-gold transition-all duration-500 group-hover:w-10" />
                    </span>

                    <p className="text-xs text-ivory transition-colors duration-500 group-hover:text-ivory sm:text-sm">
                      {item.subtitle}
                    </p>
                  </div>

                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold text-gold-light transition-all duration-500 group-hover:-rotate-45 group-hover:scale-110 group-hover:bg-gold group-hover:text-ink group-hover:shadow-[0_0_24px_rgba(212,175,55,0.6)]">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}