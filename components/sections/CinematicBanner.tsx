import Image from "next/image";
import AnimatedSection from "@/components/animations/AnimatedSection";
import Parallax from "@/components/animations/Parallax";
import RevealHeading from "@/components/animations/RevealHeading";
import Container from "@/components/common/Container";
import InquiryButton from "@/components/common/InquiryButton";
import Ornament from "@/components/common/Ornament";
import type { CinematicBannerData } from "@/types/template.type";
import { cn } from "@/lib/utils";

interface CinematicBannerProps {
  data: CinematicBannerData;
}

/** Full-width parallax banner with minimal content. */
export default function CinematicBanner({ data }: CinematicBannerProps) {
  const align = data.align;
  return (
    <section className={cn("theme-emerald relative flex items-center overflow-hidden bg-ink", data.height === "tall" ? "min-h-[86svh]" : "min-h-[62svh]")}>
      <Parallax className="!absolute inset-0" offset={90}>
        <Image src={data.image} alt={data.alt} fill sizes="100vw" className="object-cover" />
      </Parallax>
      <div
        className={cn(
          "absolute inset-0",
          align === "right" && "bg-gradient-to-l from-ink via-ink/70 to-transparent",
          align === "left" && "bg-gradient-to-r from-ink via-ink/70 to-transparent",
          align === "center" && "bg-ink/60"
        )}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/60" />
      <Container className={cn("relative flex py-24", align === "right" && "justify-end", align === "center" && "justify-center text-center")}>
        <div className="max-w-lg">
          <AnimatedSection y={12}>
            <Ornament variant="lotus" className={cn(align === "center" && "justify-center")} />
            {data.subtitle && <p className="eyebrow mt-5">{data.subtitle}</p>}
          </AnimatedSection>
          <RevealHeading text={data.title} className="mt-4 text-5xl text-ivory sm:text-6xl" />
          {data.description && (
            <AnimatedSection delay={0.2} y={14}>
              <p className="mt-5 font-editorial text-xl italic text-gold-light">{data.description}</p>
            </AnimatedSection>
          )}
          {data.button && (
            <AnimatedSection delay={0.35} className="mt-9">
              <InquiryButton text={data.button.text} url={data.button.url} />
            </AnimatedSection>
          )}
        </div>
      </Container>
    </section>
  );
}
