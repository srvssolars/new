import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ArticlePage } from "@/components/site/article-page";
import { articleMetadata } from "@/lib/seo";
import { getArticleBySlug } from "@/lib/seo-data";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug, "JOURNAL");

  if (!article) {
    return { title: "Article not found", robots: { index: false, follow: false } };
  }

  return articleMetadata(article);
}

export default async function JournalArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug, "JOURNAL");

  if (!article) notFound();

  return <ArticlePage article={article} />;
}
