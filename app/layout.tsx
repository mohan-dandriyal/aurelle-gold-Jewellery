import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Bodoni_Moda, Cormorant_Garamond, Manrope } from "next/font/google";
import "@/styles/globals.css";
import MotionProvider from "@/components/animations/MotionProvider";
import JsonLd from "@/components/common/JsonLd";
import ScrollToTop from "@/components/common/ScrollToTop";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { common, contact, footer, getHeader, site } from "@/lib/data";
import { absoluteUrl } from "@/lib/seo";
import { THEME_COLORS } from "@/lib/theme";

const bodoni = Bodoni_Moda({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-bodoni", display: "swap" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--font-cormorant", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  openGraph: { type: "website", siteName: site.name, locale: site.locale, images: [{ url: site.ogImage }] },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: THEME_COLORS.light,
  colorScheme: "light",
};

const organizationLd = {
  "@context": "https://schema.org",
  "@type": "JewelryStore",
  name: site.name,
  slogan: site.tagline,
  description: site.description,
  url: absoluteUrl("/"),
  logo: new URL(site.logoPng, site.url).toString(),
  image: new URL(site.ogImage, site.url).toString(),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="light" className={`${bodoni.variable} ${cormorant.variable} ${manrope.variable}`}>
      <body className="min-h-screen antialiased">
        <a href="#main" className="sr-only z-[100] rounded bg-gold px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          {common.globalUI.skipToContent}
        </a>
        <MotionProvider>
          <Header data={getHeader()} />
          <main id="main">{children}</main>
          <Footer data={footer} contact={contact} site={site} />
          <ScrollToTop label={footer.backToTopLabel} whatsapp={{ number: contact.whatsappNumber, text: contact.whatsappDefaultText, label: "Chat on WhatsApp" }} />
        </MotionProvider>
        <JsonLd data={organizationLd} />
      </body>
    </html>
  );
}
