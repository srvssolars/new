import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EditorialPage } from "@/components/site/editorial-page";
import { SectionHeading } from "@/components/site/section-heading";
import { editorialImage } from "@/lib/data";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { getGeneralWhatsappHref } from "@/lib/whatsapp-config";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "contact",
    title: "Contact VIRSA COUTURE | Vishal Nagar, Raipur",
    description:
      "Contact VIRSA COUTURE in Vishal Nagar, Raipur. Appointments, product questions and custom commissions answered on WhatsApp.",
    canonicalPath: "/contact",
    image: editorialImage("photo-1441986300917-64674bd600d8", 1200, 630),
  });
}

export default async function ContactPage() {
  const whatsappHref = await getGeneralWhatsappHref();

  return (
    <EditorialPage
      eyebrow="Contact us"
      title="We would love to hear from you."
      description="Appointments, product questions, custom commissions — message us on WhatsApp and we will get back to you personally."
      image={editorialImage("photo-1441986300917-64674bd600d8", 1600, 1100)}
    >
      <div className="grid gap-14 lg:grid-cols-[1fr_1fr]">
        <div>
          <SectionHeading
            eyebrow="Reach us"
            title="Every enquiry starts a conversation."
            description="WhatsApp is the fastest way to reach the atelier. Please include the occasion and your preferred date if you are booking a consultation."
          />

          <div className="mt-10 space-y-6">
            <div className="flex items-start gap-4 border-b border-stone pb-6">
              <MapPin className="mt-1 size-5 shrink-0 text-gold-dark" />
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-charcoal/50">
                  Visit the atelier
                </p>
                <p className="mt-2 text-base text-charcoal">
                  {siteConfig.location}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 border-b border-stone pb-6">
              <Mail className="mt-1 size-5 shrink-0 text-gold-dark" />
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-charcoal/50">
                  Email
                </p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="mt-2 inline-block text-base hover:text-maroon"
                >
                  {siteConfig.email}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4 border-b border-stone pb-6">
              <Phone className="mt-1 size-5 shrink-0 text-gold-dark" />
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-charcoal/50">
                  Phone
                </p>
                <a
                  href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`}
                  className="mt-2 inline-block text-base hover:text-maroon"
                >
                  {siteConfig.phone}
                </a>
              </div>
            </div>
          </div>

          <Button
            asChild
            className="mt-10 rounded-none bg-maroon px-7 py-6 text-[11px] uppercase tracking-[0.16em] text-ivory hover:bg-maroon-dark"
          >
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="size-4" />
              Message us on WhatsApp
            </a>
          </Button>
        </div>

        <div className="border border-stone bg-sand p-8 sm:p-12">
          <p className="eyebrow">Before you message</p>
          <h2 className="mt-4 font-heading text-3xl text-maroon sm:text-4xl">
            A few things that help us help you.
          </h2>
          <ul className="mt-8 space-y-5 text-sm leading-relaxed text-charcoal/70">
            {[
              "The occasion and approximate date",
              "Whether you want a ready piece or a custom commission",
              "Any reference images or colours you already have",
              "Your budget range, if you would like guidance",
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 h-px w-5 shrink-0 bg-gold-dark" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-10 border-t border-stone pt-6 text-xs leading-relaxed text-charcoal/55">
            There is no online checkout or payment on this website. All
            purchases and custom orders are confirmed directly with the atelier
            after your enquiry.
          </p>
        </div>
      </div>
    </EditorialPage>
  );
}
