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
    path: "journal",
    title: "Fashion Journal | VIRSA COUTURE",
    description:
      "Slow reading on craft, silhouette and considered dressing from the VIRSA COUTURE atelier in Raipur.",
    canonicalPath: "/journal",
  });
}

export default async function JournalPage() {
  const articles = await getPublishedArticles("JOURNAL");

  return (
    <Container className="py-16 sm:py-24">
      <SectionHeading
        eyebrow="Fashion journal"
        title="Slow reading for considered dressing."
        description="Short notes from the atelier on fabric, fit and the decisions behind a garment you will keep."
      />
      <JournalGrid
        posts={[...articles.map(articleToJournalPost), ...journalPosts]}
      />
    </Container>
  );
}
