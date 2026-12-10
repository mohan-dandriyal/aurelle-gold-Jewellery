import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import JewelleryGrid, { type GridItem } from "@/components/jewellery/JewelleryGrid";
import type { JewelleryShowcaseData } from "@/types/template.type";
import { getJewelleryList } from "@/lib/data";

interface JewelleryShowcaseProps {
  data: JewelleryShowcaseData;
}

/** Product grid section with optional filters/search (all client-side). */
export default function JewelleryShowcase({ data }: JewelleryShowcaseProps) {
  const items: GridItem[] = getJewelleryList(data.items).map(({ slug, name, typeLabel, collectionLabel, image, imageAlt, tags }) => ({
    slug, name, typeLabel, collectionLabel, image, imageAlt, tags,
  }));
  return (
    <section className="section-spacing">
      <Container>
        <SectionHeader subtitle={data.subtitle} title={data.title} description={data.description} />
        <JewelleryGrid items={items} filters={data.filters} searchable={data.searchable} columns={data.columns} layout={data.layout} limit={data.limit} />
      </Container>
    </section>
  );
}
