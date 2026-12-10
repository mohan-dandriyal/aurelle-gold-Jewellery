import AnimatedSection from "@/components/animations/AnimatedSection";
import Container from "@/components/common/Container";
import InquiryButton from "@/components/common/InquiryButton";
import SectionHeader from "@/components/common/SectionHeader";
import ImageGallery from "@/components/jewellery/ImageGallery";
import type { MasonryGalleryData } from "@/types/template.type";

interface MasonryGalleryProps {
  data: MasonryGalleryData;
}

/** Masonry gallery section with optional filter tabs and lightbox. */
export default function MasonryGallery({ data }: MasonryGalleryProps) {
  return (
    <section className="section-spacing">
      <Container>
        <SectionHeader subtitle={data.subtitle} title={data.title} description={data.description} />
        <ImageGallery images={data.images} filters={data.filters} />
        {data.button && (
          <AnimatedSection className="mt-12 flex justify-center">
            <InquiryButton text={data.button.text} url={data.button.url} />
          </AnimatedSection>
        )}
      </Container>
    </section>
  );
}
