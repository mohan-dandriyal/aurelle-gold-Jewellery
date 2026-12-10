import PageRenderer, { pageMetadata } from "@/components/sections/PageRenderer";

export const metadata = pageMetadata("necklaces");

export default function NecklacesPage() {
  return <PageRenderer pageKey="necklaces" />;
}
