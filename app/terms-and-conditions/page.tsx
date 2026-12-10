import PageRenderer, { pageMetadata } from "@/components/sections/PageRenderer";

export const metadata = pageMetadata("terms-and-conditions");

export default function TermsAndConditionsPage() {
  return <PageRenderer pageKey="terms-and-conditions" />;
}
