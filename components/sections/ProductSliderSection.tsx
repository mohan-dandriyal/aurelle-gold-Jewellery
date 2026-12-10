import Container from "@/components/common/Container";
import InquiryButton from "@/components/common/InquiryButton";
import SectionHeader from "@/components/common/SectionHeader";
import ProductSlider from "@/components/jewellery/ProductSlider";
import type { GridItem } from "@/components/jewellery/JewelleryGrid";
import type { ProductSliderData } from "@/types/template.type";
import { getJewelleryList } from "@/lib/data";

interface ProductSliderSectionProps {
  data: ProductSliderData;
}

/** "New Arrivals"-style section with a Swiper of jewellery cards. */
export default function ProductSliderSection({ data }: ProductSliderSectionProps) {
  const items: GridItem[] = getJewelleryList(data.items).map(({ slug, name, typeLabel, collectionLabel, image, imageAlt, tags }) => ({
    slug, name, typeLabel, collectionLabel, image, imageAlt, tags,
  }));
  return (
    <section className="overflow-hidden section-spacing">
      <Container>
        <SectionHeader subtitle={data.subtitle} title={data.title} description={data.description} align="left" />
        <ProductSlider items={items} cardVariant="overlay" />
        {data.button && (
          <div className="mt-4 flex justify-center">
            <InquiryButton text={data.button.text} url={data.button.url} />
          </div>
        )}
      </Container>
    </section>
  );
}
