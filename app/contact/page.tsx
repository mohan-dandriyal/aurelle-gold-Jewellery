import PageRenderer, { pageMetadata } from "@/components/sections/PageRenderer";

export const metadata = pageMetadata("contact");

export default function ContactPage() {
  return <PageRenderer pageKey="contact" />;
}
