import PageRenderer, { pageMetadata } from "@/components/sections/PageRenderer";

export const metadata = pageMetadata("engagement");

export default function EngagementPage() {
  return <PageRenderer pageKey="engagement" />;
}
