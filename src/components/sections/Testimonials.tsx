import { Info } from "lucide-react";
import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import TestimonialSlider from "@/components/sections/TestimonialSlider";
import type { TestimonialsData } from "@/types/template.type";

interface TestimonialsProps {
  data: TestimonialsData;
}

/** Testimonials section. Content is clearly labelled as demo content. */
export default function Testimonials({ data }: TestimonialsProps) {
  return (
    <section className="bg-ink-2 py-16 lg:py-24">
      <Container>
        <SectionHeader subtitle={data.subtitle} title={data.title} description={data.description} />
        <p className="-mt-6 mb-10 flex items-center justify-center gap-2 text-center text-xs uppercase tracking-[0.2em] text-gold">
          <Info className="h-3.5 w-3.5" aria-hidden="true" />
          {data.notice}
        </p>
        <TestimonialSlider items={data.items} />
      </Container>
    </section>
  );
}
