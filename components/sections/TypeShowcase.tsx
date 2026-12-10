import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AnimatedSection from "@/components/animations/AnimatedSection";
import ImageReveal from "@/components/animations/ImageReveal";
import { StaggerGroup, StaggerItem } from "@/components/animations/Stagger";
import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import TypeTabs from "@/components/sections/TypeTabs";
import type { JewelleryItem, TypeShowcaseData, TypeShowcaseItem } from "@/types/template.type";
import { getJewelleryList } from "@/lib/data";
import { cn } from "@/lib/utils";

export type MiniProduct = Pick<JewelleryItem, "slug" | "name" | "image" | "imageAlt" | "shortDescription">;
export type ResolvedTypeItem = Omit<TypeShowcaseItem, "products"> & { products: MiniProduct[] };

interface TypeShowcaseProps {
  data: TypeShowcaseData;
}

/** Sub-category showcase (e.g. studs, drops, hoops) in tabs, alternating, cards or stacked layouts. */
export default function TypeShowcase({ data }: TypeShowcaseProps) {
  const items: ResolvedTypeItem[] = data.items.map((item) => ({
    ...item,
    products: getJewelleryList(item.products).map(({ slug, name, image, imageAlt, shortDescription }) => ({ slug, name, image, imageAlt, shortDescription })),
  }));

  return (
    <section className={cn("section-spacing", data.layout === "cards" && "bg-ink-2")}>
      <Container>
        <SectionHeader subtitle={data.subtitle} title={data.title} description={data.description} />
        {data.layout === "tabs" && (
          <AnimatedSection>
            <TypeTabs items={items} />
          </AnimatedSection>
        )}
        {data.layout === "alternating" && <Alternating items={items} />}
        {data.layout === "cards" && <Cards items={items} />}
        {data.layout === "stacked" && <Stacked items={items} />}
      </Container>
    </section>
  );
}

function ProductLinks({ products }: { products: MiniProduct[] }) {
  return (
    <ul className="mt-6 flex flex-wrap gap-2">
      {products.map((p) => (
        <li key={p.slug}>
          <Link href={`/jewellery/${p.slug}`} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-ivory/90 transition-colors hover:border-gold hover:text-gold-light">
            {p.name}
            <ArrowRight className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Alternating({ items }: { items: ResolvedTypeItem[] }) {
  return (
    <div className="space-y-16 lg:space-y-24">
      {items.map((item, i) => {
        const flip = i % 2 === 1;
        return (
          <div key={item.id} className="grid items-center gap-10 md:grid-cols-2 lg:gap-20">
            <ImageReveal direction={flip ? "right" : "left"} className={cn("aspect-[4/5] rounded-lg border border-line/70 sm:aspect-[5/4] md:aspect-[4/5] lg:aspect-[5/4]", flip && "md:order-2")}>
              <Image src={item.image} alt={item.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </ImageReveal>
            <AnimatedSection className={cn(flip && "md:order-1")}>
              <p className="font-display text-xl text-gold-antique">0{i + 1}</p>
              <h3 className="mt-2 font-display text-4xl text-ivory sm:text-5xl">{item.title}</h3>
              <p className="mt-4 max-w-md text-lg text-muted">{item.description}</p>
              <ProductLinks products={item.products} />
              {item.link && (
                <Link href={item.link} className="mt-7 inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-gold hover:text-gold-light">
                  Explore more <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              )}
            </AnimatedSection>
          </div>
        );
      })}
    </div>
  );
}

function Cards({ items }: { items: ResolvedTypeItem[] }) {
  return (
    <StaggerGroup className={cn("grid gap-5 sm:grid-cols-2", items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-3 xl:grid-cols-5")}>
      {items.map((item) => (
        <StaggerItem key={item.id} className="group card-frame flex flex-col overflow-hidden rounded-lg">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image src={item.image} alt={item.alt} fill sizes="(min-width: 1280px) 20vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
          <div className="flex flex-1 flex-col p-5">
            <h3 className="font-display text-2xl text-ivory">{item.title}</h3>
            <p className="mt-2 text-sm text-muted">{item.description}</p>
            <ul className="mt-auto space-y-1.5 pt-5">
              {item.products.map((p) => (
                <li key={p.slug}>
                  <Link href={`/jewellery/${p.slug}`} className="flex items-center justify-between gap-2 text-sm text-gold transition-colors hover:text-gold-light">
                    {p.name}
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}

function Stacked({ items }: { items: ResolvedTypeItem[] }) {
  return (
    <StaggerGroup className="grid gap-5 md:grid-cols-2">
      {items.map((item) => (
        <StaggerItem key={item.id} className="group card-frame grid overflow-hidden rounded-lg sm:grid-cols-[42%_1fr]">
          <div className="relative aspect-[4/3] overflow-hidden sm:aspect-auto sm:min-h-[260px]">
            <Image src={item.image} alt={item.alt} fill sizes="(min-width: 768px) 22vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
          <div className="p-6 sm:p-8">
            <h3 className="font-display text-3xl text-ivory">{item.title}</h3>
            <p className="mt-2 text-muted">{item.description}</p>
            <ProductLinks products={item.products} />
          </div>
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}
