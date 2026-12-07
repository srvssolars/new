import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, MessageCircle } from "lucide-react";

import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/site/container";
import { EnquiryButton } from "@/components/site/enquiry-button";
import { ProductCard } from "@/components/site/product-card";
import {
  getProductBySlug,
  getRelatedProducts,
  type CatalogueProduct,
} from "@/lib/catalogue";
import { buildPageMetadata, productSeoPath } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { breadcrumbSchema, productSchema } from "@/lib/structured-data";
import { getProductWhatsappHref } from "@/lib/whatsapp-config";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ slug: string }>;
};

function productEnquiry(product: CatalogueProduct) {
  return {
    name: product.name,
    code: product.code,
    price: product.price,
    url: `${siteConfig.url}/products/${product.slug}`,
    message: "I would like to know more about this piece.",
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return { title: "Product not found", robots: { index: false, follow: false } };
  }

  return buildPageMetadata({
    path: productSeoPath(product.slug),
    title: `${product.name} | VIRSA COUTURE`,
    description:
      product.shortDescription ||
      product.description ||
      `Enquire about ${product.name} (${product.code}) at VIRSA COUTURE in Raipur.`,
    image: product.image,
    canonicalPath: `/products/${product.slug}`,
  });
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) notFound();

  const enquiry = productEnquiry(product);
  const whatsappHref = await getProductWhatsappHref(enquiry);
  const related = await getRelatedProducts(product);
  const primaryCollectionSlug = product.collectionSlugs[0];
  const extraAttributes = product.attributes.filter(
    (attribute) =>
      !["fabric", "customisation"].includes(attribute.key.toLowerCase()) &&
      attribute.value,
  );

  return (
    <>
      <JsonLd
        data={[
          productSchema(product),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Products", url: "/products" },
            {
              name: product.category,
              url: `/products?category=${product.categorySlug}`,
            },
            { name: product.name },
          ]),
        ]}
      />
      <Container className="py-10 sm:py-16">
        <nav className="mb-8 text-xs text-charcoal/55" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-maroon">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link href="/products" className="hover:text-maroon">
            Products
          </Link>
          <span className="mx-2">/</span>
          <Link
            href={`/products?category=${product.categorySlug}`}
            className="hover:text-maroon"
          >
            {product.category}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-charcoal">{product.name}</span>
        </nav>

      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Enquire about ${product.name} on WhatsApp`}
            className="group relative block aspect-[3/4] overflow-hidden bg-sand focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
          >
            <Image
              src={product.image}
              alt={product.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span className="pointer-events-none absolute bottom-5 left-5 bg-ivory/90 px-4 py-2 text-[10px] uppercase tracking-[0.16em] text-maroon opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              Tap image to enquire
            </span>
          </a>

          {product.gallery.length > 0 ? (
            <div className="mt-4 grid grid-cols-2 gap-4">
              {product.gallery.map((image, index) => (
                <a
                  key={image}
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Enquire about ${product.name}, image ${index + 2}, on WhatsApp`}
                  className="group relative aspect-[4/5] overflow-hidden bg-sand focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
                >
                  <Image
                    src={image}
                    alt={product.galleryAlts[index] || `${product.name} — view ${index + 2}`}
                    fill
                    sizes="(min-width: 1024px) 27vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </a>
              ))}
            </div>
          ) : null}
        </div>

        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">
            {product.category} · {product.code}
          </p>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Enquire about ${product.name} on WhatsApp`}
            className="mt-4 inline-block focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
          >
            <h1 className="text-4xl leading-[1.08] text-maroon transition-colors hover:text-maroon-dark sm:text-5xl">
              {product.name}
            </h1>
          </a>
          <p className="mt-6 text-2xl text-charcoal">{product.price}</p>

          {product.isNewArrival ? (
            <span className="mt-4 inline-block bg-charcoal px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-gold">
              New arrival
            </span>
          ) : null}
          {product.customisable ? (
            <span className="ml-2 mt-4 inline-block bg-gold px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-charcoal">
              Customisable
            </span>
          ) : null}

          <p className="mt-6 text-base leading-relaxed text-charcoal/70">
            {product.description}
          </p>

          <div className="mt-8 border-y border-stone py-6">
            <dl className="grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-charcoal/50">Fabric</dt>
                <dd className="mt-1 font-medium text-charcoal">
                  {product.material || "On request"}
                </dd>
              </div>
              <div>
                <dt className="text-charcoal/50">Customisation</dt>
                <dd className="mt-1 font-medium text-charcoal">
                  {product.customisable ? "Available" : "As shown"}
                </dd>
              </div>
              <div>
                <dt className="text-charcoal/50">Product code</dt>
                <dd className="mt-1 font-medium text-charcoal">
                  {product.code}
                </dd>
              </div>
              <div>
                <dt className="text-charcoal/50">Collection</dt>
                <dd className="mt-1 font-medium text-charcoal">
                  {primaryCollectionSlug ? (
                    <Link
                      href={`/collections/${primaryCollectionSlug}`}
                      className="hover:text-maroon link-underline"
                    >
                      {product.collection}
                    </Link>
                  ) : (
                    product.collection
                  )}
                </dd>
              </div>
              {extraAttributes.map((attribute) => (
                <div key={`${attribute.key}-${attribute.value}`}>
                  <dt className="text-charcoal/50">{attribute.key}</dt>
                  <dd className="mt-1 font-medium text-charcoal">
                    {attribute.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-8">
            <EnquiryButton
              product={enquiry}
              className="w-full justify-center"
            />
            <p className="mt-4 flex items-center gap-2 text-xs text-charcoal/60">
              <MessageCircle className="size-4 text-gold-dark" />
              Your message will include this product&apos;s name, code, price
              and link.
            </p>
            <Button
              asChild
              variant="outline"
              className="mt-4 w-full rounded-none border-maroon px-6 py-5 text-[11px] uppercase tracking-[0.16em] text-maroon hover:bg-maroon hover:text-ivory"
            >
              <Link href="/products">Back to catalogue</Link>
            </Button>
          </div>

          <ul className="mt-10 space-y-3 text-sm text-charcoal/70">
            {[
              "Consultation on fit, colour and finishing",
              "Made to order by the atelier",
              "Enquiries answered directly on WhatsApp",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <Check className="mt-0.5 size-4 shrink-0 text-gold-dark" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {related.length > 0 ? (
        <section className="mt-24 border-t border-stone pt-14">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Continue exploring</p>
              <h2 className="mt-3 font-heading text-4xl text-maroon">
                You may also like
              </h2>
            </div>
            <Link
              href="/products"
              className="text-[11px] uppercase tracking-[0.14em] text-maroon link-underline"
            >
              All products
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      ) : null}
      </Container>
    </>
  );
}
