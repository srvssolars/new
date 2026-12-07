import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EditorialPage } from "@/components/site/editorial-page";
import { SectionHeading } from "@/components/site/section-heading";
import { editorialImage } from "@/lib/data";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { getGeneralWhatsappHref } from "@/lib/whatsapp-config";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "about",
    title: "About VIRSA COUTURE | Couture House in Raipur",
    description: `The story behind ${siteConfig.name}, a couture house in Vishal Nagar, Raipur, Chhattisgarh.`,
    canonicalPath: "/about",
    image: editorialImage("photo-1469334031218-e382a71b716b", 1200, 630),
  });
}

export default async function AboutPage() {
  const whatsappHref = await getGeneralWhatsappHref();

  return (
    <EditorialPage
      eyebrow="About VIRSA COUTURE"
      title="A couture house built on patience."
      description="We make considered Indian clothing for the moments you will remember — with hand finishing, honest advice and a fitting process that puts you first."
      image={editorialImage("photo-1469334031218-e382a71b716b", 1600, 1100)}
    >
      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-start">
        <div>
          <SectionHeading
            eyebrow="Our story"
            title="From a small atelier in Raipur."
          />
          <div className="mt-8 space-y-6 text-base leading-relaxed text-charcoal/70">
            <p>
              VIRSA COUTURE grew out of a belief that occasion wear should be
              made slowly and worn often. What began as a small custom couture practice in
              Vishal Nagar has become a studio known for clean silhouettes,
              thoughtful handwork and a genuinely personal fitting experience.
            </p>
            <p>
              We work with a limited number of clients at a time. That allows
              us to give each garment the attention it needs — from selecting
              fabric to the final stitch — and to keep the process calm, clear
              and enjoyable.
            </p>
            <p>
              Our clients come to us for bridal wear, festive pieces and
              customised clothing that feels like an extension of themselves.
              They stay because the fit is right and the finishing lasts.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {[
              ["Hand finished", "Every embellishment and seam is checked by hand."],
              ["Made to measure", "Silhouettes are adjusted to you, not the reverse."],
              ["Honest guidance", "We tell you what works and what does not."],
            ].map(([title, copy]) => (
              <div key={title} className="border-t border-gold pt-5">
                <h3 className="font-heading text-xl text-maroon">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/65">
                  {copy}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src={editorialImage("photo-1487222477894-8943e31ef7b2", 1200, 1500)}
            alt="Inside the VIRSA COUTURE atelier"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      <div className="mt-24 border border-stone bg-sand p-8 sm:p-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="eyebrow">Visit us</p>
            <h2 className="mt-4 font-heading text-3xl text-maroon sm:text-4xl">
              {siteConfig.location}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-charcoal/70">
              Appointments are recommended so we can give you our full
              attention. Message us on WhatsApp and we will share available
              times and directions.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Button
              asChild
              className="rounded-none bg-maroon px-6 py-5 text-[11px] uppercase tracking-[0.14em] text-ivory hover:bg-maroon-dark"
            >
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="size-4" />
                Book a consultation
              </a>
            </Button>
            <Button asChild variant="outline" className="rounded-none border-maroon px-6 py-5 text-[11px] uppercase tracking-[0.14em] text-maroon hover:bg-maroon hover:text-ivory">
              <Link href="/contact">
                Contact details
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </EditorialPage>
  );
}
