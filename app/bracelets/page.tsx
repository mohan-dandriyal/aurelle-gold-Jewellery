import PageRenderer, { pageMetadata } from "@/components/sections/PageRenderer";

export const metadata = pageMetadata("bracelets");

export default function BraceletsPage() {
  return <PageRenderer pageKey="bracelets" />;
}
