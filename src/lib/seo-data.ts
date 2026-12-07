import { PrismaClient } from "@prisma/client";
import { cache } from "react";

export type SeoSettingRecord = {
  pageSlug: string;
  title: string;
  description: string | null;
  ogImageUrl: string | null;
  canonicalUrl: string | null;
  robotsMeta: string | null;
  googleSiteVerification: string | null;
  twitterHandle: string | null;
  updatedAt: Date;
};

// SEO lookups happen in metadata, sitemap and robots generation. A dedicated
// silent client lets the site fall back cleanly before MySQL is configured.
const globalForSeoPrisma = globalThis as unknown as {
  seoPrisma?: PrismaClient;
};

const seoPrisma =
  globalForSeoPrisma.seoPrisma ?? new PrismaClient({ log: [] });

if (process.env.NODE_ENV !== "production") {
  globalForSeoPrisma.seoPrisma = seoPrisma;
}

export const getSeoSetting = cache(
  async (pageSlug: string): Promise<SeoSettingRecord | null> => {
    try {
      return await seoPrisma.seoSetting.findUnique({ where: { pageSlug } });
    } catch {
      return null;
    }
  },
);

export const getSeoSettings = cache(async (): Promise<SeoSettingRecord[]> => {
  try {
    return await seoPrisma.seoSetting.findMany({ orderBy: { pageSlug: "asc" } });
  } catch {
    return [];
  }
});

export type BusinessSchemaRecord = {
  name: string;
  tagline: string | null;
  address: string | null;
  email: string | null;
  phone: string | null;
  mapUrl: string | null;
};

export const getBusinessForSchema = cache(
  async (): Promise<BusinessSchemaRecord | null> => {
    try {
      return await seoPrisma.businessSetting.findFirst({
        orderBy: { createdAt: "desc" },
        select: {
          name: true,
          tagline: true,
          address: true,
          email: true,
          phone: true,
          mapUrl: true,
        },
      });
    } catch {
      return null;
    }
  },
);

export const getSocialLinksForSchema = cache(
  async (): Promise<{ platform: string; url: string }[]> => {
    try {
      return await seoPrisma.socialMediaSetting.findMany({
        where: { isActive: true },
        orderBy: [{ sortOrder: "asc" }, { platform: "asc" }],
        select: { platform: true, url: true },
      });
    } catch {
      return [];
    }
  },
);

export type ArticleRecord = {
  type: "BLOG" | "JOURNAL";
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  coverImageUrl: string | null;
  author: string | null;
  publishedAt: Date | null;
  updatedAt: Date;
};

const articleSelect = {
  type: true,
  title: true,
  slug: true,
  excerpt: true,
  content: true,
  coverImageUrl: true,
  author: true,
  publishedAt: true,
  updatedAt: true,
} as const;

export const getPublishedArticles = cache(
  async (type?: "BLOG" | "JOURNAL"): Promise<ArticleRecord[]> => {
    try {
      return await seoPrisma.blogPost.findMany({
        where: { isPublished: true, ...(type ? { type } : {}) },
        orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
        select: articleSelect,
      });
    } catch {
      return [];
    }
  },
);

export const getArticleBySlug = cache(
  async (
    slug: string,
    type?: "BLOG" | "JOURNAL",
  ): Promise<ArticleRecord | null> => {
    try {
      return await seoPrisma.blogPost.findFirst({
        where: { slug, isPublished: true, ...(type ? { type } : {}) },
        select: articleSelect,
      });
    } catch {
      return null;
    }
  },
);

export type SitemapRecord = {
  slug: string;
  updatedAt: Date;
};

export type SitemapData = {
  products: SitemapRecord[];
  collections: SitemapRecord[];
  articles: (SitemapRecord & { type: "BLOG" | "JOURNAL" })[];
};

export const getSitemapData = cache(async (): Promise<SitemapData> => {
  const empty: SitemapData = { products: [], collections: [], articles: [] };

  try {
    const [products, collections, articles] = await Promise.all([
      seoPrisma.product.findMany({
        where: { isActive: true },
        select: { slug: true, updatedAt: true },
      }),
      seoPrisma.collection.findMany({
        where: { isActive: true },
        select: { slug: true, updatedAt: true },
      }),
      seoPrisma.blogPost.findMany({
        where: { isPublished: true },
        select: { slug: true, type: true, updatedAt: true },
      }),
    ]);

    return {
      products,
      collections,
      articles: articles.map((article) => ({
        slug: article.slug,
        updatedAt: article.updatedAt,
        type: article.type,
      })),
    };
  } catch {
    return empty;
  }
});
