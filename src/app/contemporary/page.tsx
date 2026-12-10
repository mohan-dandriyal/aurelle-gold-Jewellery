import PageRenderer, { pageMetadata } from "@/components/sections/PageRenderer";

export const metadata = pageMetadata("contemporary");

export default function ContemporaryPage() {
  return <PageRenderer pageKey="contemporary" />;
}
