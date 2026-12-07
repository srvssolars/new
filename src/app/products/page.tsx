import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle, SlidersHorizontal } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/site/container";
import { ProductCard } from "@/components/site/product-card";
import { SectionHeading } from "@/components/site/section-heading";
import {
  getCatalogueFilters,
  getCatalogueProducts,
  normaliseProductSort,
  PRODUCT_SORT_OPTIONS,
  type ProductSort,
} from "@/lib/catalogue";
import { buildPageMetadata } from "@/lib/seo";
import { getGeneralWhatsappHref } from "@/lib/whatsapp-config";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "products",
    title: "Indian Couture Catalogue | VIRSA COUTURE",
    description:
      "Browse bridal lehengas, sarees, festive wear, menswear and custom couture from VIRSA COUTURE in Raipur. Filter the catalogue and enquire directly on WhatsApp.",
    canonicalPath: "/products",
  });
}

type SearchParams = Promise<{
  collection?: string | string[];
  category?: string | string[];
  sort?: string | string[];
}>;

function firstValue(value?: string | string[]): string {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

function selectedValue(value: string, options: { slug: string }[]): string {
  return options.some((option) => option.slug === value) ? value : "";
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const { categories, collections } = await getCatalogueFilters();

  const collection = selectedValue(firstValue(params.collection), collections);
  const category = selectedValue(firstValue(params.category), categories);
  const sort: ProductSort = normaliseProductSort(firstValue(params.sort));

  const products = await getCatalogueProducts({ collection, category, sort });
  const hasFilters = Boolean(collection || category || sort !== "featured");

  const collectionName = collections.find((item) => item.slug === collection)?.name;
  const categoryName = categories.find((item) => item.slug === category)?.name;

  const emptyEnquiry = await getGeneralWhatsappHref(
    [
      "Hello VIRSA COUTURE, I would like to see pieces from the catalogue.",
      collectionName ? `Collection: ${collectionName}` : "",
      categoryName ? `Category: ${categoryName}` : "",
      "Please share current availability, sizing and customisation options.",
    ]
      .filter(Boolean)
      .join("\n"),
  );

  return (
    <Container className="py-16 sm:py-24">
      <SectionHeading
        eyebrow="The catalogue"
        title="Pieces to enquire about."
        description="Tap any image, name or enquiry button to message us on WhatsApp with the product details already prepared. Every piece can be discussed for fit, colour and finishing."
        action={
          <p className="text-[11px] uppercase tracking-[0.16em] text-charcoal/55">
            {products.length} {products.length === 1 ? "piece" : "pieces"}
          </p>
        }
      />

      <form
        method="get"
        aria-label="Filter and sort products"
        className="mt-10 grid gap-4 border-y border-stone bg-sand/50 p-5 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto_auto] lg:items-end"
      >
        <div>
          <label
            htmlFor="collection-filter"
            className="text-[10px] uppercase tracking-[0.18em] text-charcoal/60"
          >
            Collection
          </label>
          <select
            id="collection-filter"
            name="collection"
            defaultValue={collection}
            className="mt-2 h-11 w-full border border-stone bg-ivory px-3 text-sm text-charcoal outline-none transition-colors focus:border-maroon"
          >
            <option value="">All collections</option>
            {collections.map((option) => (
              <option key={option.slug} value={option.slug}>
                {option.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="category-filter"
            className="text-[10px] uppercase tracking-[0.18em] text-charcoal/60"
          >
            Category
          </label>
          <select
            id="category-filter"
            name="category"
            defaultValue={category}
            className="mt-2 h-11 w-full border border-stone bg-ivory px-3 text-sm text-charcoal outline-none transition-colors focus:border-maroon"
          >
            <option value="">All categories</option>
            {categories.map((option) => (
              <option key={option.slug} value={option.slug}>
                {option.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="sort-filter"
            className="text-[10px] uppercase tracking-[0.18em] text-charcoal/60"
          >
            Sort by
          </label>
          <select
            id="sort-filter"
            name="sort"
            defaultValue={sort}
            className="mt-2 h-11 w-full border border-stone bg-ivory px-3 text-sm text-charcoal outline-none transition-colors focus:border-maroon"
          >
            {PRODUCT_SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <Button
          type="submit"
          className="h-11 rounded-none bg-maroon px-6 text-[11px] uppercase tracking-[0.16em] text-ivory hover:bg-maroon-dark"
        >
          <SlidersHorizontal className="size-4" aria-hidden="true" />
          Apply filters
        </Button>

        {hasFilters ? (
          <Button
            asChild
            variant="outline"
            className="h-11 rounded-none border-maroon px-6 text-[11px] uppercase tracking-[0.16em] text-maroon hover:bg-maroon hover:text-ivory"
          >
            <Link href="/products">Clear</Link>
          </Button>
        ) : null}
      </form>

      {hasFilters ? (
        <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-charcoal/65">
          <span className="uppercase tracking-[0.16em]">Active filters:</span>
          {collectionName ? (
            <span className="border border-stone bg-ivory px-3 py-1">
              {collectionName}
            </span>
          ) : null}
          {categoryName ? (
            <span className="border border-stone bg-ivory px-3 py-1">
              {categoryName}
            </span>
          ) : null}
          {sort !== "featured" ? (
            <span className="border border-stone bg-ivory px-3 py-1">
              {
                PRODUCT_SORT_OPTIONS.find((option) => option.value === sort)
                  ?.label
              }
            </span>
          ) : null}
        </div>
      ) : null}

      {products.length > 0 ? (
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              priority={index < 4}
            />
          ))}
        </div>
      ) : (
        <div className="mt-12 border border-stone bg-sand px-6 py-16 text-center">
          <p className="font-heading text-3xl text-maroon sm:text-4xl">
            No pieces in this edit just yet.
          </p>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-charcoal/70">
            Message us on WhatsApp and we will share the closest pieces, along
            with current availability and customisation options.
          </p>
          <Button
            asChild
            className="mt-8 rounded-none bg-maroon px-7 py-6 text-[11px] uppercase tracking-[0.16em] text-ivory hover:bg-maroon-dark"
          >
            <a
              href={emptyEnquiry}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Enquire about catalogue availability on WhatsApp"
            >
              <MessageCircle className="size-4" />
              Enquire on WhatsApp
            </a>
          </Button>
        </div>
      )}
    </Container>
  );
}
