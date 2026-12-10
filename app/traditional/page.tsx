import PageRenderer, { pageMetadata } from "@/components/sections/PageRenderer";

export const metadata = pageMetadata("traditional");

export default function TraditionalPage() {
  return <PageRenderer pageKey="traditional" />;
}
