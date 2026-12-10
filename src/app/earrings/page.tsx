import PageRenderer, { pageMetadata } from "@/components/sections/PageRenderer";

export const metadata = pageMetadata("earrings");

export default function EarringsPage() {
  return <PageRenderer pageKey="earrings" />;
}
