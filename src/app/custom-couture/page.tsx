import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EditorialPage } from "@/components/site/editorial-page";
import { SectionHeading } from "@/components/site/section-heading";
import { editorialImage } from "@/lib/data";
import { buildPageMetadata } from "@/lib/seo";
import { getGeneralWhatsappHref } from "@/lib/whatsapp-config";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "custom-couture",
    title: "Custom Couture in Raipur | VIRSA COUTURE",
    description:
      "Commission bespoke Indian couture, bridal wear and customised clothing at VIRSA COUTURE, Vishal Nagar, Raipur.",
    canonicalPath: "/custom-couture",
    image: editorialImage("photo-1487222477894-8943e31ef7b2", 1200, 630),
  });
}

const steps = [
  {
    number: "01",
    title: "Tell us the occasion",
    copy: "Message us with the event, the feeling you want and any references you love. We will suggest what will work in practice.",
  },
  {
    number: "02",
    title: "Choose fabric and form",
    copy: "Select from our fabric library and silhouette options. We guide you on drape, comfort and how the piece will photograph.",
  },
  {
    number: "03",
    title: "Fit and refine",
    copy: "Measurements and fittings are handled in person at the atelier. Adjustments are part of the process, not an extra.",
  },
  {
    number: "04",
    title: "Final hand finishing",
    copy: "Embroidery, seams and closures are checked by hand before the piece is packed and handed over to you.",
  },
];

export default async function CustomCouturePage() {
  const enquiry = await getGeneralWhatsappHref(
    "Hello VIRSA COUTURE, I would like to discuss a custom couture piece. The occasion is: ",
  );

  return (
    <EditorialPage
      eyebrow="Custom couture"
      title="Nothing off the rack. Everything made for you."
      description="Bring a reference, a photograph or just a feeling. We will turn it into a garment that fits your life and your occasion."
      image={editorialImage("photo-1525507119028-ed4c629a60a3", 1600, 1100)}
    >
      <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src={editorialImage("photo-1452860606245-08befc0ff44b", 1200, 1500)}
            alt="Fabric selection for a custom couture commission"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <SectionHeading
            eyebrow="How it works"
            title="A calm, collaborative process."
            description="Most commissions take two to four weeks, depending on embroidery and fabric availability. We will give you a clear timeline before we begin."
          />
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            {steps.map((step) => (
              <div key={step.number} className="border-t border-gold pt-5">
                <span className="text-xs tracking-[0.2em] text-gold-dark">
                  {step.number}
                </span>
                <h3 className="mt-3 font-heading text-2xl text-maroon">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/65">
                  {step.copy}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button
              asChild
              className="rounded-none bg-maroon px-7 py-6 text-[11px] uppercase tracking-[0.16em] text-ivory hover:bg-maroon-dark"
            >
              <a href={enquiry} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="size-4" />
                Start a commission
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="rounded-none border-maroon px-7 py-6 text-[11px] uppercase tracking-[0.16em] text-maroon hover:bg-maroon hover:text-ivory"
            >
              <a href="/lookbook">
                View lookbook
                <ArrowRight className="size-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </EditorialPage>
  );
}
