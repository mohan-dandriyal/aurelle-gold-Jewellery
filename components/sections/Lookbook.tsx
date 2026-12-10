import Image from "next/image";
import Link from "next/link";
import { StaggerGroup, StaggerItem } from "@/components/animations/Stagger";
import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import type { LookbookData, LookbookItem } from "@/types/template.type";

interface LookbookProps {
  data: LookbookData;
}

function Card({ item, index }: { item: LookbookItem; index: number }) {
  const inner = (
    <>
      <div className="relative aspect-[3/4] overflow-hidden rounded-lg border border-line/70">
        <Image src={item.image} alt={item.alt} fill sizes="(min-width: 1024px) 28vw, 75vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
        <span className="theme-dark absolute left-4 top-4 font-display text-lg text-gold-light/90">0{index + 1}</span>
      </div>
      <h3 className="mt-4 font-display text-2xl text-ivory">{item.title}</h3>
      <p className="mt-1 font-editorial italic text-muted">{item.caption}</p>
    </>
  );
  return item.url ? (
    <Link href={item.url} className="group block">
      {inner}
    </Link>
  ) : (
    <div className="group">{inner}</div>
  );
}

/** Horizontal scroll-snap lookbook with editorial captions. */
export default function Lookbook({ data }: LookbookProps) {
  return (
    <section className="overflow-hidden bg-ink-2 section-spacing">
      <Container>
        <SectionHeader subtitle={data.subtitle} title={data.title} description={data.description} align="left" />
      </Container>
      <StaggerGroup
        as="ul"
        className="mx-auto flex max-w-site snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-6 [scrollbar-color:var(--color-gold-antique)_transparent] [scrollbar-width:thin] sm:px-6 lg:gap-7 lg:px-10"
      >
        {data.items.map((item, i) => (
          <StaggerItem as="li" key={item.id} className={`w-[72vw] shrink-0 snap-start xs:w-[60vw] sm:w-[42vw] lg:w-[calc((100%-3*1.75rem)/3.4)] ${i % 2 === 1 ? "lg:mt-12" : ""}`}>
            <Card item={item} index={i} />
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
