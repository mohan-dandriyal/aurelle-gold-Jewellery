import type { ComponentType } from "react";
import type { Metadata } from "next";
import JsonLd from "@/components/common/JsonLd";
import AboutIntro from "@/components/sections/AboutIntro";
import CategoryGrid from "@/components/sections/CategoryGrid";
import CinematicBanner from "@/components/sections/CinematicBanner";
import CollectionDirectory from "@/components/sections/CollectionDirectory";
import CollectionsBento from "@/components/sections/CollectionsBento";
import ContactSection from "@/components/sections/ContactSection";
import CTASection from "@/components/sections/CTASection";
import EditorialFeature from "@/components/sections/EditorialFeature";
import FaqSection from "@/components/sections/FaqSection";
import FeatureBlocks from "@/components/sections/FeatureBlocks";
import HeroSlider from "@/components/sections/HeroSlider";
import InfoGuide from "@/components/sections/InfoGuide";
import InnerPageHero from "@/components/sections/InnerPageHero";
import JewelleryShowcase from "@/components/sections/JewelleryShowcase";
import Lookbook from "@/components/sections/Lookbook";
import MasonryGallery from "@/components/sections/MasonryGallery";
import PolicyContent from "@/components/sections/PolicyContent";
import Philosophy from "@/components/sections/Philosophy";
import ProcessSteps from "@/components/sections/ProcessSteps";
import ProductSliderSection from "@/components/sections/ProductSliderSection";
import Testimonials from "@/components/sections/Testimonials";
import Timeline from "@/components/sections/Timeline";
import TypeShowcase from "@/components/sections/TypeShowcase";
import type { SectionDataMap, SectionKey } from "@/types/template.type";
import { getBreadcrumb, getPage, getSection } from "@/lib/data";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

/** Section keys that render as page blocks (Header, details and 404 have dedicated renderers). */
type BlockKey = Exclude<SectionKey, "Header" | "JewelleryDetails" | "NotFoundSection">;

const REGISTRY: { [K in BlockKey]: ComponentType<{ data: SectionDataMap[K] }> } = {
  HeroSlider,
  CategoryGrid,
  AboutIntro,
  CollectionsBento,
  ProductSlider: ProductSliderSection,
  CinematicBanner,
  EditorialFeature,
  ProcessSteps,
  FeatureBlocks,
  MasonryGallery,
  Testimonials,
  FaqSection,
  ContactSection,
  PolicyContent,
  Philosophy,
  CTASection,
  Timeline,
  CollectionDirectory,
  TypeShowcase,
  JewelleryShowcase,
  InfoGuide,
  Lookbook,
};

interface PageRendererProps {
  pageKey: string;
}


export default function PageRenderer({ pageKey }: PageRendererProps) {
  const page = getPage(pageKey);
  return (
    <>
      {page.components.map((ref, index) => {
        if (ref.key === "Breadcrumb") {
          const crumb = getBreadcrumb(ref.component);
          return (
            <div key={`${ref.component}-${index}`}>
              <InnerPageHero data={crumb} />
              <JsonLd data={breadcrumbJsonLd(crumb.paths, page.route)} />
            </div>
          );
        }
        const Component = REGISTRY[ref.key as BlockKey] as ComponentType<{ data: unknown }> | undefined;
        if (!Component) throw new Error(`No component registered for section key "${ref.key}"`);
        return <Component key={`${ref.component}-${index}`} data={getSection(ref.key, ref.component)} />;
      })}
    </>
  );
}

/** Page metadata from the JSON page entry. */
export function pageMetadata(pageKey: string): Metadata {
  const page = getPage(pageKey);
  return buildMetadata(page.meta, page.route);
}
