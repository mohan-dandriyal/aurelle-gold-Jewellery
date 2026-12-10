import Image from "next/image";
import AnimatedSection from "@/components/animations/AnimatedSection";
import RevealHeading from "@/components/animations/RevealHeading";
import Container from "@/components/common/Container";
import InquiryButton from "@/components/common/InquiryButton";
import Ornament from "@/components/common/Ornament";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import type { CTAData } from "@/types/template.type";
import { contact } from "@/lib/data";

interface CTASectionProps {
  data: CTAData;
}

/** Inquiry call-to-action with Enquire Now + WhatsApp buttons. */
export default function CTASection({ data }: CTASectionProps) {
  const content = (
    <div className="mx-auto max-w-2xl text-center">
      <AnimatedSection y={12}>
        <Ornament variant="lotus" className="justify-center" />
        {data.subtitle && <p className="eyebrow mt-5">{data.subtitle}</p>}
      </AnimatedSection>
      <RevealHeading text={data.title} className="mt-4 text-4xl text-ivory sm:text-5xl lg:text-6xl" />
      {data.description && (
        <AnimatedSection delay={0.15} y={12}>
          <p className="mt-5 text-lg text-muted">{data.description}</p>
        </AnimatedSection>
      )}
      <AnimatedSection delay={0.25} className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <InquiryButton text={data.primaryButton.text} url={data.primaryButton.url} variant="solid" />
        <WhatsAppButton number={contact.whatsappNumber} text={data.whatsappText} label={data.whatsappLabel} />
      </AnimatedSection>
    </div>
  );

  if (data.layout === "image" && data.image) {
    return (
      <section className="theme-emerald relative overflow-hidden bg-ink section-spacing">
        <Image src={data.image} alt={data.imageAlt ?? ""} fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-ink/80" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-transparent to-ink" />
        <Container className="relative">{content}</Container>
      </section>
    );
  }

  return (
    <section className="section-spacing">
      <Container>
        <div className="theme-emerald relative overflow-hidden rounded-[2rem] bg-ink px-6 py-16 sm:px-12 lg:py-24">
          <div className="pointer-events-none absolute inset-0 opacity-40 [background:radial-gradient(60%_80%_at_85%_0%,rgb(220_188_120/0.35),transparent_65%),radial-gradient(50%_70%_at_0%_100%,rgb(220_188_120/0.18),transparent_70%)]" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-3 rounded-[1.6rem] border border-gold/25" aria-hidden="true" />
          {content}
        </div>
      </Container>
    </section>
  );
}
