import PageRenderer, { pageMetadata } from "@/components/sections/PageRenderer";

export const metadata = pageMetadata("gallery");

export default function GalleryPage() {
  return <PageRenderer pageKey="gallery" />;
}
