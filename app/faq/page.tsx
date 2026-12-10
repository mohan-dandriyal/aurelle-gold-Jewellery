import PageRenderer, { pageMetadata } from "@/components/sections/PageRenderer";

export const metadata = pageMetadata("faq");

export default function FaqPage() {
  return <PageRenderer pageKey="faq" />;
}
