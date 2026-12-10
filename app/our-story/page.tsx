import PageRenderer, { pageMetadata } from "@/components/sections/PageRenderer";

export const metadata = pageMetadata("our-story");

export default function OurStoryPage() {
  return <PageRenderer pageKey="our-story" />;
}
