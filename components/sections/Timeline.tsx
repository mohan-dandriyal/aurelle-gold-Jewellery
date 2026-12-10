import Image from "next/image";
import AnimatedSection from "@/components/animations/AnimatedSection";
import ImageReveal from "@/components/animations/ImageReveal";
import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import type { TimelineData } from "@/types/template.type";
import { cn } from "@/lib/utils";

interface TimelineProps {
  data: TimelineData;
}

/** Brand journey told in alternating chapters along a central gold line. */
export default function Timeline({ data }: TimelineProps) {
  return (
    <section className="bg-ink-2 section-spacing">
      <Container>
        <SectionHeader subtitle={data.subtitle} title={data.title} description={data.description} />
        <ol className="relative">
          <span className="absolute bottom-0 left-4 top-0 w-px bg-gradient-to-b from-transparent via-gold-antique/70 to-transparent md:left-1/2" aria-hidden="true" />
          {data.items.map((item, i) => {
            const right = i % 2 === 1;
            return (
              <li key={item.id} className="relative grid gap-6 pb-16 pl-12 last:pb-0 md:grid-cols-2 md:gap-16 md:pl-0">
                <span className="absolute left-4 top-2 z-10 grid h-4 w-4 -translate-x-1/2 place-items-center rounded-full border border-gold bg-ink md:left-1/2" aria-hidden="true">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                </span>
                <AnimatedSection className={cn("md:pt-0", right ? "md:order-2 md:pl-4" : "md:pr-4 md:text-right")}>
                  <p className="eyebrow">{item.label}</p>
                  <h3 className="mt-3 font-display text-4xl text-ivory">{item.title}</h3>
                  <p className={cn("mt-3 max-w-md text-muted", !right && "md:ml-auto")}>{item.text}</p>
                </AnimatedSection>
                <ImageReveal direction={right ? "left" : "right"} className={cn("aspect-[3/2] rounded-lg border border-line/70", right && "md:order-1")}>
                  <Image src={item.image} alt={item.alt} fill sizes="(min-width: 768px) 45vw, 90vw" className="object-cover" />
                </ImageReveal>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
