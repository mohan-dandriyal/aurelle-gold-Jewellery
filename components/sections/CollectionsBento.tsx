import { StaggerGroup, StaggerItem } from "@/components/animations/Stagger";
import Container from "@/components/common/Container";
import InquiryButton from "@/components/common/InquiryButton";
import SectionHeader from "@/components/common/SectionHeader";
import CollectionCard from "@/components/jewellery/CollectionCard";
import type { CollectionsBentoData } from "@/types/template.type";
import { cn } from "@/lib/utils";

interface CollectionsBentoProps {
  data: CollectionsBentoData;
}

const SPAN: Record<CollectionsBentoData["items"][number]["size"], string> = {
  large: "sm:col-span-2 lg:row-span-2 min-h-[380px]",
  tall: "lg:row-span-2 min-h-[380px]",
  small: "min-h-[260px]",
  wide: "sm:col-span-2 lg:col-span-4 min-h-[300px]",
};

/** Editorial bento grid of collections with varied tile sizes. */
export default function CollectionsBento({ data }: CollectionsBentoProps) {
  return (
    <section className="bg-ink-2 section-spacing">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader subtitle={data.subtitle} title={data.title} description={data.description} align="left" className="mb-0 md:mb-0" />
          {data.button && <InquiryButton text={data.button.text} url={data.button.url} className="shrink-0" />}
        </div>
        <StaggerGroup className="mt-12 grid auto-rows-[minmax(260px,auto)] gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {data.items.map((item) => (
            <StaggerItem key={item.id} className={cn(SPAN[item.size])}>
              <CollectionCard
                title={item.title}
                subtitle={item.subtitle}
                url={item.url}
                image={item.image}
                alt={item.alt}
                emphasis={item.size === "large" || item.size === "wide" ? "large" : "normal"}
                sizes={item.size === "wide" ? "100vw" : item.size === "large" ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
              />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
