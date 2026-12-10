import Image from "next/image";
import AnimatedSection from "@/components/animations/AnimatedSection";
import ImageReveal from "@/components/animations/ImageReveal";
import { StaggerGroup, StaggerItem } from "@/components/animations/Stagger";
import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import type { InfoGuideData } from "@/types/template.type";
import { cn } from "@/lib/utils";

interface InfoGuideProps {
  data: InfoGuideData;
}

/** Educational guides — 4Cs cards, size tables, material info, selection steps, care by metal. */
export default function InfoGuide({ data }: InfoGuideProps) {
  return (
    <section className={cn("section-spacing", (data.layout === "cards" || data.layout === "table") && "bg-ink-2")}>
      <Container>
        <SectionHeader subtitle={data.subtitle} title={data.title} description={data.description} />
        {data.layout === "cards" && <CardsLayout data={data} />}
        {data.layout === "table" && <TableLayout data={data} />}
        {data.layout === "split" && <SplitLayout data={data} />}
        {data.layout === "steps" && <StepsLayout data={data} />}
        {data.layout === "media" && <MediaLayout data={data} />}
        {data.note && <p className="mt-8 text-center text-xs text-gold-antique">{data.note}</p>}
      </Container>
    </section>
  );
}

function CardsLayout({ data }: InfoGuideProps) {
  const grid = (
    <StaggerGroup className={cn("grid gap-5 sm:grid-cols-2", !data.image && "lg:grid-cols-4")}>
      {data.items.map((item) => (
        <StaggerItem key={item.id} className="card-frame group relative overflow-hidden rounded-lg p-7">
          <span className="font-display text-6xl leading-none text-gold-gradient">{item.label}</span>
          <h3 className="mt-5 font-display text-2xl text-ivory">{item.title}</h3>
          <p className="mt-2 text-sm text-muted">{item.text}</p>
          <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-700 group-hover:scale-x-100" aria-hidden="true" />
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
  if (!data.image) return grid;
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
      <ImageReveal className="aspect-[5/6] rounded-lg border border-line/70">
        <Image src={data.image.src} alt={data.image.alt} fill sizes="(min-width: 1024px) 38vw, 100vw" className="object-cover" />
      </ImageReveal>
      {grid}
    </div>
  );
}

function TableLayout({ data }: InfoGuideProps) {
  return (
    <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
      <StaggerGroup as="ul" className="space-y-4">
        {data.items.map((item) => (
          <StaggerItem as="li" key={item.id} className="card-frame rounded-lg p-6">
            <p className="eyebrow">{item.label}</p>
            <h3 className="mt-2 font-display text-2xl text-ivory">{item.title}</h3>
            <p className="mt-1 text-sm text-muted">{item.text}</p>
          </StaggerItem>
        ))}
      </StaggerGroup>
      {data.table && (
        <AnimatedSection className="overflow-x-auto rounded-lg border border-line/70">
          <table className="w-full min-w-[520px] border-collapse text-left text-sm">
            <caption className="bg-card px-5 py-4 text-left font-display text-xl text-gold-light">{data.table.caption}</caption>
            <thead>
              <tr className="bg-burgundy/40">
                {data.table.headers.map((h) => (
                  <th key={h} scope="col" className="px-5 py-3 text-xs font-normal uppercase tracking-[0.15em] text-gold-light">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.table.rows.map((row) => (
                <tr key={row.join("-")} className="border-t border-line/50 transition-colors odd:bg-ink/40 hover:bg-card">
                  {row.map((cell, i) => (
                    <td key={i} className={cn("px-5 py-3", i === 0 ? "font-medium text-ivory" : "text-muted")}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </AnimatedSection>
      )}
    </div>
  );
}

function SplitLayout({ data }: InfoGuideProps) {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
      <StaggerGroup as="ul" className="divide-y divide-line/60 border-y border-line/60">
        {data.items.map((item) => (
          <StaggerItem as="li" key={item.id} className="grid gap-2 py-6 sm:grid-cols-[150px_1fr] sm:gap-6">
            <p className="eyebrow pt-1.5">{item.label}</p>
            <div>
              <h3 className="font-display text-2xl text-ivory">{item.title}</h3>
              <p className="mt-1 text-muted">{item.text}</p>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>
      {data.image && (
        <ImageReveal className="aspect-[5/6] rounded-lg border border-line/70" direction="right">
          <Image src={data.image.src} alt={data.image.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
        </ImageReveal>
      )}
    </div>
  );
}

function StepsLayout({ data }: InfoGuideProps) {
  return (
    <StaggerGroup as="ol" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {data.items.map((item, i) => (
        <StaggerItem as="li" key={item.id} className="relative rounded-lg border border-line/70 bg-gradient-to-b from-card to-ink p-7">
          <span className="font-display text-sm uppercase tracking-[0.3em] text-gold">{item.label}</span>
          <h3 className="mt-4 font-display text-2xl text-ivory">{item.title}</h3>
          <p className="mt-2 text-sm text-muted">{item.text}</p>
          {i < data.items.length - 1 && <span className="absolute -right-3 top-1/2 hidden h-px w-6 bg-gold-antique lg:block" aria-hidden="true" />}
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}

function MediaLayout({ data }: InfoGuideProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {data.items.map((item, i) => (
        <AnimatedSection key={item.id} delay={(i % 2) * 0.1} className="group card-frame grid overflow-hidden rounded-lg sm:grid-cols-[40%_1fr]">
          {item.image && (
            <div className="relative aspect-[4/3] overflow-hidden sm:aspect-auto sm:min-h-[260px]">
              <Image src={item.image} alt={item.alt ?? item.title} fill sizes="(min-width: 768px) 20vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
          )}
          <div className="p-6 sm:p-8">
            <p className="eyebrow">{item.label}</p>
            <h3 className="mt-3 font-display text-3xl text-ivory">{item.title}</h3>
            <p className="mt-3 text-muted">{item.text}</p>
          </div>
        </AnimatedSection>
      ))}
    </div>
  );
}
