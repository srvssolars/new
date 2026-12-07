import type { Metadata } from "next";

import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "faqs",
    title: "FAQs | VIRSA COUTURE",
    description:
      "Answers to common questions about VIRSA COUTURE enquiries, fittings, commissions and the catalogue-only website.",
    canonicalPath: "/faqs",
  });
}

const faqs = [
  {
    question: "How do I enquire about a product?",
    answer:
      "Tap any product image, title or card on the website. A WhatsApp message opens with that piece's name, code, price and link already filled in. You can add your size, colour preferences and any questions before sending.",
  },
  {
    question: "Can I buy directly from the website?",
    answer:
      "No. VIRSA COUTURE is a catalogue website. There is no cart, checkout or online payment. All orders are confirmed directly with the atelier after your WhatsApp enquiry.",
  },
  {
    question: "Do you make custom couture?",
    answer:
      "Yes. Bring a reference, a photograph or a brief description of what you want. We work with you on fabric, silhouette, fitting and hand finishing. Most commissions take two to four weeks depending on the detail involved.",
  },
  {
    question: "How long does a bridal commission take?",
    answer:
      "Timelines depend on embroidery and fabric availability. We will give you a clear schedule during your consultation and keep you updated at each fitting.",
  },
  {
    question: "Can I visit the atelier?",
    answer:
      "Yes, by appointment. We are in Vishal Nagar, Raipur, Chhattisgarh. Message us on WhatsApp with two or three preferred times and we will confirm what works.",
  },
  {
    question: "Do you ship across India?",
    answer:
      "We can arrange delivery across India for most pieces. Packaging, timelines and charges are confirmed during your enquiry, before any order is finalised.",
  },
];

export default function FaqsPage() {
  return (
    <Container className="py-16 sm:py-24">
      <SectionHeading
        eyebrow="FAQs"
        title="Good questions, answered plainly."
        description="If your question is not here, message us on WhatsApp. A real person from the atelier will reply."
      />

      <div className="mx-auto mt-12 max-w-4xl">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="group border-b border-stone py-6"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-heading text-2xl text-maroon marker:hidden">
              {faq.question}
              <span className="text-2xl leading-none text-gold-dark transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-charcoal/70">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </Container>
  );
}
