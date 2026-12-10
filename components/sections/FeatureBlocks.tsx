import Image from "next/image";
import AnimatedSection from "@/components/animations/AnimatedSection";
import ImageReveal from "@/components/animations/ImageReveal";
import { StaggerGroup, StaggerItem } from "@/components/animations/Stagger";
import Container from "@/components/common/Container";
import Icon from "@/components/common/Icon";
import InquiryButton from "@/components/common/InquiryButton";
import SectionHeader from "@/components/common/SectionHeader";
import type { FeatureBlocksData } from "@/types/template.type";
import { cn } from "@/lib/utils";

interface FeatureBlocksProps {
  data: FeatureBlocksData;
}

/** Icon feature blocks in grid, split, list or compact layouts. */
export default function FeatureBlocks({ data }: FeatureBlocksProps) {
  const avoid = data.tone === "avoid";

  if (data.layout === "split") {
    return (
      <section className="section-spacing">
        <Container className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {data.image && (
            <ImageReveal className="aspect-[5/6] rounded-lg border border-line/70">
              <Image src={data.image.src} alt={data.image.alt} fill sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover" />
            </ImageReveal>
          )}
          <div>
            <SectionHeader subtitle={data.subtitle} title={data.title} description={data.description} align="left" />
            <StaggerGroup className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
              {data.items.map((item) => (
                <StaggerItem key={item.id} className="border-t border-line/60 pt-6">
                  <Icon name={item.icon} className="h-7 w-7 text-gold" />
                  <h3 className="mt-4 font-display text-2xl text-ivory">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted">{item.description}</p>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </Container>
      </section>
    );
  }

  if (data.layout === "list") {
    return (
      <section className={cn("section-spacing", avoid ? "bg-burgundy/20" : "bg-ink-2")}>
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <SectionHeader subtitle={data.subtitle} title={data.title} description={data.description} align="left" className="lg:sticky lg:top-32" />
            {data.button && <InquiryButton text={data.button.text} url={data.button.url} />}
          </div>
          <StaggerGroup as="ul" className="divide-y divide-line/60 border-y border-line/60">
            {data.items.map((item) => (
              <StaggerItem as="li" key={item.id} className="flex gap-5 py-6">
                <span className={cn("grid h-12 w-12 shrink-0 place-items-center rounded-full border", avoid ? "border-rose-line/70 text-rose" : "border-gold/60 text-gold")}>
                  <Icon name={item.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-2xl text-ivory">{item.title}</h3>
                  <p className="mt-1 text-muted">{item.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>
    );
  }

  if (data.layout === "compact") {
    return (
      <section className="section-spacing">
        <Container>
          <SectionHeader subtitle={data.subtitle} title={data.title} description={data.description} />
          <StaggerGroup className="grid divide-y divide-line/60 border-y border-line/60 md:grid-cols-3 md:divide-x md:divide-y-0">
            {data.items.map((item) => (
              <StaggerItem key={item.id} className="px-6 py-10 text-center">
                <Icon name={item.icon} className="mx-auto h-8 w-8 text-gold" />
                <h3 className="mt-5 font-display text-3xl text-ivory">{item.title}</h3>
                <p className="mx-auto mt-3 max-w-xs text-muted">{item.description}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>
    );
  }

  return (
    <section className="relative section-spacing">
      <Container>
        <SectionHeader subtitle={data.subtitle} title={data.title} description={data.description} />
        <StaggerGroup className="grid gap-px overflow-hidden rounded-xl border border-line/70 bg-line/60 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((item) => (
            <StaggerItem key={item.id} className="group bg-ink p-8 text-center transition-colors duration-500 hover:bg-card sm:p-10">
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-gold/50 text-gold transition-colors duration-500 group-hover:border-gold group-hover:text-gold-light">
                <Icon name={item.icon} className="h-7 w-7" />
              </span>
              <h3 className="mt-6 font-display text-2xl text-ivory">{item.title}</h3>
              <p className="mx-auto mt-3 max-w-xs text-sm text-muted">{item.description}</p>
            </StaggerItem>
          ))}
        </StaggerGroup>
        {data.button && (
          <AnimatedSection className="mt-12 flex justify-center">
            <InquiryButton text={data.button.text} url={data.button.url} />
          </AnimatedSection>
        )}
      </Container>
    </section>
  );
}
