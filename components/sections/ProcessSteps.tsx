import Image from "next/image";
import { Check } from "lucide-react";
import AnimatedSection from "@/components/animations/AnimatedSection";
import ImageReveal from "@/components/animations/ImageReveal";
import { StaggerGroup, StaggerItem } from "@/components/animations/Stagger";
import Container from "@/components/common/Container";
import InquiryButton from "@/components/common/InquiryButton";
import SectionHeader from "@/components/common/SectionHeader";
import type { ProcessStepsData } from "@/types/template.type";
import { cn } from "@/lib/utils";

interface ProcessStepsProps {
  data: ProcessStepsData;
}

/** Craft/process storytelling in four layouts: cards, alternating, numbered and timeline. */
export default function ProcessSteps({ data }: ProcessStepsProps) {
  return (
    <section className={cn("section-spacing", data.layout !== "alternating" && "bg-ink-2")}>
      <Container>
        <SectionHeader subtitle={data.subtitle} title={data.title} description={data.description} />
        {data.layout === "cards" && <Cards data={data} />}
        {data.layout === "alternating" && <Alternating data={data} />}
        {data.layout === "numbered" && <Numbered data={data} />}
        {data.layout === "timeline" && <Timeline data={data} />}
        {data.button && (
          <AnimatedSection className="mt-14 flex justify-center">
            <InquiryButton text={data.button.text} url={data.button.url} />
          </AnimatedSection>
        )}
      </Container>
    </section>
  );
}

function Cards({ data }: ProcessStepsProps) {
  return (
    <StaggerGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {data.steps.map((step) => (
        <StaggerItem key={step.id} className="group card-frame overflow-hidden rounded-lg">
          {step.image && (
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image src={step.image} alt={step.alt ?? step.title} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
          )}
          <div className="p-6">
            <p className="font-display text-3xl text-gold-antique">{step.number}</p>
            <h3 className="mt-2 font-display text-2xl text-ivory">{step.title}</h3>
            <p className="mt-2 text-sm text-muted">{step.description}</p>
          </div>
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}

function Alternating({ data }: ProcessStepsProps) {
  return (
    <div className="space-y-16 lg:space-y-18">
      {data.steps.map((step, i) => {
        const flip = i % 2 === 1;
        return (
          <div key={step.id} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
            {step.image && (
              <ImageReveal direction={flip ? "right" : "left"} className={cn("aspect-[3/2] rounded-lg border border-line/70", flip && "lg:order-2")}>
                <Image src={step.image} alt={step.alt ?? step.title} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </ImageReveal>
            )}
            <AnimatedSection className={cn(flip && "lg:order-1")}>
              <p className="font-display text-7xl leading-none text-gold-antique/40">{step.number}</p>
              <h3 className="mt-2 font-display text-4xl text-ivory sm:text-5xl">{step.title}</h3>
              <p className="mt-4 max-w-md text-lg text-muted">{step.description}</p>
              {step.points && (
                <ul className="mt-6 space-y-2">
                  {step.points.map((p) => (
                    <li key={p} className="flex items-center gap-3 text-sm text-ivory/85">
                      <Check className="h-4 w-4 text-gold" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              )}
            </AnimatedSection>
          </div>
        );
      })}
    </div>
  );
}

function Numbered({ data }: ProcessStepsProps) {
  return (
    <StaggerGroup as="ul" className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
      <span className="absolute left-0 right-0 top-9 hidden h-px bg-gradient-to-r from-transparent via-gold-antique/60 to-transparent lg:block" aria-hidden="true" />
      {data.steps.map((step) => (
        <StaggerItem as="li" key={step.id} className="relative text-center">
          <span className="relative mx-auto grid h-[72px] w-[72px] place-items-center rounded-full border border-gold/70 bg-ink font-display text-2xl text-gold-light">
            {step.number}
          </span>
          <h3 className="mt-6 font-display text-2xl text-ivory">{step.title}</h3>
          <p className="mx-auto mt-2 max-w-[16rem] text-sm text-muted">{step.description}</p>
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}

function Timeline({ data }: ProcessStepsProps) {
  return (
    <div className={cn("grid gap-12", data.image && "lg:grid-cols-2 lg:gap-20")}>
      <StaggerGroup as="ul" className="relative space-y-10 border-l border-gold-antique/50 pl-10">
        {data.steps.map((step) => (
          <StaggerItem as="li" key={step.id} className="relative">
            <span className="absolute -left-[3.05rem] top-1 grid h-5 w-5 place-items-center rounded-full border border-gold bg-ink" aria-hidden="true">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            </span>
            <p className="eyebrow">Step {step.number}</p>
            <h3 className="mt-2 font-display text-3xl text-ivory">{step.title}</h3>
            <p className="mt-2 text-muted">{step.description}</p>
          </StaggerItem>
        ))}
      </StaggerGroup>
      {data.image && (
        <ImageReveal className="aspect-[3/2] self-center rounded-lg border border-line/70 lg:sticky lg:top-32">
          <Image src={data.image.src} alt={data.image.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </ImageReveal>
      )}
    </div>
  );
}
