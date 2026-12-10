import PageRenderer, { pageMetadata } from "@/components/sections/PageRenderer";

export const metadata = pageMetadata("rings");

export default function RingsPage() {
  return <PageRenderer pageKey="rings" />;
}
