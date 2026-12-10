import Image from "next/image";
import { Clock, ExternalLink } from "lucide-react";
import AnimatedSection from "@/components/animations/AnimatedSection";
import ImageReveal from "@/components/animations/ImageReveal";
import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import ContactForm from "@/components/sections/ContactForm";
import ContactInformation from "@/components/sections/ContactInformation";
import type { ContactSectionData } from "@/types/template.type";
import { contact } from "@/lib/data";

interface ContactSectionProps {
  data: ContactSectionData;
}

function mapEmbed({ latitude: lat, longitude: lng }: { latitude: number; longitude: number }) {
  const d = 0.008;
  const bbox = [lng - d, lat - d * 0.6, lng + d, lat + d * 0.6].map((n) => n.toFixed(5)).join("%2C");
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lng}`;
}

/** Contact block: compact (image + info + form) or full page (info cards, form, hours, map). */
export default function ContactSection({ data }: ContactSectionProps) {
  const formContact = { whatsappNumber: contact.whatsappNumber, email: contact.email, form: contact.form };

  if (data.layout === "compact") {
    return (
      <section id="enquiry" className="scroll-mt-24 bg-ink-2 py-16 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeader subtitle={data.subtitle} title={data.title} description={data.description} align="left" />
            <ImageReveal className="aspect-[16/10] rounded-lg border border-line/70">
              <Image src={data.image.src} alt={data.image.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </ImageReveal>
            <AnimatedSection className="mt-8">
              <ContactInformation contact={contact} showHours={data.showHours} />
            </AnimatedSection>
          </div>
          <AnimatedSection delay={0.15} className="lg:pt-24">
            <ContactForm form={data.form} contact={formContact} defaultInterest={data.defaultInterest} />
          </AnimatedSection>
        </Container>
      </section>
    );
  }

  const { map } = contact;
  return (
    <>
      <section id="enquiry" className="scroll-mt-24 py-16 lg:py-24">
        <Container>
          <SectionHeader subtitle={data.subtitle} title={data.title} description={data.description} />
          <AnimatedSection>
            <ContactInformation contact={contact} layout="cards" showHours={false} />
          </AnimatedSection>
          <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <div>
              <ImageReveal className="aspect-[4/3] rounded-lg border border-line/70">
                <Image src={data.image.src} alt={data.image.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
              </ImageReveal>
              {data.showHours && (
                <AnimatedSection className="card-frame mt-6 rounded-lg p-6">
                  <h3 className="flex items-center gap-3 font-display text-2xl text-ivory">
                    <Clock className="h-5 w-5 text-gold" aria-hidden="true" /> Business Hours
                  </h3>
                  <dl className="mt-4 space-y-2 text-sm">
                    {contact.hours.map((h) => (
                      <div key={h.id} className="flex justify-between gap-4 border-b border-line/40 pb-2">
                        <dt className="text-muted">{h.days}</dt>
                        <dd className="text-ivory">{h.time}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-6">
                    <WhatsAppButton number={contact.whatsappNumber} text={contact.whatsappDefaultText} label="WhatsApp for Appointments" />
                  </div>
                </AnimatedSection>
              )}
            </div>
            <AnimatedSection delay={0.1}>
              <ContactForm form={data.form} contact={formContact} defaultInterest={data.defaultInterest} />
            </AnimatedSection>
          </div>
        </Container>
      </section>

      {data.showMap && (
        <section aria-label="Showroom location" className="pb-16 lg:pb-24">
          <Container>
            <AnimatedSection className="overflow-hidden rounded-xl border border-line/70">
              <iframe
                title={map.label}
                src={mapEmbed(map)}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-[380px] w-full md:h-[460px]"
                style={{ filter: "grayscale(1) invert(0.9) sepia(0.35) contrast(0.9)" }}
              />
              <div className="flex flex-col items-start justify-between gap-3 bg-card px-6 py-4 sm:flex-row sm:items-center">
                <p className="text-sm text-muted">{map.label}</p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${map.latitude},${map.longitude}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold hover:text-gold-light"
                >
                  Open in Maps <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </AnimatedSection>
          </Container>
        </section>
      )}
    </>
  );
}
