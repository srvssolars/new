import type { Metadata } from "next";
import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EditorialPage } from "@/components/site/editorial-page";
import { SectionHeading } from "@/components/site/section-heading";
import { brideStories, editorialImage } from "@/lib/data";
import { buildPageMetadata } from "@/lib/seo";
import { getGeneralWhatsappHref } from "@/lib/whatsapp-config";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "our-brides",
    title: "Our Brides | VIRSA COUTURE, Raipur",
    description:
      "Real brides and real wedding commission stories from VIRSA COUTURE in Vishal Nagar, Raipur.",
    canonicalPath: "/our-brides",
    image: editorialImage("photo-1583939003579-730e3918a45a", 1200, 630),
  });
}

export default async function OurBridesPage() {
  const weddingEnquiry = await getGeneralWhatsappHref(
    "Hello VIRSA COUTURE, I would like to discuss my wedding outfit. My date is: ",
  );

  return (
    <EditorialPage
      eyebrow="Our brides"
      title="The people behind the photographs."
      description="Every commission begins with a conversation. These are a few of the women who trusted us with theirs."
      image={editorialImage("photo-1583939003579-730e3918a45a", 1600, 1100)}
    >
      <SectionHeading
        eyebrow="Real stories"
        title="Made with you, not for you."
        description="Names and details are shared with permission. Your story stays just as private while it is being written."
      />

      <div className="mt-12 grid gap-10 md:grid-cols-3">
        {brideStories.map((story) => (
          <article key={story.name} className="group">
            <div className="relative aspect-[3/4] overflow-hidden bg-sand">
              <Image
                src={story.image}
                alt={story.name}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <p className="eyebrow mt-6">{story.details}</p>
            <h2 className="mt-2 font-heading text-3xl text-maroon">
              {story.name}
            </h2>
            <blockquote className="mt-4 font-heading text-xl leading-snug text-charcoal/80">
              “{story.quote}”
            </blockquote>
          </article>
        ))}
      </div>

      <div className="mt-20 flex flex-col items-start justify-between gap-8 border border-stone bg-sand p-8 sm:flex-row sm:items-center sm:p-12">
        <div>
          <p className="eyebrow">Your story</p>
          <h2 className="mt-3 font-heading text-3xl text-maroon sm:text-4xl">
            Let us begin with a conversation.
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-charcoal/70">
            Share the date, the venue and how you want to feel. We will tell you
            honestly what we can create together.
          </p>
        </div>
        <Button
          asChild
          className="shrink-0 rounded-none bg-maroon px-7 py-6 text-[11px] uppercase tracking-[0.16em] text-ivory hover:bg-maroon-dark"
        >
          <a
            href={weddingEnquiry}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="size-4" />
            Enquire on WhatsApp
          </a>
        </Button>
      </div>
    </EditorialPage>
  );
}
