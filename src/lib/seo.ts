import type { Metadata } from "next";

import {
  getSeoSetting,
  type ArticleRecord,
} from "@/lib/seo-data";
import { siteConfig } from "@/lib/site-config";

export function absoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${siteConfig.url}${pathOrUrl.startsWith("/") ? "" : "/"}${pathOrUrl}`;
}

export const productSeoPath = (slug: string) => `product:${slug}`;
export const collectionSeoPath = (slug: string) => `collection:${slug}`;
export const articleSeoPath = (slug: string) => `blog:${slug}`;

function parseRobots(value?: string | null): Metadata["robots"] | undefined {
  if (!value) return undefined;

  const tokens = value
    .toLowerCase()
    .split(",")
    .map((token) => token.trim())
    .filter(Boolean);

  if (tokens.length === 0) return undefined;

  return {
    index: !tokens.includes("noindex"),
    follow: !tokens.includes("nofollow"),
    noarchive: tokens.includes("noarchive"),
    nocache: tokens.includes("nocache"),
  };
}

export type PageMetadataInput = {
  path: string;
  title: string;
  description: string;
  image?: string | null;
  canonicalPath?: string;
  type?: "website" | "article";
  publishedTime?: Date | null;
  modifiedTime?: Date | null;
  noindex?: boolean;
};

/** Build metadata from page defaults with optional admin-managed overrides. */
export async function buildPageMetadata({
  path,
  title,
  description,
  image = "/opengraph-image",
  canonicalPath,
  type = "website",
  publishedTime,
  modifiedTime,
  noindex = false,
}: PageMetadataInput): Promise<Metadata> {
  const [setting, globalSeo] = await Promise.all([
    getSeoSetting(path),
    getSeoSetting("global"),
  ]);

  const seoTitle = setting?.title?.trim() || title;
  const seoDescription = setting?.description?.trim() || description;
  const canonical = absoluteUrl(
    setting?.canonicalUrl?.trim() || canonicalPath || path,
  );
  const seoImage = absoluteUrl(
    setting?.ogImageUrl?.trim() || image || "/opengraph-image",
  );
  const robots =
    parseRobots(setting?.robotsMeta) ??
    (noindex ? { index: false, follow: false } : undefined);

  return {
    title: { absolute: seoTitle },
    description: seoDescription,
    alternates: { canonical },
    robots,
    openGraph: {
      type,
      siteName: siteConfig.name,
      locale: "en_IN",
      title: seoTitle,
      description: seoDescription,
      url: canonical,
      images: [
        {
          url: seoImage,
          width: 1200,
          height: 630,
          alt: seoTitle,
        },
      ],
      ...(type === "article"
        ? {
            publishedTime: publishedTime?.toISOString(),
            modifiedTime: (modifiedTime ?? publishedTime)?.toISOString(),
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      ...(globalSeo?.twitterHandle ? { site: globalSeo.twitterHandle } : {}),
      title: seoTitle,
      description: seoDescription,
      images: [seoImage],
    },
  };
}

export async function articleMetadata(
  article: ArticleRecord,
): Promise<Metadata> {
  const path = `/${article.type === "JOURNAL" ? "journal" : "blogs"}/${article.slug}`;

  return buildPageMetadata({
    path: articleSeoPath(article.slug),
    title: `${article.title} | ${siteConfig.name}`,
    description:
      article.excerpt ||
      `Read ${article.title} from the ${siteConfig.name} atelier.`,
    image: article.coverImageUrl,
    canonicalPath: path,
    type: "article",
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
  });
}
