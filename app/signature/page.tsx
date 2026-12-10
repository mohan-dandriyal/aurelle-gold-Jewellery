import PageRenderer, { pageMetadata } from "@/components/sections/PageRenderer";

export const metadata = pageMetadata("signature");

export default function SignaturePage() {
  return <PageRenderer pageKey="signature" />;
}
