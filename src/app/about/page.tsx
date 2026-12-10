import PageRenderer, { pageMetadata } from "@/components/sections/PageRenderer";

export const metadata = pageMetadata("about");

export default function AboutPage() {
  return <PageRenderer pageKey="about" />;
}
