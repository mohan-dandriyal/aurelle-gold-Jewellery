import PageRenderer, { pageMetadata } from "@/components/sections/PageRenderer";

export const metadata = pageMetadata("bangles");

export default function BanglesPage() {
  return <PageRenderer pageKey="bangles" />;
}
