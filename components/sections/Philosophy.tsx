import Image from "next/image";
import AnimatedSection from "@/components/animations/AnimatedSection";
import ImageReveal from "@/components/animations/ImageReveal";
import { StaggerGroup, StaggerItem } from "@/components/animations/Stagger";
import Container from "@/components/common/Container";
import Ornament from "@/components/common/Ornament";
import SectionHeader from "@/components/common/SectionHeader";
import type { PhilosophyData } from "@/types/template.type";

interface PhilosophyProps {
  data: PhilosophyData;
}

/** Brand philosophy: mission/vision cards, a full-width quote, or image + quote. */
export default function Philosophy({ data }: PhilosophyProps) {
  if (data.layout === "quote") {
    return (
      <section className="relative overflow-hidden section-spacing">
        {data.image && <Image src={data.image.src} alt="" fill sizes="100vw" className="object-cover opacity-40" />}
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/60 to-ink" />
        <Container className="relative text-center">
          <AnimatedSection>
            <p className="eyebrow">{data.subtitle}</p>
            <h2 className="mt-4 text-4xl text-ivory sm:text-5xl">{data.title}</h2>
            <Ornament variant="lotus" className="mt-8 justify-center" />
          </AnimatedSection>
          <AnimatedSection delay={0.15}>
            <blockquote className="mx-auto mt-10 max-w-4xl font-editorial text-2xl italic leading-snug text-gold-light sm:text-3xl lg:text-[2.6rem]">
              “{data.quote}”
            </blockquote>
            {data.attribution && <p className="mt-8 text-xs uppercase tracking-[0.3em] text-muted">— {data.attribution}</p>}
          </AnimatedSection>
        </Container>
      </section>
    );
  }

  if (data.layout === "split") {
    return (
      <section className="section-spacing">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {data.image && (
            <ImageReveal className="aspect-[5/6] rounded-lg border border-line/70" direction="left">
              <Image src={data.image.src} alt={data.image.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </ImageReveal>
          )}
          <div>
            <SectionHeader subtitle={data.subtitle} title={data.title} align="left" />
            <AnimatedSection>
              <blockquote className="border-l border-gold pl-6 font-editorial text-2xl italic leading-snug text-gold-light sm:text-3xl">“{data.quote}”</blockquote>
              {data.attribution && <p className="mt-6 pl-6 text-xs uppercase tracking-[0.3em] text-muted">— {data.attribution}</p>}
            </AnimatedSection>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="bg-ink-2 section-spacing">
      <Container className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <div>
          <SectionHeader subtitle={data.subtitle} title={data.title} align="left" />
          <StaggerGroup className="grid gap-5 sm:grid-cols-2">
            {data.items?.map((item, i) => (
              <StaggerItem key={item.id} className="card-frame relative rounded-lg p-8">
                <span className="absolute right-6 top-4 font-display text-6xl text-gold-antique/25" aria-hidden="true">
                  0{i + 1}
                </span>
                <h3 className="font-display text-3xl text-gold-light">{item.title}</h3>
                <p className="mt-4 text-muted">{item.text}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
        {data.image && (
          <ImageReveal className="aspect-[5/6] rounded-lg border border-line/70" direction="right">
            <Image src={data.image.src} alt={data.image.alt} fill sizes="(min-width: 1024px) 35vw, 100vw" className="object-cover" />
          </ImageReveal>
        )}
      </Container>
    </section>
  );
}
