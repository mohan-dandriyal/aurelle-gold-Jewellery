import templateJson from "@/data/template.json";
import type {
  AurelleTemplateData,
  BreadcrumbData,
  JewelleryItem,
  PageEntry,
  SearchItem,
  SectionDataMap,
  SectionKey,
} from "@/types/template.type";

/**
 * Server-side accessors for template.json.
 * Only import this module from Server Components so the JSON never ships to the browser.
 */
const data = templateJson as unknown as AurelleTemplateData;
const aurelle = data.categories.Aurelle;
const templates = aurelle.templateComponents.Aurelle;

export const common = data.common;
export const site = data.common.site;
export const contact = data.common.contact;
export const footer = data.common.Footer;

export function getSection<K extends SectionKey>(key: K, variant: string): SectionDataMap[K] {
  const entry = aurelle.sections[key]?.variants[variant] as SectionDataMap[K] | undefined;
  if (!entry) throw new Error(`Missing section data: ${key}.${variant}`);
  return entry;
}

export function getHeader(): SectionDataMap["Header"] {
  return getSection("Header", templates.shared.Header);
}

export function getBreadcrumb(name: string): BreadcrumbData {
  const crumb = data.common.breadcrumbs[name];
  if (!crumb) throw new Error(`Missing breadcrumb: ${name}`);
  return crumb;
}

export function getPage(key: string): PageEntry {
  const page = templates.pages[key];
  if (!page) throw new Error(`Missing page: ${key}`);
  return page;
}

export function getAllPages(): [string, PageEntry][] {
  return Object.entries(templates.pages);
}

/* ───────── jewellery catalogue ───────── */

const catalog = getSection("JewelleryDetails", "AurelleJewelleryCatalog");
const bySlug = new Map(catalog.items.map((item) => [item.slug, item]));

export const jewelleryLabels = catalog.labels;

export function getAllJewellery(): JewelleryItem[] {
  return catalog.items;
}

export function getJewellery(slug: string): JewelleryItem | undefined {
  return bySlug.get(slug);
}

/** Resolve a list of slugs to items, failing loudly on typos in the JSON. */
export function getJewelleryList(slugs: string[]): JewelleryItem[] {
  return slugs.map((slug) => {
    const item = bySlug.get(slug);
    if (!item) throw new Error(`Unknown jewellery slug in template.json: ${slug}`);
    return item;
  });
}

export function getRelatedJewellery(item: JewelleryItem, count = 8): JewelleryItem[] {
  const score = (other: JewelleryItem) =>
    (other.type === item.type ? 3 : 0) +
    other.collections.filter((c) => item.collections.includes(c)).length * 2 +
    other.materials.filter((m) => item.materials.includes(m)).length;
  return catalog.items
    .filter((other) => other.slug !== item.slug)
    .sort((a, b) => score(b) - score(a))
    .slice(0, count);
}

export function getSearchIndex(): SearchItem[] {
  return catalog.items.map((item) => ({
    slug: item.slug,
    name: item.name,
    typeLabel: item.typeLabel,
    image: item.image,
    imageAlt: item.imageAlt,
    keywords: [item.name, item.typeLabel, item.subType, ...item.tags, item.shortDescription].join(" ").toLowerCase(),
  }));
}
