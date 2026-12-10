import PageRenderer, { pageMetadata } from "@/components/sections/PageRenderer";

export const metadata = pageMetadata("privacy-policy");

export default function PrivacyPolicyPage() {
  return <PageRenderer pageKey="privacy-policy" />;
}
