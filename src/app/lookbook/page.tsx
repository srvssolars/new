import type { Metadata } from "next";
import { ArrowUpRight, FileText } from "lucide-react";
import { EditorialPage } from "@/components/site/editorial-page";
import { SectionHeading } from "@/components/site/section-heading";
import { buildPageMetadata } from "@/lib/seo";

const lookbookImage = "/images/virsa-bridal-editorial.jpg";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "lookbook",
    title: "Couture Lookbook | VIRSA COUTURE",
    description:
      "Browse the VIRSA COUTURE women's western wear, womenswear and menswear lookbooks from our atelier in Raipur.",
    canonicalPath: "/lookbook",
    image: lookbookImage,
  });
}

const catalogues = [
  {
    title: "Women's Western Wear",
    description:
      "Explore contemporary western silhouettes and occasionwear from the women's edit.",
    pages: "19-page catalogue",
    href: "/lookbooks/virsa-womens-western-wear.pdf",
  },
  {
    title: "Womenswear Lookbook",
    description:
      "Discover elegant drapes and occasion looks from the VIRSA COUTURE womenswear collection.",
    pages: "34-page lookbook",
    href: "/lookbooks/virsa-womenswear-lookbook.pdf",
  },
  {
    title: "Menswear Lookbook",
    description:
      "Browse traditional occasionwear, statement embroideries and refined tailoring.",
    pages: "31-page lookbook",
    href: "/lookbooks/virsa-menswear-lookbook.pdf",
  },
];

export default function LookbookPage() {
  return (
    <EditorialPage
      eyebrow="Lookbook"
      title="Find your next occasion look."
      description="Explore the VIRSA COUTURE collections in our official women's and men's lookbooks."
      image={lookbookImage}
      imageAlt="Model wearing a white, hand-embroidered VIRSA COUTURE ensemble"
    >
      <SectionHeading
        eyebrow="Official catalogues"
        title="Explore the collections."
        description="Open a catalogue to browse the collection. For availability, sizing and custom options, enquire with us on WhatsApp."
      />

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {catalogues.map((catalogue) => (
          <a
            key={catalogue.href}
            href={catalogue.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-72 flex-col justify-between border border-stone bg-ivory p-7 transition-colors hover:border-gold-dark hover:bg-sand sm:p-8"
          >
            <div>
              <FileText
                aria-hidden="true"
                className="size-6 text-gold-dark"
              />
              <h2 className="mt-8 font-heading text-2xl text-maroon">
                {catalogue.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/65">
                {catalogue.description}
              </p>
            </div>
            <div className="mt-8 flex items-center justify-between border-t border-stone pt-4 text-[11px] uppercase tracking-[0.16em] text-maroon">
              <span>{catalogue.pages} · PDF</span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </div>
          </a>
        ))}
      </div>
    </EditorialPage>
  );
}
