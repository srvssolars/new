import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { collections } from "@/lib/data";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "collections",
    title: "Couture Collections | VIRSA COUTURE",
    description:
      "Explore bridal, women's, men's, kids', festive and saree collections at VIRSA COUTURE in Vishal Nagar, Raipur.",
    canonicalPath: "/collections",
    image: collections[0]?.image,
  });
}

export default function CollectionsPage() {
  return (
    <Container className="py-16 sm:py-24">
      <SectionHeading
        eyebrow="Our collections"
        title="Considered clothing for every kind of celebration."
        description="Each collection is small by design. Pieces are made carefully, and most can be adjusted to your fit and preferences."
      />

      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {collections.map((collection) => (
          <Link
            key={collection.slug}
            href={`/collections/${collection.slug}`}
            className="group flex flex-col border border-stone bg-ivory transition-shadow duration-300 hover:shadow-[0_20px_60px_-30px_rgba(36,32,32,0.35)]"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-sand">
              <Image
                src={collection.image}
                alt={collection.name}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className="eyebrow">{collection.countLabel}</p>
              <h2 className="mt-3 font-heading text-3xl text-maroon">
                {collection.name}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
                {collection.description}
              </p>
              <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[11px] uppercase tracking-[0.14em] text-maroon">
                Explore collection
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </Container>
  );
}
