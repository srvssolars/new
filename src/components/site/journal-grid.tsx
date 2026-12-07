import Image from "next/image";
import Link from "next/link";

export type JournalPost = {
  title: string;
  slug: string;
  category: string;
  date: string;
  image: string;
  excerpt: string;
  href?: string;
};

export function JournalGrid({ posts }: { posts: JournalPost[] }) {
  return (
    <div className="mt-12 grid gap-10 md:grid-cols-3">
      {posts.map((post) => (
        <article key={post.slug} className="group">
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
          <h2 className="mt-2 font-heading text-2xl leading-snug text-maroon">
            {post.href ? (
              <Link href={post.href} className="hover:text-maroon-dark">
                {post.title}
              </Link>
            ) : (
              post.title
            )}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-charcoal/65">
            {post.excerpt}
          </p>
          {post.href ? (
            <Link
              href={post.href}
              className="mt-5 inline-block text-[11px] uppercase tracking-[0.14em] text-maroon link-underline"
            >
              Read article
            </Link>
          ) : (
            <span className="mt-5 inline-block text-[11px] uppercase tracking-[0.14em] text-charcoal/50">
              From the atelier
            </span>
          )}
        </article>
      ))}
    </div>
  );
}
