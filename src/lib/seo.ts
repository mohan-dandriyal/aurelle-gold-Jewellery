import type { Metadata } from "next";
import type { BreadcrumbPath, PageMeta } from "@/types/template.type";
import { site } from "@/lib/data";

/** Absolute URL with a trailing slash (matches `trailingSlash: true`). */
export function absoluteUrl(path: string): string {
  const clean = path === "/" ? "/" : `${path.replace(/\/+$/, "")}/`;
  return new URL(clean, site.url).toString();
}

export function buildMetadata(meta: PageMeta, path: string): Metadata {
  const isHome = path === "/";
  const title = isHome ? { absolute: meta.title } : meta.title;
  const ogTitle = isHome ? meta.title : `${meta.title} | ${site.name}`;
  return {
    title,
    description: meta.description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: site.locale,
      url: absoluteUrl(path),
      title: ogTitle,
      description: meta.description,
      images: [{ url: meta.image, alt: ogTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: meta.description,
      images: [meta.image],
    },
  };
}

export function breadcrumbJsonLd(paths: BreadcrumbPath[], currentPath: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: paths.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.label,
      item: absoluteUrl(p.url ?? currentPath),
    })),
  };
}
