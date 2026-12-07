import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, MessageCircle } from "lucide-react";

import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/site/container";
import { ProductCard } from "@/components/site/product-card";
import { getCollectionBySlug } from "@/lib/catalogue";
import { buildPageMetadata, collectionSeoPath } from "@/lib/seo";
import { breadcrumbSchema, collectionSchema } from "@/lib/structured-data";
import { getGeneralWhatsappHref } from "@/lib/whatsapp-config";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const collection = await getCollectionBySlug(slug);

  if (!collection) {
    return { title: "Collection not found", robots: { index: false, follow: false } };
  }

  return buildPageMetadata({
    path: collectionSeoPath(collection.slug),
    title: `${collection.name} Collection | VIRSA COUTURE`,
    description:
      collection.description ||
      `Explore the ${collection.name} collection at VIRSA COUTURE in Raipur and enquire on WhatsApp.`,
    image: collection.image,
    canonicalPath: `/collections/${collection.slug}`,
  });
}

export default async function CollectionDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const collection = await getCollectionBySlug(slug);

  if (!collection) notFound();

  const collectionEnquiry = await getGeneralWhatsappHref(
    `Hello VIRSA COUTURE, please share the current pieces in your ${collection.name} collection.`,
  );

  return (
    <>
      <JsonLd
        data={[
          collectionSchema(collection, collection.products),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Collections", url: "/collections" },
            { name: collection.name },
          ]),
        ]}
      />
      <Container className="pt-10">
        <nav className="text-xs text-charcoal/55" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-maroon">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link href="/collections" className="hover:text-maroon">
            Collections
          </Link>
          <span className="mx-2">/</span>
          <span className="text-charcoal">{collection.name}</span>
        </nav>
      </Container>
      <section className="relative isolate flex min-h-[52vh] items-end overflow-hidden bg-charcoal">
        <Image
          src={collection.image}
          alt={`${collection.name} collection at VIRSA COUTURE`}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/25 to-transparent" />
        <Container className="relative z-10 pb-14 pt-28 text-ivory">
          <p className="eyebrow !text-gold">
            {collection.productCount}{" "}
            {collection.productCount === 1 ? "piece" : "pieces"}
          </p>
          <h1 className="mt-4 max-w-4xl text-5xl leading-[1.03] sm:text-6xl lg:text-7xl">
            {collection.name}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory/80">
            {collection.description}
          </p>
        </Container>
      </section>

      <Container className="py-16 sm:py-24">
        <div className="flex flex-col gap-4 border-b border-stone pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Selected pieces</p>
            <h2 className="mt-3 font-heading text-4xl text-maroon">The edit</h2>
          </div>
          <Link
            href={`/products?collection=${collection.slug}`}
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-maroon link-underline"
          >
            View filtered catalogue
            <ArrowRight className="size-4" />
          </Link>
        </div>

        {collection.products.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {collection.products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="mt-10 border border-stone bg-sand p-10 text-center">
            <p className="font-heading text-2xl text-maroon">
              New pieces are being added.
            </p>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-charcoal/70">
              Message us on WhatsApp and we will share the current edit for this
              collection, along with available sizes and fabrics.
            </p>
            <Button
              asChild
              className="mt-7 rounded-none bg-maroon px-6 py-5 text-[11px] uppercase tracking-[0.14em] text-ivory hover:bg-maroon-dark"
            >
              <a
                href={collectionEnquiry}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="size-4" />
                Enquire about this collection
              </a>
            </Button>
          </div>
        )}
      </Container>
    </>
  );
}
