import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import AnimatedSection from "@/components/animations/AnimatedSection";
import ImageReveal from "@/components/animations/ImageReveal";
import { StaggerGroup, StaggerItem } from "@/components/animations/Stagger";
import Container from "@/components/common/Container";
import InquiryButton from "@/components/common/InquiryButton";
import SectionHeader from "@/components/common/SectionHeader";
import type { EditorialFeatureData } from "@/types/template.type";
import { cn } from "@/lib/utils";

interface EditorialFeatureProps {
  data: EditorialFeatureData;
}

/** One large featured image with three smaller editorial pieces. */
export default function EditorialFeature({ data }: EditorialFeatureProps) {
  return (
    <section className="section-spacing">
      <Container>
        <SectionHeader subtitle={data.subtitle} title={data.title} description={data.description} />
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className={cn("lg:col-span-7", data.reverse && "lg:order-2")}>
            <Link href={data.featured.url} className="theme-dark group relative block h-full overflow-hidden rounded-lg border border-line/70">
              <ImageReveal className="h-full min-h-[420px] lg:min-h-[620px]" direction={data.reverse ? "right" : "left"}>
                <Image src={data.featured.image} alt={data.featured.alt} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
              </ImageReveal>
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
              <div className="absolute inset-x-6 bottom-6 sm:inset-x-10 sm:bottom-10">
                <p className="eyebrow">Featured</p>
                <h3 className="mt-3 font-display text-5xl text-ivory sm:text-6xl">{data.featured.title}</h3>
                <p className="mt-2 max-w-sm font-editorial text-lg italic text-gold-light">{data.featured.text}</p>
              </div>
            </Link>
          </div>
          <StaggerGroup className="grid gap-6 lg:col-span-5">
            {data.items.map((item, i) => (
              <StaggerItem key={item.id}>
                <Link href={item.url} className="group card-frame grid grid-cols-[38%_1fr] items-center overflow-hidden rounded-lg transition-colors hover:border-gold/70 sm:grid-cols-[42%_1fr]">
                  <div className="relative aspect-square overflow-hidden">
                    <Image src={item.image} alt={item.alt} fill sizes="(min-width: 1024px) 18vw, 40vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  </div>
                  <div className="p-5 sm:p-7">
                    <p className="font-display text-sm text-gold-antique">0{i + 1}</p>
                    <h3 className="mt-1 font-display text-2xl text-ivory sm:text-3xl">{item.title}</h3>
                    <p className="mt-2 text-sm text-muted">{item.text}</p>
                    <ArrowUpRight className="mt-4 h-5 w-5 text-gold transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" />
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
        {data.button && (
          <AnimatedSection className="mt-12 flex justify-center">
            <InquiryButton text={data.button.text} url={data.button.url} />
          </AnimatedSection>
        )}
      </Container>
    </section>
  );
}
