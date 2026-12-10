import PageRenderer, { pageMetadata } from "@/components/sections/PageRenderer";

export const metadata = pageMetadata("pendants");

export default function PendantsPage() {
  return <PageRenderer pageKey="pendants" />;
}
