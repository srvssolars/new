import type { MetadataRoute } from "next";

import {
  articleSeoPath,
  collectionSeoPath,
  productSeoPath,
} from "@/lib/seo";
import {
  getSeoSettings,
  getSitemapData,
  type SeoSettingRecord,
} from "@/lib/seo-data";
import { siteConfig } from "@/lib/site-config";

const STATIC_PATHS = [
  "/",
  "/about",
  "/collections",
  "/contact",
  "/custom-couture",
  "/faqs",
  "/blogs",
  "/journal",
  "/lookbook",
  "/our-brides",
  "/privacy",
  "/products",
  "/terms",
];

function isNoindex(settings: SeoSettingRecord[], path: string): boolean {
  return settings.some(
    (setting) =>
      setting.pageSlug === path &&
      setting.robotsMeta?.toLowerCase().includes("noindex"),
  );
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [settings, data] = await Promise.all([
    getSeoSettings(),
    getSitemapData(),
  ]);

  const staticEntries: MetadataRoute.Sitemap = STATIC_PATHS.filter(
    (path) => !isNoindex(settings, path),
  ).map((path) => ({
    url: `${siteConfig.url}${path}`,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));

  const productEntries: MetadataRoute.Sitemap = data.products
    .filter(
      (product) => !isNoindex(settings, productSeoPath(product.slug)),
    )
    .map((product) => ({
      url: `${siteConfig.url}/products/${product.slug}`,
      lastModified: product.updatedAt,
      changeFrequency: "monthly",
      priority: 0.8,
    }));

  const collectionEntries: MetadataRoute.Sitemap = data.collections
    .filter(
      (collection) =>
        !isNoindex(settings, collectionSeoPath(collection.slug)),
    )
    .map((collection) => ({
      url: `${siteConfig.url}/collections/${collection.slug}`,
      lastModified: collection.updatedAt,
      changeFrequency: "monthly",
      priority: 0.7,
    }));

  const articleEntries: MetadataRoute.Sitemap = data.articles
    .filter((article) => !isNoindex(settings, articleSeoPath(article.slug)))
    .map((article) => ({
      url: `${siteConfig.url}/${article.type === "JOURNAL" ? "journal" : "blogs"}/${article.slug}`,
      lastModified: article.updatedAt,
      changeFrequency: "yearly",
      priority: 0.5,
    }));

  return [
    ...staticEntries,
    ...collectionEntries,
    ...productEntries,
    ...articleEntries,
  ];
}
