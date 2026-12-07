import type { Metadata } from "next";

import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "terms",
    title: "Terms and Conditions | VIRSA COUTURE",
    description:
      "Terms for browsing, enquiring and commissioning through the VIRSA COUTURE website.",
    canonicalPath: "/terms",
  });
}

const sections = [
  {
    title: "Website use",
    body: "This website is a catalogue for VIRSA COUTURE. You may browse it for personal use. Product images, descriptions and brand marks belong to the atelier or its licensors and may not be reproduced without permission.",
  },
  {
    title: "Enquiries and orders",
    body: "Clicking a WhatsApp link opens a prepared message. Sending an enquiry does not create an order. Prices, availability, fabric options and timelines are confirmed by the atelier in conversation before any commission is accepted.",
  },
  {
    title: "No online payments",
    body: "There is no shopping cart, checkout, online payment or payment gateway on this website. All payment arrangements are made directly between you and the atelier after an order is agreed.",
  },
  {
    title: "Pricing and changes",
    body: "Displayed prices are indicative and may change with fabric, embroidery and customisation choices. The final quote is shared during your enquiry and confirmed before work begins.",
  },
  {
    title: "Contact",
    body: `Questions about these terms can be sent to ${siteConfig.email} or raised on WhatsApp. You can also write to ${siteConfig.location}.`,
  },
];

export default function TermsPage() {
  return (
    <Container className="py-16 sm:py-24">
      <SectionHeading
        eyebrow="Legal"
        title="Terms and conditions"
        description="The basis on which you browse this catalogue and contact the atelier."
      />
      <p className="mt-8 border-l-2 border-gold bg-sand px-5 py-4 text-sm text-charcoal/70">
        Draft copy for launch preparation. Replace with legally reviewed terms
        for your business and jurisdiction before publishing.
      </p>
      <div className="mx-auto mt-12 max-w-4xl space-y-10">
        {sections.map((section, index) => (
          <section key={section.title}>
            <h2 className="font-heading text-2xl text-maroon sm:text-3xl">
              {String(index + 1).padStart(2, "0")} · {section.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
              {section.body}
            </p>
          </section>
        ))}
      </div>
    </Container>
  );
}
