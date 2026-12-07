import type { Metadata } from "next";

import { Container } from "@/components/site/container";
import { JournalGrid } from "@/components/site/journal-grid";
import { SectionHeading } from "@/components/site/section-heading";
import { articleToJournalPost } from "@/lib/articles";
import { journalPosts } from "@/lib/data";
import { buildPageMetadata } from "@/lib/seo";
import { getPublishedArticles } from "@/lib/seo-data";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "blogs",
    title: "Blogs & Styling Notes | VIRSA COUTURE",
    description:
      "Articles and styling notes on craft, occasion dressing and detail from the VIRSA COUTURE atelier in Raipur.",
    canonicalPath: "/blogs",
  });
}

export default async function BlogsPage() {
  const articles = await getPublishedArticles("BLOG");

  return (
    <Container className="py-16 sm:py-24">
      <SectionHeading
        eyebrow="The blog"
        title="From the house."
        description="Conversations about craft, occasion dressing and the small details that make a piece last."
      />
      <JournalGrid
        posts={[
          ...articles.map(articleToJournalPost),
          ...journalPosts.map((post) => ({ ...post })).reverse(),
        ]}
      />
    </Container>
  );
}
