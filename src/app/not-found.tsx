import type { Metadata } from "next";
import Ornament from "@/components/common/Ornament";
import InquiryButton from "@/components/common/InquiryButton";
import Container from "@/components/common/Container";
import { getSection } from "@/lib/data";

export const metadata: Metadata = { title: "Page Not Found", robots: { index: false } };

export default function NotFound() {
  const data = getSection("NotFoundSection", "AurelleNotFound");
  return (
    <section className="velvet-bg flex min-h-[80svh] items-center pt-28 pb-20 lg:pt-48">
      <Container className="text-center">
        <p className="text-gold-gradient font-display text-[8rem] leading-none sm:text-[11rem]">{data.code}</p>
        <Ornament className="mt-2 justify-center" />
        <h1 className="mt-8 text-4xl text-ivory sm:text-5xl">{data.title}</h1>
        <p className="mx-auto mt-4 max-w-md text-muted">{data.description}</p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <InquiryButton text={data.primaryButton.text} url={data.primaryButton.url} variant="solid" />
          <InquiryButton text={data.secondaryButton.text} url={data.secondaryButton.url} />
        </div>
      </Container>
    </section>
  );
}
