import { Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";

export const PRODUCT_SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest first" },
  { value: "price-low", label: "Price: low to high" },
  { value: "price-high", label: "Price: high to low" },
  { value: "name", label: "Name: A to Z" },
] as const;

export type ProductSort = (typeof PRODUCT_SORT_OPTIONS)[number]["value"];

export type CatalogueFilterOption = {
  name: string;
  slug: string;
};

export type CatalogueAttribute = {
  key: string;
  value: string;
};

export type CatalogueProduct = {
  id: string;
  name: string;
  slug: string;
  code: string;
  price: string;
  image: string;
  imageAlt: string;
  gallery: string[];
  galleryAlts: string[];
  category: string;
  categorySlug: string;
  collection: string;
  collectionSlugs: string[];
  shortDescription: string;
  description: string;
  material: string;
  customisable: boolean;
  isNewArrival: boolean;
  isFeatured: boolean;
  attributes: CatalogueAttribute[];
};

export type CatalogueCollection = CatalogueFilterOption & {
  description: string;
  image: string;
  productCount: number;
  products: CatalogueProduct[];
};

export type CatalogueQuery = {
  collection?: string;
  category?: string;
  sort?: ProductSort;
};

const DEFAULT_PRODUCT_IMAGE =
  "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1200&h=1500&q=85";
const DEFAULT_COLLECTION_IMAGE =
  "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1400&h=1100&q=85";

const productInclude = {
  category: true,
  images: { orderBy: { sortOrder: "asc" as const } },
  collections: {
    include: { collection: true },
    orderBy: { sortOrder: "asc" as const },
  },
  attributes: { orderBy: { sortOrder: "asc" as const } },
} satisfies Prisma.ProductInclude;

type ProductWithRelations = Prisma.ProductGetPayload<{
  include: typeof productInclude;
}>;

type PriceValue = Prisma.Decimal | number | string;

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function formatProductPrice(value: PriceValue): string {
  const amount = typeof value === "number" ? value : Number(value.toString());
  return inrFormatter.format(Number.isFinite(amount) ? amount : 0);
}

export function normaliseProductSort(value?: string | null): ProductSort {
  return PRODUCT_SORT_OPTIONS.some((option) => option.value === value)
    ? (value as ProductSort)
    : "featured";
}

function productOrderBy(sort: ProductSort): Prisma.ProductOrderByWithRelationInput[] {
  switch (sort) {
    case "newest":
      return [{ isNewArrival: "desc" }, { createdAt: "desc" }];
    case "price-low":
      return [{ price: "asc" }, { name: "asc" }];
    case "price-high":
      return [{ price: "desc" }, { name: "asc" }];
    case "name":
      return [{ name: "asc" }];
    case "featured":
    default:
      return [{ isFeatured: "desc" }, { sortOrder: "asc" }, { name: "asc" }];
  }
}

function mapProduct(row: ProductWithRelations): CatalogueProduct {
  const images = row.images;
  const imageUrls = images.map((image) => image.url);
  const imageAlts = images.map(
    (image) => image.altText?.trim() || `${row.name} from VIRSA COUTURE`,
  );
  const primaryCollection = row.collections[0]?.collection;
  const fabricAttribute = row.attributes.find(
    (attribute) => attribute.key.toLowerCase() === "fabric",
  );

  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    code: row.code,
    price: formatProductPrice(row.price),
    image: imageUrls[0] ?? DEFAULT_PRODUCT_IMAGE,
    imageAlt: imageAlts[0] ?? `${row.name} from VIRSA COUTURE`,
    gallery: imageUrls.slice(1),
    galleryAlts: imageAlts.slice(1),
    category: row.category.name,
    categorySlug: row.category.slug,
    collection: primaryCollection?.name ?? row.category.name,
    collectionSlugs: row.collections.map((item) => item.collection.slug),
    shortDescription: row.shortDescription ?? "",
    description: row.description ?? row.shortDescription ?? "",
    material: row.material ?? fabricAttribute?.value ?? "",
    customisable: row.isCustomisable,
    isNewArrival: row.isNewArrival,
    isFeatured: row.isFeatured,
    attributes: row.attributes.map((attribute) => ({
      key: attribute.key,
      value: attribute.value,
    })),
  };
}

export async function getCatalogueFilters(): Promise<{
  categories: CatalogueFilterOption[];
  collections: CatalogueFilterOption[];
}> {
  const [categories, collections] = await Promise.all([
    prisma.category.findMany({
      where: { isActive: true },
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
      select: { name: true, slug: true },
    }),
    prisma.collection.findMany({
      where: { isActive: true },
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
      select: { name: true, slug: true },
    }),
  ]);

  return { categories, collections };
}

export async function getCatalogueProducts({
  collection,
  category,
  sort = "featured",
}: CatalogueQuery = {}): Promise<CatalogueProduct[]> {
  const where: Prisma.ProductWhereInput = { isActive: true };

  if (collection) {
    where.collections = {
      some: { collection: { slug: collection, isActive: true } },
    };
  }

  if (category) {
    where.category = { slug: category, isActive: true };
  }

  const rows = await prisma.product.findMany({
    where,
    include: productInclude,
    orderBy: productOrderBy(sort),
  });

  return rows.map(mapProduct);
}

export async function getProductBySlug(
  slug: string,
): Promise<CatalogueProduct | null> {
  const row = await prisma.product.findFirst({
    where: { slug, isActive: true },
    include: productInclude,
  });

  return row ? mapProduct(row) : null;
}

export async function getRelatedProducts(
  product: CatalogueProduct,
  limit = 4,
): Promise<CatalogueProduct[]> {
  const rows = await prisma.product.findMany({
    where: {
      isActive: true,
      slug: { not: product.slug },
      OR: [
        { category: { slug: product.categorySlug } },
        {
          collections: {
            some: {
              collection: { slug: { in: product.collectionSlugs } },
            },
          },
        },
      ],
    },
    include: productInclude,
    orderBy: productOrderBy("featured"),
    take: limit,
  });

  return rows.map(mapProduct);
}

export async function getCollectionBySlug(
  slug: string,
): Promise<CatalogueCollection | null> {
  const collection = await prisma.collection.findFirst({
    where: { slug, isActive: true },
    select: {
      id: true,
      name: true,
      slug: true,
      description: true,
      imageUrl: true,
    },
  });

  if (!collection) return null;

  const rows = await prisma.product.findMany({
    where: {
      isActive: true,
      collections: { some: { collectionId: collection.id } },
    },
    include: productInclude,
    orderBy: productOrderBy("featured"),
  });

  const products = rows.map(mapProduct);

  return {
    name: collection.name,
    slug: collection.slug,
    description: collection.description ?? "",
    image: collection.imageUrl ?? DEFAULT_COLLECTION_IMAGE,
    productCount: products.length,
    products,
  };
}
