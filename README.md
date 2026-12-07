# VIRSA COUTURE

Premium Indian fashion catalogue and brand website for VIRSA COUTURE, Vishal Nagar, Raipur, Chhattisgarh, India.

**Business model:** browse products and collections, then enquire directly on WhatsApp. There is deliberately **no cart, checkout, online payment, payment gateway or online order processing**.

## Stack

- Next.js 15 (App Router), React 19, TypeScript
- Tailwind CSS 4
- shadcn/ui (Radix base)
- Prisma ORM 6 with MySQL
- Target hosting: Hostinger Business Node.js Web App

## Current status

This is a working foundation, not the finished product:

- Brand design system: deep maroon, ivory, antique gold and charcoal; serif headings and sans-serif body text.
- Public routes: home, about, collections, six collection detail pages, product catalogue, product details, custom couture, lookbook, our brides, journal, blogs, contact, FAQs, privacy, terms and 404.
- Reusable WhatsApp utility with centrally configured number and product-specific messages containing name, code, price, URL and enquiry text.
- Prisma schema covering catalogue, editorial content, settings, users, roles, permissions and logs.
- MySQL-backed admin CRUD for products, categories, collections, product images, banners, lookbooks, lookbook images, bride stories, testimonials, blogs, CMS pages, menus, SEO, WhatsApp, business details, social media, users, roles, permissions and activity logs.
- `/admin` is a protected admin area with hashed passwords, signed HTTP-only sessions, role-based permissions and activity logging. The public footer no longer links to it.
- The product catalogue, product detail pages and collection detail pages read active products, categories and collections from MySQL through Prisma. `src/lib/data.ts` remains temporary editorial sample data for the other brand sections and is the reference used by the database seed.
- Technical SEO: admin-managed titles, descriptions, canonical URLs, OG images, robots directives, site verification and Twitter/X handle; generated sitemap and robots.txt; Product, Organization, BreadcrumbList, CollectionPage, Article/BlogPosting JSON-LD; accessible image alt text and internal links.
- Editorial images are Unsplash placeholders. Replace them with licensed VIRSA COUTURE photography before launch.
- Privacy and terms pages contain draft copy. Have them legally reviewed before publishing.

The original project brief was truncated at the database-model section. The remaining requirements are needed before completing the full schema, admin panel and content-management workflow.

## Local setup

Use npm from PowerShell with `npm.cmd` if script execution is disabled:

```powershell
& "C:\Program Files\nodejs\npm.cmd" install
Copy-Item .env.example .env.local
```

Edit `.env.local`:

```dotenv
DATABASE_URL="mysql://user:password@localhost:3306/virsa_couture"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
NEXT_PUBLIC_WHATSAPP_NUMBER="919999999999"
ADMIN_SESSION_SECRET="a-long-random-string"
ADMIN_EMAIL="admin@virsacouture.com"
ADMIN_PASSWORD="change-this-password"
GOOGLE_SITE_VERIFICATION=""
NEXT_PUBLIC_TWITTER_HANDLE=""
```

`NEXT_PUBLIC_WHATSAPP_NUMBER` must contain digits only, in international format, without `+`. It is used in `https://wa.me/<number>?text=<encoded message>`. The seeded WhatsApp database setting uses the same value and can then be changed from `/admin/settings/whatsapp`.

`ADMIN_SESSION_SECRET` must be at least 16 characters and is required in production. `ADMIN_EMAIL` and `ADMIN_PASSWORD` are used once by the seed to create the first Super Admin. Production seeding refuses to run without `ADMIN_PASSWORD` of at least 12 characters, so an unconfigured example environment cannot create a known-password admin. Change the seeded password immediately after the first sign-in; changing it invalidates existing admin sessions.

Generate the Prisma client and create the first migration:

```powershell
& "C:\Program Files\nodejs\npx.cmd" prisma generate
& "C:\Program Files\nodejs\npx.cmd" prisma migrate dev
& "C:\Program Files\nodejs\npm.cmd" run db:seed
```

`prisma migrate dev` applies `prisma/migrations/20261127000000_init` and `prisma/migrations/20261127010000_seo_fields`. For Hostinger, use `prisma migrate deploy` after setting `DATABASE_URL`.

The seed writes starter categories, collections, products, images, attributes, permissions, three roles, the first admin user, default business/WhatsApp settings and default SEO records to MySQL. It is safe to rerun; it upserts records and refreshes seeded images, attributes and role permissions without overwriting admin-edited SEO values. `GOOGLE_SITE_VERIFICATION` and `NEXT_PUBLIC_TWITTER_HANDLE` are seeded into the global SEO record only when it is first created; update them later in `/admin/seo-settings`. Replace the seeded Unsplash URLs with licensed VIRSA COUTURE photography before launch.

Run locally:

```powershell
& "C:\Program Files\nodejs\npm.cmd" run dev
& "C:\Program Files\nodejs\npm.cmd" run build
& "C:\Program Files\nodejs\npm.cmd" run lint
```

