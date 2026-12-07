import type { Metadata } from "next";

import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "privacy",
    title: "Privacy Policy | VIRSA COUTURE",
    description:
      "How VIRSA COUTURE handles information shared through this website and WhatsApp enquiries.",
    canonicalPath: "/privacy",
  });
}

const sections = [
  {
    title: "Information you share",
    body: "When you use a WhatsApp enquiry link, the messaging app opens with a prepared message. Anything you choose to send — such as your name, size preferences or event details — is handled by WhatsApp and received by the VIRSA COUTURE atelier.",
  },
  {
    title: "How we use it",
    body: "We use enquiry details only to respond to you, discuss fit and fabric, and manage a commission if you decide to proceed. We do not sell enquiry details or share them with third parties for marketing.",
  },
  {
    title: "Payments",
    body: "This website does not collect payment information. There is no cart, checkout, payment gateway or online order processing. Any order is agreed directly with the atelier after your enquiry.",
  },
  {
    title: "Retention",
    body: "Enquiry records are kept only as long as needed to answer you and maintain a record of the conversation. You may ask us to remove enquiry records by contacting us.",
  },
  {
    title: "Contact",
    body: `For privacy questions, email ${siteConfig.email} or message us on WhatsApp. You can also write to ${siteConfig.location}.`,
  },
];

export default function PrivacyPage() {
  return (
    <Container className="py-16 sm:py-24">
      <SectionHeading
        eyebrow="Legal"
        title="Privacy policy"
        description="A plain-language note on how information shared with the atelier is handled."
      />
      <p className="mt-8 border-l-2 border-gold bg-sand px-5 py-4 text-sm text-charcoal/70">
        Draft copy for launch preparation. Replace with a legally reviewed
        policy for your business and jurisdiction before publishing.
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
