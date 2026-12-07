"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";

import { useWhatsapp } from "@/components/site/whatsapp-provider";
import { siteConfig } from "@/lib/site-config";

type ProductCardProduct = {
  name: string;
  slug: string;
  code: string;
  price: string;
  image: string;
  imageAlt?: string;
  category: string;
  shortDescription: string;
  customisable?: boolean;
  isNewArrival?: boolean;
};

type ProductCardProps = {
  product: ProductCardProduct;
  priority?: boolean;
};

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const { productHref } = useWhatsapp();
  const whatsappHref = productHref({
    name: product.name,
    code: product.code,
    price: product.price,
    url: `${siteConfig.url}/products/${product.slug}`,
    message: "Is this available in my size?",
  });

  return (
    <article className="group relative flex flex-col border border-stone bg-ivory transition-shadow duration-300 hover:shadow-[0_20px_60px_-30px_rgba(36,32,32,0.35)] focus-within:shadow-[0_20px_60px_-30px_rgba(36,32,32,0.35)]">
      <div className="relative aspect-[3/4] overflow-hidden bg-sand">
        <Image
          src={product.image}
          alt={product.imageAlt || `${product.name} from VIRSA COUTURE`}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          priority={priority}
        />
        <span className="absolute left-4 top-4 z-20 bg-ivory/90 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-maroon">
          {product.code}
        </span>
        <div className="pointer-events-none absolute right-4 top-4 z-20 flex flex-col items-end gap-2">
          {product.isNewArrival ? (
            <span className="bg-charcoal px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-gold">
              New
            </span>
          ) : null}
          {product.customisable ? (
            <span className="inline-flex items-center gap-1.5 bg-gold px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-charcoal">
              <Sparkles className="size-3" aria-hidden="true" />
              Customisable
            </span>
          ) : null}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="eyebrow">{product.category}</p>
        <h3 className="mt-3 font-heading text-2xl leading-tight text-maroon">
          {product.name}
        </h3>
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-charcoal/70">
          {product.shortDescription}
        </p>

        <div className="mt-auto flex items-center justify-between gap-4 pt-6">
          <span className="text-sm font-medium text-charcoal">
            {product.price}
          </span>
          <Link
            href={`/products/${product.slug}`}
            className="relative z-20 inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.14em] text-maroon link-underline"
          >
            View details
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
      </div>

      <span className="pointer-events-none absolute bottom-5 left-5 z-20 border border-maroon bg-ivory px-4 py-2 text-[10px] uppercase tracking-[0.16em] text-maroon opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
        Enquire on WhatsApp
      </span>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute inset-0 z-10 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-gold"
        aria-label={`Enquire about ${product.name}, ${product.code}, ${product.price} on WhatsApp`}
      />
    </article>
  );
}
