import type { JournalPost } from "@/components/site/journal-grid";
import { editorialImage } from "@/lib/data";
import type { ArticleRecord } from "@/lib/seo-data";

const FALLBACK_IMAGE = editorialImage(
  "photo-1452860606245-08befc0ff44b",
  1000,
  750,
);

export function articleToJournalPost(article: ArticleRecord): JournalPost {
  return {
    title: article.title,
    slug: article.slug,
    category: article.type === "JOURNAL" ? "Journal" : "Blog",
    date: article.publishedAt
      ? new Intl.DateTimeFormat("en-IN", {
          day: "numeric",
          month: "long",
          year: "numeric",
          timeZone: "UTC",
        }).format(article.publishedAt)
      : "From the atelier",
    image: article.coverImageUrl || FALLBACK_IMAGE,
    excerpt: article.excerpt || "",
    href: `/${article.type === "JOURNAL" ? "journal" : "blogs"}/${article.slug}`,
  };
}
