import PageRenderer, { pageMetadata } from "@/components/sections/PageRenderer";

export const metadata = pageMetadata("collections");

export default function CollectionsPage() {
  return <PageRenderer pageKey="collections" />;
}
