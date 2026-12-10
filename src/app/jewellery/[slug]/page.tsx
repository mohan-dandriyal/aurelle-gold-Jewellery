import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Gem, Ruler, Sparkles } from "lucide-react";
import AnimatedSection from "@/components/animations/AnimatedSection";
import { StaggerGroup, StaggerItem } from "@/components/animations/Stagger";
import Breadcrumb from "@/components/common/Breadcrumb";
import Container from "@/components/common/Container";
import JsonLd from "@/components/common/JsonLd";
import Ornament from "@/components/common/Ornament";
import SectionHeader from "@/components/common/SectionHeader";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import ProductImageGallery from "@/components/jewellery/ProductImageGallery";
import ProductSlider from "@/components/jewellery/ProductSlider";
import { contact, getAllJewellery, getBreadcrumb, getJewellery, getRelatedJewellery, jewelleryLabels as labels, site } from "@/lib/data";
import { absoluteUrl, breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

/** Only slugs from template.json exist — required for static export. */
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllJewellery().map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = getJewellery(slug);
  if (!item) return {};
  return buildMetadata({ title: `${item.name} — ${item.typeLabel}`, description: `${item.shortDescription} ${item.description}`.slice(0, 158), image: item.image }, `/jewellery/${slug}`);
}

export default async function JewelleryDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getJewellery(slug);
  if (!item) notFound();

  const crumbBase = getBreadcrumb("JewelleryDetailBreadcrumb");
  const paths = [...crumbBase.paths, { label: item.typeLabel, url: `/${item.type}` }, { label: item.name }];
  const related = getRelatedJewellery(item).map(({ slug: s, name, typeLabel, collectionLabel, image, imageAlt, tags }) => ({ slug: s, name, typeLabel, collectionLabel, image, imageAlt, tags }));
  const route = `/jewellery/${item.slug}`;
  const enquireHref = `/contact/?item=${encodeURIComponent(item.name)}#enquiry`;

  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: item.name,
    description: item.description,
    image: item.gallery.map((g) => new URL(g.src, site.url).toString()),
    category: item.typeLabel,
    brand: { "@type": "Brand", name: site.name },
    material: item.materialInfo.find((m) => m.label === "Metal")?.value,
    url: absoluteUrl(route),
  };

  return (
    <>
      <section className="velvet-bg pt-28 pb-16 lg:pt-52 lg:pb-24">
        <Container>
          <Breadcrumb paths={paths} className="mb-8" />
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
            <AnimatedSection y={16}>
              <ProductImageGallery images={item.gallery} name={item.name} zoomHint={labels.zoomHint} />
            </AnimatedSection>

            <AnimatedSection delay={0.1} className="lg:pt-4">
              <p className="eyebrow">
                {item.typeLabel} · {item.collectionLabel}
              </p>
              <h1 className="mt-4 text-5xl text-ivory sm:text-6xl">{item.name}</h1>
              <p className="mt-4 font-editorial text-xl italic text-gold-light">{item.shortDescription}</p>
              <Ornament className="mt-6" />
              <p className="mt-6 text-muted">{item.description}</p>

              <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line/70 bg-line/60 text-sm">
                <div className="bg-card p-4">
                  <dt className="text-xs uppercase tracking-[0.2em] text-muted">{labels.category}</dt>
                  <dd className="mt-1 font-display text-xl text-ivory">
                    <Link href={`/${item.type}`} className="hover:text-gold-light">{item.typeLabel}</Link>
                  </dd>
                </div>
                <div className="bg-card p-4">
                  <dt className="text-xs uppercase tracking-[0.2em] text-muted">{labels.collection}</dt>
                  <dd className="mt-1 font-display text-xl text-ivory">{item.collectionLabel}</dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href={enquireHref} className="btn-solid group">
                  {labels.enquire}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <WhatsAppButton number={contact.whatsappNumber} text={`Hello Aurélle Jewels, I would like to enquire about the ${item.name} (${absoluteUrl(route)}).`} label={labels.whatsapp} />
              </div>
              <p className="mt-4 text-xs text-muted">{labels.note}</p>
            </AnimatedSection>
          </div>
        </Container>
      </section>

      <section className="border-y border-line/60 bg-ink-2 py-16 lg:py-20">
        <Container>
          <StaggerGroup className="grid gap-6 md:grid-cols-3">
            <StaggerItem className="card-frame rounded-lg p-7">
              <h2 className="flex items-center gap-3 font-display text-2xl text-gold-light">
                <Gem className="h-5 w-5 text-gold" aria-hidden="true" /> {labels.material}
              </h2>
              <dl className="mt-5 space-y-3 text-sm">
                {item.materialInfo.map((m) => (
                  <div key={m.label} className="border-b border-line/40 pb-3 last:border-0">
                    <dt className="text-xs uppercase tracking-[0.18em] text-muted">{m.label}</dt>
                    <dd className="mt-0.5 text-ivory">{m.value}</dd>
                  </div>
                ))}
              </dl>
            </StaggerItem>
            <StaggerItem className="card-frame rounded-lg p-7">
              <h2 className="flex items-center gap-3 font-display text-2xl text-gold-light">
                <Ruler className="h-5 w-5 text-gold" aria-hidden="true" /> {labels.design}
              </h2>
              <ul className="mt-5 space-y-3 text-sm">
                {item.designDetails.map((d) => (
                  <li key={d} className="flex gap-3 text-ivory/90">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" /> {d}
                  </li>
                ))}
              </ul>
            </StaggerItem>
            <StaggerItem className="card-frame rounded-lg p-7">
              <h2 className="flex items-center gap-3 font-display text-2xl text-gold-light">
                <Sparkles className="h-5 w-5 text-gold" aria-hidden="true" /> {labels.care}
              </h2>
              <ul className="mt-5 space-y-3 text-sm">
                {item.care.map((c) => (
                  <li key={c} className="flex gap-3 text-muted">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" aria-hidden="true" /> {c}
                  </li>
                ))}
              </ul>
              <Link href="/jewellery-care" className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold hover:text-gold-light">
                Full care guide <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </StaggerItem>
          </StaggerGroup>
        </Container>
      </section>

      <section className="overflow-hidden py-16 lg:py-24">
        <Container>
          <SectionHeader subtitle={labels.relatedSubtitle} title={labels.relatedTitle} align="left" />
          <ProductSlider items={related} />
        </Container>
      </section>

      <JsonLd data={productLd} />
      <JsonLd data={breadcrumbJsonLd(paths, route)} />
    </>
  );
}
