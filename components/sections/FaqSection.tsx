import Image from "next/image";
import AnimatedSection from "@/components/animations/AnimatedSection";
import ImageReveal from "@/components/animations/ImageReveal";
import Container from "@/components/common/Container";
import FAQAccordion from "@/components/common/FAQAccordion";
import InquiryButton from "@/components/common/InquiryButton";
import SectionHeader from "@/components/common/SectionHeader";
import FaqBrowser from "@/components/sections/FaqBrowser";
import type { FaqSectionData } from "@/types/template.type";

interface FaqSectionProps {
  data: FaqSectionData;
}

/** FAQ in a split (image + accordion) or full (tabs + search) layout. */
export default function FaqSection({ data }: FaqSectionProps) {
  if (data.layout === "split") {
    return (
      <section className="section-spacing">
        <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {data.image && (
            <div className="lg:sticky lg:top-28 lg:self-start">
              <ImageReveal className="aspect-[5/6] rounded-lg border border-line/70">
                <Image src={data.image.src} alt={data.image.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
              </ImageReveal>
            </div>
          )}
          <div>
            <SectionHeader subtitle={data.subtitle} title={data.title} description={data.description} align="left" />
            <AnimatedSection>
              <FAQAccordion items={data.categories.flatMap((c) => c.items)} defaultOpen={data.categories[0]?.items[0]?.id ?? null} />
            </AnimatedSection>
            {data.button && (
              <AnimatedSection className="mt-10">
                <InquiryButton text={data.button.text} url={data.button.url} />
              </AnimatedSection>
            )}
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="section-spacing">
      <Container>
        <SectionHeader subtitle={data.subtitle} title={data.title} description={data.description} />
        <AnimatedSection>
          <FaqBrowser categories={data.categories} searchable={data.searchable} searchPlaceholder={data.searchPlaceholder} emptyText={data.emptyText} />
        </AnimatedSection>
      </Container>
    </section>
  );
}
