import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/lib/products";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: `${SITE.url}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE.url}/shoes`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE.url}/gallery`, lastModified, changeFrequency: "monthly", priority: 0.4 },
    ...PRODUCTS.map((product) => ({
      url: `${SITE.url}/studio/${product.id}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
