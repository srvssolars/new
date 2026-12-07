import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  Clock,
  MessageCircle,
  Scissors,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/site/container";
import { EnquiryButton } from "@/components/site/enquiry-button";
import { ProductCard } from "@/components/site/product-card";
import { SectionHeading } from "@/components/site/section-heading";
import {
  brideStories,
  collections,
  editorialImage,
  journalPosts,
  products,
  testimonials,
} from "@/lib/data";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { getGeneralWhatsappHref } from "@/lib/whatsapp-config";

const heroImage = "/images/virsa-bridal-editorial.jpg";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "home",
    title: "VIRSA COUTURE | Premium Indian Couture in Raipur",
    description:
      "Bridal lehengas, sarees, festive wear and custom couture from VIRSA COUTURE in Vishal Nagar, Raipur. Browse the catalogue and enquire directly on WhatsApp.",
    canonicalPath: "/",
    image: heroImage,
  });
}

const atelierImage = editorialImage(
  "photo-1487222477894-8943e31ef7b2",
  1200,
  1500,
);
const bridalImage = editorialImage(
  "photo-1539109136881-3be0616acf4b",
  1400,
  1700,
);

const atelierPromises = [
  {
    icon: Scissors,
    title: "Cut with care",
    copy: "Silhouettes shaped around you, never simply taken off a rack.",
  },
  {
    icon: Sparkles,
    title: "Finished by hand",
    copy: "Embroidery, seams and closures checked stitch by stitch.",
  },
  {
    icon: Clock,
    title: "Made unhurried",
    copy: "A calm, personal process with time for every fitting.",
  },
];

const coutureSteps = [
  {
    number: "01",
    title: "Share your brief",
    copy: "An occasion, a reference or simply a feeling — we begin with you.",
  },
  {
    number: "02",
    title: "Choose cloth and form",
    copy: "Fabric, colour and silhouette are selected together, with honest advice.",
  },
  {
    number: "03",
    title: "Fit and finish",
    copy: "Measurements, fittings and final hand finishing complete the piece.",
  },
];

const lookbookImages = [
  {
    image: editorialImage("photo-1611085583191-a3b181a88401", 900, 1200),
    caption: "The saree study",
  },
  {
    image: editorialImage("photo-1503342217505-b0a15ec3261c", 900, 1200),
    caption: "Ceremonial tailoring",
  },
  {
    image: editorialImage("photo-1490481651871-ab68de25d43d", 900, 1200),
    caption: "Evening silhouettes",
  },
  {
    image: editorialImage("photo-1519457431-44ccd64a579b", 900, 1200),
    caption: "Little celebrations",
  },
];

