import type { MetadataRoute } from "next";
import { getAllJewellery, getAllPages } from "@/lib/data";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = getAllPages()
    .map(([, page]) => page.route)
    .filter((route) => !route.includes("[") && route !== "/404")
    .map((route) => ({
      url: absoluteUrl(route),
      changeFrequency: "monthly" as const,
      priority: route === "/" ? 1 : 0.8,
    }));
  const jewellery = getAllJewellery().map((item) => ({
    url: absoluteUrl(`/jewellery/${item.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.6,
    images: [new URL(item.image, absoluteUrl("/")).toString()],
  }));
  return [...pages, ...jewellery];
}
