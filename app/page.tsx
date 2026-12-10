import PageRenderer, { pageMetadata } from "@/components/sections/PageRenderer";

export const metadata = pageMetadata("home");

export default function HomePage() {
  return <PageRenderer pageKey="home" />;
}
