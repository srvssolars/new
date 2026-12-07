import type { CatalogueProduct } from "@/lib/catalogue";
import {
  getBusinessForSchema,
  getSocialLinksForSchema,
} from "@/lib/seo-data";
import { absoluteUrl } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

type JsonObject = Record<string, unknown>;

export async function organizationSchema(): Promise<JsonObject> {
  const [business, socials] = await Promise.all([
    getBusinessForSchema(),
    getSocialLinksForSchema(),
  ]);

  const sameAs = socials
    .map((social) => social.url)
    .filter((url) => /^https?:\/\//i.test(url));

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: business?.name || siteConfig.name,
    url: siteConfig.url,
    description: business?.tagline || siteConfig.description,
    email: business?.email || siteConfig.email,
    telephone: business?.phone || siteConfig.phone,
    image: absoluteUrl("/opengraph-image"),
    address: {
      "@type": "PostalAddress",
      streetAddress: business?.address || siteConfig.location,
      addressLocality: "Raipur",
      addressRegion: "Chhattisgarh",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: business?.email || siteConfig.email,
      telephone: business?.phone || siteConfig.phone,
      availableLanguage: ["en", "hi"],
    },
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function breadcrumbSchema(
  items: { name: string; url?: string }[],
): JsonObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.url ? { item: absoluteUrl(item.url) } : {}),
    })),
  };
}

export function productSchema(product: CatalogueProduct): JsonObject {
  const price = Number(product.price.replace(/[^\d.]/g, ""));
  const images = [product.image, ...product.gallery].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${siteConfig.url}/products/${product.slug}#product`,
    name: product.name,
    description: product.shortDescription || product.description,
    sku: product.code,
    image: images.map((url) => absoluteUrl(url)),
    brand: { "@id": `${siteConfig.url}/#organization` },
    url: absoluteUrl(`/products/${product.slug}`),
    offers: {
      "@type": "Offer",
      url: absoluteUrl(`/products/${product.slug}`),
      priceCurrency: "INR",
      ...(Number.isFinite(price) ? { price } : {}),
      seller: { "@id": `${siteConfig.url}/#organization` },
    },
  };
}

export function collectionSchema(
  collection: { name: string; slug: string; description?: string | null; image?: string | null },
  products: { name: string; slug: string }[],
): JsonObject {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${siteConfig.url}/collections/${collection.slug}#collection`,
    name: collection.name,
    description: collection.description || undefined,
    url: absoluteUrl(`/collections/${collection.slug}`),
    ...(collection.image ? { image: absoluteUrl(collection.image) } : {}),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: products.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: product.name,
        url: absoluteUrl(`/products/${product.slug}`),
      })),
    },
  };
}

export type ArticleSchemaInput = {
  title: string;
  description?: string | null;
  image?: string | null;
  path: string;
  type: "BLOG" | "JOURNAL";
  author?: string | null;
  publishedAt?: Date | null;
  updatedAt?: Date;
};

export function articleSchema(article: ArticleSchemaInput): JsonObject {
  return {
    "@context": "https://schema.org",
    "@type": article.type === "JOURNAL" ? "BlogPosting" : "Article",
    "@id": `${absoluteUrl(article.path)}#article`,
    headline: article.title,
    description: article.description || undefined,
    image: article.image ? absoluteUrl(article.image) : undefined,
    url: absoluteUrl(article.path),
    mainEntityOfPage: absoluteUrl(article.path),
    datePublished: article.publishedAt?.toISOString(),
    dateModified: (article.updatedAt ?? article.publishedAt)?.toISOString(),
    author: article.author
      ? { "@type": "Person", name: article.author }
      : { "@id": `${siteConfig.url}/#organization` },
    publisher: { "@id": `${siteConfig.url}/#organization` },
  };
}
