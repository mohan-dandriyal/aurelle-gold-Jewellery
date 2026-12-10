import PageRenderer, { pageMetadata } from "@/components/sections/PageRenderer";

export const metadata = pageMetadata("testimonials");

export default function TestimonialsPage() {
  return <PageRenderer pageKey="testimonials" />;
}
