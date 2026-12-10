import Image from "next/image";
import AnimatedSection from "@/components/animations/AnimatedSection";
import ImageReveal from "@/components/animations/ImageReveal";
import RevealHeading from "@/components/animations/RevealHeading";
import Breadcrumb from "@/components/common/Breadcrumb";
import Container from "@/components/common/Container";
import Ornament from "@/components/common/Ornament";
import type { BreadcrumbData } from "@/types/template.type";
import { cn } from "@/lib/utils";

interface InnerPageHeroProps {
  data: BreadcrumbData;
  /** Override the title (used by dynamic jewellery pages). */
  title?: string;
}

const bannerHeight = "h-[360px] sm:h-[420px] lg:h-[480px]";

/** Inner-page banner with shared responsive sizing. */
export default function InnerPageHero({ data, title }: InnerPageHeroProps) {
  const heading = title ?? data.title;

  if (data.layout === "split") {
    return (
      <section className={cn("velvet-bg relative overflow-hidden", bannerHeight)}>
        <Container className="grid h-full items-center gap-4 py-5 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <AnimatedSection y={10}>
              <Breadcrumb paths={data.paths} />
            </AnimatedSection>
            <RevealHeading as="h1" immediate text={heading} className="mt-6 text-5xl text-ivory sm:text-6xl xl:text-7xl" />
            {data.subtitle && (
              <AnimatedSection delay={0.3} y={14}>
                <p className="mt-4 font-editorial text-2xl italic text-gold-light">{data.subtitle}</p>
              </AnimatedSection>
            )}
            {data.description && (
              <AnimatedSection delay={0.4} y={14}>
                <p className="mt-5 max-w-md text-muted">{data.description}</p>
              </AnimatedSection>
            )}
            <AnimatedSection delay={0.45} y={10}>
              <Ornament className="mt-8" />
            </AnimatedSection>
          </div>
          <div className="relative">
            <div className="absolute -inset-3 rounded-lg border border-gold-antique/40" aria-hidden="true" />
            <ImageReveal direction="left" className="relative h-28 rounded-lg sm:h-40 lg:h-80">
              <Image src={data.bgImage} alt={data.bgAlt} fill priority sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
            </ImageReveal>
          </div>
        </Container>
      </section>
    );
  }

  if (data.layout === "framed") {
    return (
      <section className={cn("relative bg-ink", bannerHeight)}>
        <Container className="h-full py-5">
          <div className="theme-espresso relative h-full overflow-hidden rounded-xl border border-gold-antique/50">
            <div className="relative h-full">
              <Image src={data.bgImage} alt={data.bgAlt} fill priority sizes="100vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink from-10% via-ink/65 via-50% to-ink/25" />
            </div>
            <div className="absolute inset-0 flex flex-col items-center justify-end p-6 pb-10 text-center sm:p-10">
              <Breadcrumb paths={data.paths} />
              <RevealHeading as="h1" immediate text={heading} className="mt-5 text-5xl text-ivory sm:text-6xl xl:text-7xl" />
              {data.subtitle && <p className="mt-3 font-editorial text-xl italic text-gold-light sm:text-2xl">{data.subtitle}</p>}
            </div>
            <div className="pointer-events-none absolute inset-3 rounded-lg border border-gold/25" aria-hidden="true" />
          </div>
        </Container>
      </section>
    );
  }

  const cinematic = data.layout === "cinematic";
  const centered = data.layout === "centered";

  return (
    <section
      className={cn(
        "theme-espresso relative flex overflow-hidden bg-ink",
        bannerHeight,
        cinematic ? "items-end pb-9 lg:pb-14" : "items-center"
      )}
    >
      <Image src={data.bgImage} alt={data.bgAlt} fill priority sizes="100vw" className={cn("object-cover", !cinematic && "opacity-55")} />
      {/* Warm scrim: darkest behind the text (left), fading out so the jewellery stays visible */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0",
          cinematic ? "bg-gradient-to-r from-ink/95 from-10% via-ink/75 via-45% to-ink/10" : "bg-ink/60"
        )}
      />
      {/* Edge shading keeps the banner text legible. */}
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink from-0% via-transparent via-40% to-ink/75" />
      {/* Soft gold glow for warmth */}
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_85%,rgb(220_188_120/0.14),transparent_55%)]" />
      <Container className={cn("relative pt-9 lg:pt-5", !cinematic && "text-center")}>
        <div className={cn(cinematic ? "max-w-2xl" : "mx-auto max-w-3xl")}>
          <AnimatedSection y={10} className={cn(!cinematic && "flex justify-center")}>
            <Breadcrumb paths={data.paths} />
          </AnimatedSection>
          {centered && <Ornament variant="lotus" className="mt-8 justify-center" />}
          <RevealHeading as="h1" immediate text={heading} className="mt-5 text-4xl text-ivory sm:text-6xl xl:text-[5.2rem]" />
          {data.subtitle && (
            <AnimatedSection delay={0.35} y={14}>
              <p className="mt-4 font-editorial text-2xl italic text-gold-light sm:text-3xl">{data.subtitle}</p>
            </AnimatedSection>
          )}
          {data.description && (
            <AnimatedSection delay={0.45} y={14}>
              <p className="mt-4 text-muted">{data.description}</p>
            </AnimatedSection>
          )}
          {!cinematic && <Ornament className="mt-8 justify-center" />}
        </div>
      </Container>
    </section>
  );
}
