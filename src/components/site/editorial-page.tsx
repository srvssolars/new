import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/site/container";

type EditorialPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt?: string;
  children?: React.ReactNode;
  backHref?: string;
  backLabel?: string;
};

export function EditorialPage({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  children,
  backHref,
  backLabel = "Back to home",
}: EditorialPageProps) {
  return (
    <>
      <section className="relative isolate flex min-h-[54vh] items-end overflow-hidden bg-charcoal">
        <Image
          src={image}
          alt={imageAlt || `${title} — VIRSA COUTURE`}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/30 to-transparent" />
        <Container className="relative z-10 pb-16 pt-32 text-ivory">
          <p className="eyebrow !text-gold">{eyebrow}</p>
          <h1 className="mt-5 max-w-4xl text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory/80 sm:text-lg">
            {description}
          </p>
        </Container>
      </section>

      <Container className="py-16 sm:py-24">
        {backHref ? (
          <Link
            href={backHref}
            className="mb-10 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-maroon link-underline"
          >
            <ArrowLeft className="size-4" />
            {backLabel}
          </Link>
        ) : null}
        {children}
      </Container>
    </>
  );
}
