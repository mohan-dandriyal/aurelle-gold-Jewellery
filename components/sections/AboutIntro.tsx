import Image from "next/image";
import AnimatedSection from "@/components/animations/AnimatedSection";
import ImageReveal from "@/components/animations/ImageReveal";
import Parallax from "@/components/animations/Parallax";
import Container from "@/components/common/Container";
import InquiryButton from "@/components/common/InquiryButton";
import SectionHeader from "@/components/common/SectionHeader";
import type { AboutIntroData } from "@/types/template.type";
import { cn } from "@/lib/utils";

interface AboutIntroProps {
  data: AboutIntroData;
}

/** Asymmetrical two-column story block with overlapping imagery. */
export default function AboutIntro({ data }: AboutIntroProps) {
  return (
    <section className="relative overflow-hidden section-spacing">
      <Container className={cn("grid items-center gap-14 lg:grid-cols-12 lg:gap-10")}>
        <div className={cn("relative lg:col-span-6", data.reverse && "lg:order-2 lg:col-start-7")}>
          <div className={cn("relative w-[86%]", data.reverse && "ml-auto")}>
            <ImageReveal className="aspect-[4/5] rounded-lg border border-line/70" direction={data.reverse ? "right" : "left"}>
              <Parallax className="h-full w-full" offset={50}>
                <Image src={data.images.main.src} alt={data.images.main.alt} fill sizes="(min-width: 1024px) 42vw, 86vw" className="object-cover" />
              </Parallax>
            </ImageReveal>
          </div>
          <AnimatedSection
            delay={0.3}
            className={cn(
              "absolute -bottom-10 w-[48%] rounded-lg border border-gold-antique/70 bg-ink p-2 sm:-bottom-12",
              data.reverse ? "left-0" : "right-0"
            )}
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-md">
              <Image src={data.images.secondary.src} alt={data.images.secondary.alt} fill sizes="(min-width: 1024px) 24vw, 48vw" className="object-cover" />
            </div>
          </AnimatedSection>
          {data.badge && (
            <p
              className={cn(
                "absolute top-8 hidden origin-top-left text-[0.65rem] uppercase tracking-[0.5em] text-gold-antique sm:block",
                data.reverse ? "left-2 -rotate-90 translate-y-48" : "right-0 rotate-90 translate-x-6"
              )}
              aria-hidden="true"
            >
              {data.badge}
            </p>
          )}
        </div>

        <div className={cn("pt-10 lg:col-span-5 lg:pt-0", data.reverse ? "lg:order-1 lg:col-start-1" : "lg:col-start-8")}>
          <SectionHeader subtitle={data.subtitle} title={data.title} align="left" className="mb-8 md:mb-8" />
          <AnimatedSection delay={0.1}>
            {data.paragraphs.map((p, i) => (
              <p key={i} className={cn("text-muted", i > 0 && "mt-4", i === 0 && "text-lg text-ivory/90")}>
                {p}
              </p>
            ))}
          </AnimatedSection>
          {data.highlights && (
            <AnimatedSection delay={0.2} className="mt-8 grid gap-6 border-t border-line/60 pt-8 sm:grid-cols-2">
              {data.highlights.map((h) => (
                <div key={h.id}>
                  <p className="font-display text-2xl text-gold-light">{h.title}</p>
                  <p className="mt-1 text-sm text-muted">{h.text}</p>
                </div>
              ))}
            </AnimatedSection>
          )}
          {data.button && (
            <AnimatedSection delay={0.3} className="mt-10">
              <InquiryButton text={data.button.text} url={data.button.url} />
            </AnimatedSection>
          )}
        </div>
      </Container>
    </section>
  );
}
