import Image from "next/image";
import { Quote, Star } from "lucide-react";
import AnimatedSection from "@/components/animations/AnimatedSection";
import Container from "@/components/common/Container";
import InquiryButton from "@/components/common/InquiryButton";
import SectionHeader from "@/components/common/SectionHeader";
import { common } from "@/lib/data";
import type { TestimonialsData } from "@/types/template.type";

export default function Testimonials({ data }: { data: TestimonialsData }) {
  const items = common.testimonials.slice(0, data.limit);

  return (
    <section className="bg-ink-2 section-spacing">
      <Container>
        <SectionHeader subtitle={data.subtitle} title={data.title} description={data.description} />
        {data.notice && <p className="-mt-5 mb-8 text-center text-sm text-muted">{data.notice}</p>}

        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:pb-8 [&>li:nth-child(3n+2)]:lg:translate-y-8 [&>li:nth-child(3n+3)]:lg:translate-y-4">
          {items.map((item, index) => (
            <li key={item.id}>
              <AnimatedSection delay={(index % 3) * 0.09} className="h-full">
                <figure
                  tabIndex={0}
                  className="group relative isolate flex h-full min-h-72 flex-col overflow-hidden rounded-[1.75rem] border border-line bg-card p-6 shadow-sm sm:p-8"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex gap-1 pt-1" role="img" aria-label={item.rating + " out of 5 stars"}>
                      {Array.from({ length: 5 }, (_, star) => (
                        <Star key={star} className={star < item.rating ? "size-3.5 fill-gold text-gold" : "size-3.5 text-line"} aria-hidden="true" />
                      ))}
                    </div>
                    <Quote className="size-8 text-gold-antique" aria-hidden="true" />
                  </div>
                  <blockquote className="my-5 flex-1 font-editorial text-xl leading-relaxed text-ivory">
                    &ldquo;{item.text}&rdquo;
                  </blockquote>
                  <figcaption className="flex min-h-[4.25rem] items-center justify-between gap-3 border-t border-line/70 pt-4">
                    <div className="min-w-0">
                      <p className="font-display text-xl text-ivory">{item.name}</p>
                      <p className="mt-1 text-sm text-muted">{item.location} ? {item.jewellery}</p>
                    </div>
                    <Image
                      src={item.image.src}
                      alt=""
                      width={56}
                      height={56}
                      className="size-14 shrink-0 rounded-full border border-gold-antique/50 object-cover opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 motion-safe:scale-90 motion-safe:transition-[opacity,scale] motion-safe:duration-300 motion-safe:group-hover:scale-100 motion-safe:group-focus-visible:scale-100"
                    />
                  </figcaption>
                </figure>
              </AnimatedSection>
            </li>
          ))}
        </ul>

        {data.button && (
          <AnimatedSection className="mt-9 flex justify-center">
            <InquiryButton text={data.button.label} url={data.button.url} />
          </AnimatedSection>
        )}
      </Container>
    </section>
  );
}