Sign in at `/admin/login`. The protected area checks permissions on every page and server action. `Viewer` is read-only, `Editor` can manage catalogue and editorial content, and `Super Admin` has full access. Role permissions can be changed from `/admin/roles`.

## Technical SEO

Open `/admin/seo-settings` to manage SEO records. The `pageSlug` field selects the page to override:

- `global` — site-wide verification token, Twitter/X handle and default title/description.
- Static slugs such as `home`, `about`, `products`, `collections`, `blogs`, `journal`, `contact`, `custom-couture`, `lookbook`, `our-brides`, `faqs`, `privacy` and `terms`.
- Dynamic overrides: `product:<slug>`, `collection:<slug>` and `blog:<slug>`. These override the content-derived default for one product, collection or article.

Available fields are SEO title, meta description, canonical URL, OpenGraph image, robots directives, Google site verification content and Twitter/X handle. Leave canonical blank to use the live page path. Leave robots directives blank for `index, follow`. Only real, published data is marked up: there is no review, rating or offer-stock schema.

Additional behaviour:

- `/sitemap.xml` lists public static pages and active catalogue/blog records, excluding records explicitly set to `noindex`.
- `/robots.txt` allows public pages, disallows `/admin` and `/api/`, and points to the sitemap.
- `/opengraph-image` generates a branded 1200×630 PNG; per-page images come from content or an admin override.
- Product, collection and article detail pages emit their relevant JSON-LD plus `BreadcrumbList`; the root layout emits `Organization` using business and social settings.
- Product image alt text from `/admin/product-images` is used on public product pages.
- Published blog posts created in `/admin/blogs` render at `/blogs/[slug]`; published journal posts render at `/journal/[slug]` and are linked from their listing pages.

For Google Search Console, add the verification token either to `GOOGLE_SITE_VERIFICATION` before seeding or to the `global` SEO record in admin. Then submit `https://your-domain/sitemap.xml`.

## Useful paths

| Path | Purpose |
| --- | --- |
| `src/lib/site-config.ts` | Central brand values and configurable public settings |
| `src/lib/whatsapp.ts` | WhatsApp URL and message builders |
| `src/lib/data.ts` | Temporary editorial data and seed reference |
| `src/lib/catalogue.ts` | Prisma-backed catalogue queries and view models |
| `src/lib/seo.ts` | Metadata builder with admin overrides |
| `src/lib/seo-data.ts` | SEO, sitemap, business, social and article queries |
| `src/lib/structured-data.ts` | Organization, breadcrumb, product, collection and article JSON-LD |
| `src/app/sitemap.ts` | Generated XML sitemap |
| `src/app/robots.ts` | Generated robots.txt |
| `src/app/opengraph-image.tsx` | Branded default OpenGraph image |
| `src/lib/whatsapp-config.ts` | Database-backed WhatsApp settings with environment fallback |
| `src/lib/admin/auth.ts` | Password hashing, signed sessions and authorization guards |
| `src/lib/admin/permissions.ts` | Permission keys and protected navigation |
| `src/lib/admin/registry.ts` | Admin CRUD entity registry |
| `src/lib/navigation.ts` | Header and footer menus |
| `src/lib/prisma.ts` | Prisma client singleton |
| `prisma/schema.prisma` | MySQL data models |
| `prisma/seed.mjs` | Starter catalogue data written to MySQL |
| `src/app/globals.css` | Brand design tokens and shared styles |
| `src/components/site/` | Reusable site components |

## Hostinger notes

- Use a Node.js version supported by Next.js 15 (Node 20 or newer).
- Build with `npm run build`, start with `npm start`.
- Set `DATABASE_URL`, `NEXT_PUBLIC_SITE_URL`, all `NEXT_PUBLIC_*` values and `ADMIN_SESSION_SECRET` in the Hostinger environment before building. `NEXT_PUBLIC_*` values are compiled into the client bundle.
- Set `NEXT_PUBLIC_SITE_URL` to the live domain so WhatsApp product messages, canonical URLs, OpenGraph URLs, structured data and the sitemap use the correct domain.
- Run `npm run db:seed` once after the first migration to create the Super Admin, permissions and default settings, then sign in and change the password.
- Add the Google Search Console verification token to the `global` SEO record or seed it through `GOOGLE_SITE_VERIFICATION` before the first seed. Submit `/sitemap.xml` after deployment.
- Add an SSL certificate and restrict database access to the application. Admin cookies are marked `Secure` in production.

## Next steps

1. Provide the missing part of the brief after `- B` in the database-model list.
2. Apply migrations and the seed against the live MySQL database, then complete an end-to-end admin and WhatsApp smoke test.
3. Configure the real WhatsApp number, business details, social links and SEO records in the admin panel.
4. Verify the live domain in Google Search Console and submit `/sitemap.xml`.
5. Extend Prisma-backed queries from the catalogue and articles to the remaining editorial pages, CMS pages and menus.
6. Replace placeholder photography with licensed brand assets and add reviewed legal copy.
7. Re-run lint, Prisma validation and the production build after every schema or content-layer change.