export default async function HomePage() {
  const [consultationEnquiry, weddingEnquiry] = await Promise.all([
    getGeneralWhatsappHref(
      "Hello VIRSA COUTURE, I would like to book a consultation. Please share available slots.",
    ),
    getGeneralWhatsappHref(
      "Hello VIRSA COUTURE, I would like to discuss my wedding outfit. My date is: ",
    ),
  ]);

  const bridalProduct = products.find(
    (product) => product.slug === "zoya-bridal-lehenga",
  ) ?? products[0];
  const featuredBride = brideStories[0];
  const newArrivals = products.slice(0, 4);

  const bridalEnquiry = {
    name: bridalProduct.name,
    code: bridalProduct.code,
    price: bridalProduct.price,
    url: `${siteConfig.url}/products/${bridalProduct.slug}`,
    message: "I would like to see this bridal piece and discuss availability.",
  };

  return (
    <>
      <section className="overflow-hidden bg-[#f3ece3]">
        <Container className="grid items-center gap-10 pb-0 pt-28 lg:min-h-[86vh] lg:grid-cols-[1fr_0.82fr] lg:gap-16 lg:pt-28">
          <div className="pb-2 lg:py-20">
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-gold-dark" />
              <p className="eyebrow">
                Couture house · Vishal Nagar, Raipur
              </p>
            </div>
            <h1 className="mt-7 max-w-4xl text-5xl leading-[1.02] text-maroon sm:text-6xl lg:text-[5.75rem]">
              Wearable heirlooms,
              <span className="block font-normal italic text-gold-dark">
                made for your story.
              </span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-charcoal/70 sm:text-lg">
              Bridal, festive and occasion wear shaped by hand, fitted with
              care and finished with a quiet attention to detail.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button
                asChild
                className="rounded-none bg-maroon px-7 py-6 text-[11px] uppercase tracking-[0.16em] text-ivory hover:bg-maroon-dark"
              >
                <Link href="#collections">
                  Explore collections
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="rounded-none border-maroon/60 bg-transparent px-7 py-6 text-[11px] uppercase tracking-[0.16em] text-maroon hover:bg-maroon hover:text-ivory"
              >
                <a
                  href={consultationEnquiry}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Enquire about a consultation on WhatsApp"
                >
                  <MessageCircle className="size-4" />
                  Enquire on WhatsApp
                </a>
              </Button>
            </div>
            <p className="mt-10 text-[10px] uppercase tracking-[0.28em] text-charcoal/55">
              By appointment · Made to measure · Enquiries on WhatsApp
            </p>
          </div>
          <div className="relative mx-auto aspect-[3/4] w-full max-w-[520px] overflow-hidden sm:rounded-t-full lg:mx-0 lg:max-w-none">
            <Image
              src={heroImage}
              alt="Model wearing a white, hand-embroidered VIRSA COUTURE ensemble"
              fill
              priority
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      <section className="border-b border-stone bg-ivory">
        <Container className="grid gap-8 py-10 sm:grid-cols-3 sm:py-12">
          {atelierPromises.map(({ icon: Icon, title, copy }) => (
            <div key={title} className="flex gap-4">
              <Icon className="mt-1 size-5 shrink-0 text-gold-dark" />
              <div>
                <h2 className="font-heading text-xl text-maroon">{title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-charcoal/65">
                  {copy}
                </p>
              </div>
            </div>
          ))}
        </Container>
      </section>

      <Container className="py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div className="relative aspect-[4/5] overflow-hidden bg-sand">
            <Image
              src={atelierImage}
              alt="Inside the VIRSA COUTURE atelier"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute bottom-0 right-0 bg-maroon px-6 py-5 text-ivory">
              <p className="text-[10px] uppercase tracking-[0.24em] text-gold">
                Raipur, Chhattisgarh
              </p>
              <p className="mt-1 font-heading text-2xl">Made close to home</p>
            </div>
          </div>

          <div>
            <p className="eyebrow">Our story</p>
            <h2 className="mt-5 max-w-2xl text-4xl leading-[1.12] text-maroon sm:text-5xl lg:text-6xl">
              Rooted in craft. Styled for the woman you are today.
            </h2>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-charcoal/70">
              <p>
                VIRSA COUTURE began with a simple idea: occasion wear should
                feel as considered as the moments it marks. Every garment is
                cut, finished and fitted with patience — never rushed, never
                mass made.
              </p>
              <p>
                From a small atelier in Vishal Nagar, we work with a limited
                number of clients at a time. That allows us to give each piece
                the attention it deserves, from the first conversation to the
                final stitch.
              </p>
            </div>
            <Link
              href="/about"
              className="mt-9 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-maroon link-underline"
            >
              Read our story
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
        <div className="rule mt-16" />
      </Container>

      <section
        className="border-y border-stone bg-sand py-20 sm:py-28"
        id="collections"
      >
        <Container>
          <SectionHeading
            eyebrow="The collections"
            title="Find the piece that feels like yours."
            description="From hand-finished bridal lehengas to easy festive silhouettes, each collection is designed to be worn, lived in and remembered."
            action={
              <Link
                href="/collections"
                className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-maroon link-underline"
              >
                View all collections
                <ArrowRight className="size-4" />
              </Link>
            }
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {collections.map((collection, index) => (
              <Link
                key={collection.slug}
                href={`/collections/${collection.slug}`}
                className="group relative block aspect-[4/5] overflow-hidden bg-charcoal"
              >
                <Image
                  src={collection.image}
                  alt={collection.name}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/15 to-transparent" />
                <span className="absolute right-5 top-5 font-heading text-2xl text-ivory/60">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-6 text-ivory sm:p-8">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-gold">
                    {collection.countLabel}
                  </p>
                  <h3 className="mt-2 font-heading text-3xl">
                    {collection.name}
                  </h3>
                  <span className="mt-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-ivory/80">
                    Discover
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-charcoal py-20 text-ivory sm:py-28" id="bridal">
        <Container className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-20">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src={bridalImage}
              alt="VIRSA COUTURE bridal embroidery detail"
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/90 to-transparent px-6 pb-6 pt-20">
              <p className="text-[10px] uppercase tracking-[0.26em] text-gold">
                The bridal atelier
              </p>
              <p className="mt-2 font-heading text-3xl sm:text-4xl">
                For the day you will remember forever.
              </p>
            </div>
          </div>

          <div>
            <p className="eyebrow !text-gold">Bridal couture</p>
            <h2 className="mt-5 text-4xl leading-[1.1] sm:text-5xl lg:text-6xl">
              A silhouette that feels entirely yours.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/70">
              From the first sketch to the final fitting, we build bridal wear
              around you — your comfort, your ceremony and the way you want to
              feel when you walk in.
            </p>

            <div className="mt-10 border-y border-ivory/15 py-6">
              <p className="text-[10px] uppercase tracking-[0.24em] text-gold">
                Featured piece
              </p>
              <p className="mt-2 font-heading text-2xl">{bridalProduct.name}</p>
              <p className="mt-1 text-sm text-ivory/60">
                {bridalProduct.code} · {bridalProduct.price}
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <EnquiryButton
                product={bridalEnquiry}
                variant="outline"
                label="Enquire about this piece"
                className="w-full justify-center border-gold text-gold hover:bg-gold hover:text-charcoal"
              />
              <Button
                asChild
                variant="outline"
                className="w-full justify-center rounded-none border-ivory/40 bg-transparent px-6 py-5 text-[11px] uppercase tracking-[0.16em] text-ivory hover:bg-ivory hover:text-maroon"
              >
                <Link href="/collections/bridal">View bridal collection</Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-20 sm:py-28">
        <SectionHeading
          eyebrow="New arrivals"
          title="Fresh from the atelier."
          description="A small selection of recent pieces. Tap any image or title to enquire on WhatsApp with the details already prepared."
          action={
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-maroon link-underline"
            >
              Browse all products
              <ArrowRight className="size-4" />
            </Link>
          }
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {newArrivals.map((product, index) => (
            <ProductCard
              key={product.slug}
              product={product}
              priority={index === 0}
            />
          ))}
        </div>
      </Container>

      <section className="bg-sand py-20 sm:py-28" id="custom-couture">
        <Container>
          <SectionHeading
            eyebrow="Custom couture"
            title="Your idea, shaped by hand."
            description="Bring a reference, a photograph or just a feeling. We work with you through fabric, silhouette and finishing until the piece is unmistakably yours."
          />

          <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={editorialImage(
                  "photo-1452860606245-08befc0ff44b",
                  1200,
                  1500,
                )}
                alt="Fabric and embroidery detail at the atelier"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>

            <div>
              <div className="grid gap-8 sm:grid-cols-3">
                {coutureSteps.map((step) => (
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
                  <Link href="/custom-couture">Explore custom couture</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="rounded-none border-maroon px-7 py-6 text-[11px] uppercase tracking-[0.16em] text-maroon hover:bg-maroon hover:text-ivory"
                >
                  <a
                    href={consultationEnquiry}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Start a custom couture conversation on WhatsApp"
                  >
                    <MessageCircle className="size-4" />
                    Start a conversation
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-20 sm:py-28">
        <SectionHeading
          eyebrow="Lookbook"
          title="A season, seen through the atelier."
          description="Fabric, silhouette and finishing — a visual record of the pieces that define the current edit."
          action={
            <Link
              href="/lookbook"
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-maroon link-underline"
            >
              View the lookbook
              <ArrowRight className="size-4" />
            </Link>
          }
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-4">
          {lookbookImages.map((look) => (
            <figure
              key={look.image}
              className="group relative overflow-hidden bg-sand"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={look.image}
                  alt={look.caption}
                  fill
                  sizes="(min-width: 640px) 25vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-charcoal/90 to-transparent px-4 pb-4 pt-12 text-sm text-ivory">
                {look.caption}
                <Camera className="size-4 text-gold" />
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>

      <section className="bg-sand py-20 sm:py-28" id="our-brides">
        <Container>
          <SectionHeading
            eyebrow="Our brides"
            title="The people behind the photographs."
            description="Every commission begins with a conversation. These are a few of the women who trusted us with theirs."
          />

          <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={featuredBride.image}
                alt={featuredBride.name}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>

            <div>
              <p className="eyebrow">{featuredBride.details}</p>
              <blockquote className="mt-6 font-heading text-3xl leading-snug text-maroon sm:text-4xl">
                “{featuredBride.quote}”
              </blockquote>
              <p className="mt-6 text-sm uppercase tracking-[0.16em] text-charcoal/60">
                {featuredBride.name}
              </p>

              <div className="mt-10 grid gap-8 border-t border-stone pt-8 sm:grid-cols-3">
                {testimonials.map((testimonial) => (
                  <figure key={testimonial.name}>
                    <blockquote className="font-heading text-lg leading-snug text-maroon">
                      “{testimonial.quote}”
                    </blockquote>
                    <figcaption className="mt-3 text-[10px] uppercase tracking-[0.16em] text-charcoal/55">
                      {testimonial.name} · {testimonial.location}
                    </figcaption>
                  </figure>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                <Button
                  asChild
                  className="rounded-none bg-maroon px-7 py-6 text-[11px] uppercase tracking-[0.16em] text-ivory hover:bg-maroon-dark"
                >
                  <Link href="/our-brides">Read more stories</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="rounded-none border-maroon px-7 py-6 text-[11px] uppercase tracking-[0.16em] text-maroon hover:bg-maroon hover:text-ivory"
                >
                  <a
                    href={weddingEnquiry}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Discuss a wedding outfit on WhatsApp"
                  >
                    <MessageCircle className="size-4" />
                    Discuss your outfit
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-20 sm:py-28">
        <SectionHeading
          eyebrow="Fashion journal"
          title="Notes on craft and dressing well."
          description="Short reads on fabric, fit and the decisions behind a garment you will keep."
          action={
            <Link
              href="/journal"
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-maroon link-underline"
            >
              Read the journal
              <ArrowRight className="size-4" />
            </Link>
          }
        />

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {journalPosts.map((post) => (
            <Link key={post.slug} href="/journal" className="group block">
              <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <p className="eyebrow mt-5">
                {post.category} · {post.date}
              </p>
              <h3 className="mt-2 flex items-start justify-between gap-3 font-heading text-2xl leading-snug text-maroon group-hover:underline">
                {post.title}
                <ArrowUpRight className="mt-1 size-4 shrink-0 text-gold-dark" />
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/65">
                {post.excerpt}
              </p>
            </Link>
          ))}
        </div>
      </Container>

      <section className="bg-maroon py-20 text-center text-ivory sm:py-28">
        <Container>
          <div className="flex items-center justify-center gap-4">
            <span className="h-px w-10 bg-gold" />
            <p className="eyebrow !text-gold">Visit the atelier</p>
            <span className="h-px w-10 bg-gold" />
          </div>
          <h2 className="mx-auto mt-6 max-w-3xl text-4xl leading-[1.1] sm:text-5xl lg:text-6xl">
            Let us make something only you could wear.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-ivory/75">
            {siteConfig.location}. Consultations by appointment — message us on
            WhatsApp to find a time that suits you.
          </p>
          <Button
            asChild
            className="mt-10 rounded-none bg-gold px-8 py-6 text-[11px] uppercase tracking-[0.16em] text-charcoal hover:bg-gold-dark"
          >
            <a
              href={consultationEnquiry}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Message VIRSA COUTURE on WhatsApp"
            >
              <MessageCircle className="size-4" />
              Message VIRSA COUTURE
            </a>
          </Button>
        </Container>
      </section>
    </>
  );
}
