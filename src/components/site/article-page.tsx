import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/site/container";
import { type ArticleRecord } from "@/lib/seo-data";
import { articleSchema, breadcrumbSchema } from "@/lib/structured-data";

function formatDate(value: Date | null): string {
  if (!value) return "From the atelier";
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(value);
}

export function ArticlePage({ article }: { article: ArticleRecord }) {
  const isJournal = article.type === "JOURNAL";
  const listPath = isJournal ? "/journal" : "/blogs";
  const listLabel = isJournal ? "Journal" : "Blogs";
  const path = `${listPath}/${article.slug}`;
  const paragraphs = article.content
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            title: article.title,
            description: article.excerpt,
            image: article.coverImageUrl,
            path,
            type: article.type,
            author: article.author,
            publishedAt: article.publishedAt,
            updatedAt: article.updatedAt,
          }),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: listLabel, url: listPath },
            { name: article.title },
          ]),
        ]}
      />

      <Container className="py-12 sm:py-20">
        <nav className="mb-10 text-xs text-charcoal/55" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-maroon">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link href={listPath} className="hover:text-maroon">
            {listLabel}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-charcoal">{article.title}</span>
        </nav>

        <article className="mx-auto max-w-3xl">
          <p className="eyebrow">
            {isJournal ? "Fashion journal" : "The blog"} · {formatDate(article.publishedAt)}
          </p>
          <h1 className="mt-5 font-heading text-4xl leading-[1.1] text-maroon sm:text-5xl">
            {article.title}
          </h1>
          {article.excerpt ? (
            <p className="mt-6 text-lg leading-relaxed text-charcoal/70">
              {article.excerpt}
            </p>
          ) : null}
          {article.author ? (
            <p className="mt-5 text-xs uppercase tracking-[0.18em] text-charcoal/55">
              By {article.author}
            </p>
          ) : null}

          {article.coverImageUrl ? (
            <div className="relative mt-10 aspect-[16/9] overflow-hidden bg-sand">
              <Image
                src={article.coverImageUrl}
                alt={`${article.title} — VIRSA COUTURE editorial`}
                fill
                priority
                sizes="(min-width: 768px) 768px, 100vw"
                className="object-cover"
              />
            </div>
          ) : null}

          <div className="mt-10 space-y-6 text-base leading-[1.9] text-charcoal/80">
            {paragraphs.map((paragraph, index) => (
              <p key={index} className="whitespace-pre-line">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center gap-6 border-t border-stone pt-8">
            <Link
              href={listPath}
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-maroon link-underline"
            >
              <ArrowLeft className="size-4" />
              Back to {listLabel.toLowerCase()}
            </Link>
            <Link
              href="/collections"
              className="text-[11px] uppercase tracking-[0.16em] text-maroon link-underline"
            >
              Explore collections
            </Link>
            <Link
              href="/products"
              className="text-[11px] uppercase tracking-[0.16em] text-maroon link-underline"
            >
              View the catalogue
            </Link>
          </div>
        </article>
      </Container>
    </>
  );
}
