import { prisma } from "@/lib/prisma";

export type AdminEntityKey =
  | "products"
  | "categories"
  | "collections"
  | "product-images"
  | "banners"
  | "lookbooks"
  | "lookbook-images"
  | "brides"
  | "testimonials"
  | "blogs"
  | "pages"
  | "menus"
  | "seo-settings"
  | "social-settings"
  | "users"
  | "roles"
  | "permissions"
  | "activity-logs";

export type FieldType =
  | "text"
  | "textarea"
  | "number"
  | "checkbox"
  | "slug"
  | "password"
  | "date"
  | "datetime"
  | "enum"
  | "relation"
  | "multiRelation";

export type OptionSource =
  | "categories"
  | "collections"
  | "products"
  | "lookbooks"
  | "menuItems"
  | "roles";

export type AdminField = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  options?: { value: string; label: string }[];
  source?: OptionSource;
  slugFrom?: string;
  defaultValue?: string | number | boolean;
  writeOnly?: boolean;
  help?: string;
};

export type ListColumn = {
  key: string;
  label: string;
};

export type EntityConfig = {
  key: AdminEntityKey;
  label: string;
  singular: string;
  viewPermission: string;
  managePermission: string;
  fields: AdminField[];
  listColumns: ListColumn[];
  orderBy: unknown;
  include?: unknown;
  readOnly?: boolean;
  revalidatePaths?: string[];
};

const booleanField = (
  name: string,
  label: string,
  defaultValue = true,
): AdminField => ({ name, label, type: "checkbox", defaultValue });

const sortField: AdminField = {
  name: "sortOrder",
  label: "Sort order",
  type: "number",
  defaultValue: 0,
};

const activeField = booleanField("isActive", "Active");

export const ADMIN_ENTITIES: Record<AdminEntityKey, EntityConfig> = {
  products: {
    key: "products",
    label: "Products",
    singular: "Product",
    viewPermission: "products.view",
    managePermission: "products.manage",
    include: { category: true },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    revalidatePaths: ["/", "/products"],
    listColumns: [
      { key: "name", label: "Product" },
      { key: "code", label: "Code" },
      { key: "category.name", label: "Category" },
      { key: "price", label: "Price" },
      { key: "isActive", label: "Active" },
    ],
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "slug", label: "Slug", type: "slug", slugFrom: "name" },
      { name: "code", label: "Product code", type: "text", required: true },
      { name: "shortDescription", label: "Short description", type: "textarea" },
      { name: "description", label: "Full description", type: "textarea" },
      { name: "price", label: "Price (INR)", type: "number", required: true },
      { name: "compareAtPrice", label: "Compare-at price", type: "number" },
      {
        name: "categoryId",
        label: "Category",
        type: "relation",
        source: "categories",
        required: true,
      },
      {
        name: "collectionIds",
        label: "Collections",
        type: "multiRelation",
        source: "collections",
        help: "Products can belong to more than one collection.",
      },
      { name: "material", label: "Material", type: "text" },
      { name: "color", label: "Colour", type: "text" },
      { name: "occasion", label: "Occasion", type: "text" },
      booleanField("isFeatured", "Featured", false),
      booleanField("isNewArrival", "New arrival", false),
      booleanField("isCustomisable", "Customisable"),
      activeField,
      sortField,
    ],
  },
  categories: {
    key: "categories",
    label: "Categories",
    singular: "Category",
    viewPermission: "categories.view",
    managePermission: "categories.manage",
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    revalidatePaths: ["/products"],
    listColumns: [
      { key: "name", label: "Name" },
      { key: "slug", label: "Slug" },
      { key: "isActive", label: "Active" },
    ],
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "slug", label: "Slug", type: "slug", slugFrom: "name" },
      { name: "description", label: "Description", type: "textarea" },
      { name: "imageUrl", label: "Image URL", type: "text" },
      activeField,
      sortField,
    ],
  },
  collections: {
    key: "collections",
    label: "Collections",
    singular: "Collection",
    viewPermission: "collections.view",
    managePermission: "collections.manage",
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    revalidatePaths: ["/", "/collections", "/products"],
    listColumns: [
      { key: "name", label: "Name" },
      { key: "slug", label: "Slug" },
      { key: "isActive", label: "Active" },
    ],
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "slug", label: "Slug", type: "slug", slugFrom: "name" },
      { name: "description", label: "Description", type: "textarea" },
      { name: "imageUrl", label: "Image URL", type: "text" },
      activeField,
      sortField,
    ],
  },
  "product-images": {
    key: "product-images",
    label: "Product images",
    singular: "Product image",
    viewPermission: "product-images.view",
    managePermission: "product-images.manage",
    include: { product: true },
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    revalidatePaths: ["/products"],
    listColumns: [
      { key: "product.name", label: "Product" },
      { key: "url", label: "Image URL" },
      { key: "altText", label: "Alt text" },
      { key: "sortOrder", label: "Order" },
    ],
    fields: [
      {
        name: "productId",
        label: "Product",
        type: "relation",
        source: "products",
        required: true,
      },
      { name: "url", label: "Image URL", type: "text", required: true },
      { name: "altText", label: "Alt text", type: "text" },
      { ...sortField, defaultValue: 0 },
    ],
  },
  banners: {
    key: "banners",
    label: "Homepage banners",
    singular: "Banner",
    viewPermission: "banners.view",
    managePermission: "banners.manage",
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    revalidatePaths: ["/"],
    listColumns: [
      { key: "title", label: "Title" },
      { key: "ctaLabel", label: "CTA" },
      { key: "isActive", label: "Active" },
    ],
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "subtitle", label: "Subtitle", type: "textarea" },
      { name: "imageUrl", label: "Image URL", type: "text", required: true },
      { name: "linkUrl", label: "Link URL", type: "text" },
      { name: "ctaLabel", label: "CTA label", type: "text" },
      activeField,
      sortField,
    ],
  },
  lookbooks: {
    key: "lookbooks",
    label: "Lookbook",
    singular: "Lookbook",
    viewPermission: "lookbooks.view",
    managePermission: "lookbooks.manage",
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    revalidatePaths: ["/lookbook", "/"],
    listColumns: [
      { key: "title", label: "Title" },
      { key: "slug", label: "Slug" },
      { key: "season", label: "Season" },
      { key: "isActive", label: "Active" },
    ],
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "slug", label: "Slug", type: "slug", slugFrom: "title" },
      { name: "description", label: "Description", type: "textarea" },
      { name: "coverImageUrl", label: "Cover image URL", type: "text" },
      { name: "season", label: "Season", type: "text" },
      activeField,
      sortField,
    ],
  },
  "lookbook-images": {
    key: "lookbook-images",
    label: "Lookbook images",
    singular: "Lookbook image",
    viewPermission: "lookbook-images.view",
    managePermission: "lookbook-images.manage",
    include: { lookbook: true },
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    revalidatePaths: ["/lookbook"],
    listColumns: [
      { key: "lookbook.title", label: "Lookbook" },
      { key: "imageUrl", label: "Image URL" },
      { key: "caption", label: "Caption" },
      { key: "sortOrder", label: "Order" },
    ],
    fields: [
      {
        name: "lookbookId",
        label: "Lookbook",
        type: "relation",
        source: "lookbooks",
        required: true,
      },
      { name: "imageUrl", label: "Image URL", type: "text", required: true },
      { name: "caption", label: "Caption", type: "text" },
      sortField,
    ],
  },
  brides: {
    key: "brides",
    label: "Our brides",
    singular: "Bride story",
    viewPermission: "brides.view",
    managePermission: "brides.manage",
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    revalidatePaths: ["/our-brides", "/"],
    listColumns: [
      { key: "brideName", label: "Bride" },
      { key: "venue", label: "Venue" },
      { key: "isActive", label: "Active" },
    ],
    fields: [
      { name: "brideName", label: "Bride name", type: "text", required: true },
      { name: "story", label: "Story", type: "textarea", required: true },
      { name: "imageUrl", label: "Image URL", type: "text" },
      { name: "venue", label: "Venue", type: "text" },
      { name: "eventDate", label: "Event date", type: "text" },
      activeField,
      sortField,
    ],
  },
  testimonials: {
    key: "testimonials",
    label: "Testimonials",
    singular: "Testimonial",
    viewPermission: "testimonials.view",
    managePermission: "testimonials.manage",
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    revalidatePaths: ["/", "/our-brides"],
    listColumns: [
      { key: "name", label: "Name" },
      { key: "location", label: "Location" },
      { key: "isActive", label: "Active" },
    ],
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "quote", label: "Quote", type: "textarea", required: true },
      { name: "location", label: "Location", type: "text" },
      { name: "imageUrl", label: "Image URL", type: "text" },
      activeField,
      sortField,
    ],
  },
  blogs: {
    key: "blogs",
    label: "Blogs & journal",
    singular: "Article",
    viewPermission: "blogs.view",
    managePermission: "blogs.manage",
    orderBy: [{ publishedAt: "desc" }, { id: "asc" }],
    revalidatePaths: ["/blogs", "/journal", "/"],
    listColumns: [
      { key: "title", label: "Title" },
      { key: "type", label: "Type" },
      { key: "isPublished", label: "Published" },
    ],
    fields: [
      {
        name: "type",
        label: "Type",
        type: "enum",
        options: [
          { value: "BLOG", label: "Blog" },
          { value: "JOURNAL", label: "Journal" },
        ],
        defaultValue: "BLOG",
      },
      { name: "title", label: "Title", type: "text", required: true },
      { name: "slug", label: "Slug", type: "slug", slugFrom: "title" },
      { name: "excerpt", label: "Excerpt", type: "textarea" },
      { name: "content", label: "Content", type: "textarea", required: true },
      { name: "coverImageUrl", label: "Cover image URL", type: "text" },
      { name: "author", label: "Author", type: "text" },
      { name: "publishedAt", label: "Publish date", type: "datetime" },
      booleanField("isPublished", "Published", false),
    ],
  },
  pages: {
    key: "pages",
    label: "CMS pages",
    singular: "CMS page",
    viewPermission: "pages.view",
    managePermission: "pages.manage",
    orderBy: [{ title: "asc" }],
    revalidatePaths: ["/"],
    listColumns: [
      { key: "title", label: "Title" },
      { key: "slug", label: "Slug" },
      { key: "isPublished", label: "Published" },
    ],
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "slug", label: "Slug", type: "slug", slugFrom: "title" },
      { name: "content", label: "Content", type: "textarea", required: true },
      { name: "metaTitle", label: "Meta title", type: "text" },
      { name: "metaDescription", label: "Meta description", type: "textarea" },
      booleanField("isPublished", "Published"),
    ],
  },
  menus: {
    key: "menus",
    label: "Menus",
    singular: "Menu item",
    viewPermission: "menus.view",
    managePermission: "menus.manage",
    orderBy: [{ location: "asc" }, { sortOrder: "asc" }, { label: "asc" }],
    revalidatePaths: ["/"],
    listColumns: [
      { key: "label", label: "Label" },
      { key: "href", label: "URL" },
      { key: "location", label: "Location" },
      { key: "isActive", label: "Active" },
    ],
    fields: [
      { name: "label", label: "Label", type: "text", required: true },
      { name: "href", label: "URL", type: "text", required: true },
      {
        name: "location",
        label: "Location",
        type: "enum",
        options: [
          { value: "HEADER", label: "Header" },
          { value: "FOOTER", label: "Footer" },
        ],
        defaultValue: "HEADER",
      },
      {
        name: "parentId",
        label: "Parent item",
        type: "relation",
        source: "menuItems",
      },
      activeField,
      sortField,
    ],
  },
  "seo-settings": {
    key: "seo-settings",
    label: "SEO settings",
    singular: "SEO setting",
    viewPermission: "seo.view",
    managePermission: "seo.manage",
    orderBy: [{ pageSlug: "asc" }],
    revalidatePaths: ["/"],
    listColumns: [
      { key: "pageSlug", label: "Page slug" },
      { key: "title", label: "Title" },
      { key: "canonicalUrl", label: "Canonical" },
    ],
    fields: [
      {
        name: "pageSlug",
        label: "Page slug",
        type: "text",
        required: true,
        help: "Use a route path such as home, products, or collections/bridal. Dynamic overrides use product:slug, collection:slug or blog:slug. Use global for site-wide settings.",
      },
      {
        name: "title",
        label: "SEO title",
        type: "text",
        required: true,
        help: "Aim for 50–60 characters.",
      },
      {
        name: "description",
        label: "Meta description",
        type: "textarea",
        help: "Aim for 140–160 characters. Describe the actual page content.",
      },
      { name: "ogImageUrl", label: "OpenGraph image URL", type: "text" },
      {
        name: "canonicalUrl",
        label: "Canonical URL",
        type: "text",
        help: "Leave blank to use the page path on the live site domain.",
      },
      {
        name: "robotsMeta",
        label: "Robots directives",
        type: "text",
        help: "Comma-separated: index, follow, noindex, nofollow, noarchive, nocache. Leave blank for index, follow.",
      },
      {
        name: "googleSiteVerification",
        label: "Google site verification",
        type: "text",
        help: "Only used on the global record. Paste the verification content from Google Search Console.",
      },
      {
        name: "twitterHandle",
        label: "Twitter/X handle",
        type: "text",
        help: "Only used on the global record, for example @virsacouture.",
      },
    ],
  },
  "social-settings": {
    key: "social-settings",
    label: "Social media",
    singular: "Social profile",
    viewPermission: "social.view",
    managePermission: "social.manage",
    orderBy: [{ sortOrder: "asc" }, { platform: "asc" }],
    revalidatePaths: ["/"],
    listColumns: [
      { key: "platform", label: "Platform" },
      { key: "url", label: "URL" },
      { key: "isActive", label: "Active" },
    ],
    fields: [
      { name: "platform", label: "Platform", type: "text", required: true },
      { name: "url", label: "Profile URL", type: "text", required: true },
      activeField,
      sortField,
    ],
  },
  users: {
    key: "users",
    label: "Admin users",
    singular: "Admin user",
    viewPermission: "users.view",
    managePermission: "users.manage",
    include: { role: true },
    orderBy: [{ name: "asc" }],
    listColumns: [
      { key: "name", label: "Name" },
      { key: "email", label: "Email" },
      { key: "role.name", label: "Role" },
      { key: "isActive", label: "Active" },
    ],
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "email", label: "Email", type: "text", required: true },
      {
        name: "password",
        label: "Password",
        type: "password",
        required: true,
        writeOnly: true,
        help: "Leave blank when editing to keep the current password.",
      },
      {
        name: "roleId",
        label: "Role",
        type: "relation",
        source: "roles",
        required: true,
      },
      activeField,
    ],
  },
  roles: {
    key: "roles",
    label: "Roles",
    singular: "Role",
    viewPermission: "roles.view",
    managePermission: "roles.manage",
    orderBy: [{ name: "asc" }],
    listColumns: [
      { key: "name", label: "Name" },
      { key: "description", label: "Description" },
    ],
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "description", label: "Description", type: "textarea" },
    ],
  },
  permissions: {
    key: "permissions",
    label: "Permissions",
    singular: "Permission",
    viewPermission: "permissions.view",
    managePermission: "permissions.manage",
    orderBy: [{ key: "asc" }],
    listColumns: [
      { key: "key", label: "Key" },
      { key: "description", label: "Description" },
    ],
    fields: [
      { name: "key", label: "Key", type: "text", required: true },
      { name: "description", label: "Description", type: "textarea" },
    ],
  },
  "activity-logs": {
    key: "activity-logs",
    label: "Activity logs",
    singular: "Activity log",
    viewPermission: "logs.view",
    managePermission: "logs.view",
    readOnly: true,
    include: { adminUser: true },
    orderBy: [{ createdAt: "desc" }],
    listColumns: [
      { key: "createdAt", label: "When" },
      { key: "action", label: "Action" },
      { key: "entity", label: "Entity" },
      { key: "adminUser.name", label: "User" },
      { key: "details", label: "Details" },
    ],
    fields: [],
  },
};

const delegates: Record<AdminEntityKey, AdminDelegate> = {
  products: prisma.product as unknown as AdminDelegate,
  categories: prisma.category as unknown as AdminDelegate,
  collections: prisma.collection as unknown as AdminDelegate,
  "product-images": prisma.productImage as unknown as AdminDelegate,
  banners: prisma.banner as unknown as AdminDelegate,
  lookbooks: prisma.lookbook as unknown as AdminDelegate,
  "lookbook-images": prisma.lookbookImage as unknown as AdminDelegate,
  brides: prisma.brideStory as unknown as AdminDelegate,
  testimonials: prisma.testimonial as unknown as AdminDelegate,
  blogs: prisma.blogPost as unknown as AdminDelegate,
  pages: prisma.cmsPage as unknown as AdminDelegate,
  menus: prisma.menuItem as unknown as AdminDelegate,
  "seo-settings": prisma.seoSetting as unknown as AdminDelegate,
  "social-settings": prisma.socialMediaSetting as unknown as AdminDelegate,
  users: prisma.adminUser as unknown as AdminDelegate,
  roles: prisma.role as unknown as AdminDelegate,
  permissions: prisma.permission as unknown as AdminDelegate,
  "activity-logs": prisma.activityLog as unknown as AdminDelegate,
};

export type AdminDelegate = {
  findMany(args?: unknown): Promise<Record<string, unknown>[]>;
  findUnique(args: unknown): Promise<Record<string, unknown> | null>;
  create(args: unknown): Promise<{ id: string }>;
  update(args: unknown): Promise<unknown>;
  delete(args: unknown): Promise<unknown>;
};

export function getEntityConfig(key: string): EntityConfig | null {
  return Object.prototype.hasOwnProperty.call(ADMIN_ENTITIES, key)
    ? ADMIN_ENTITIES[key as AdminEntityKey]
    : null;
}

export function getEntityDelegate(key: AdminEntityKey): AdminDelegate {
  return delegates[key];
}

export async function getFieldOptions(
  source: OptionSource,
): Promise<{ value: string; label: string }[]> {
  switch (source) {
    case "categories":
      return (
        await prisma.category.findMany({
          where: { isActive: true },
          orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
          select: { id: true, name: true },
        })
      ).map((item) => ({ value: item.id, label: item.name }));
    case "collections":
      return (
        await prisma.collection.findMany({
          where: { isActive: true },
          orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
          select: { id: true, name: true },
        })
      ).map((item) => ({ value: item.id, label: item.name }));
    case "products":
      return (
        await prisma.product.findMany({
          where: { isActive: true },
          orderBy: [{ name: "asc" }],
          select: { id: true, name: true, code: true },
        })
      ).map((item) => ({ value: item.id, label: `${item.name} (${item.code})` }));
    case "lookbooks":
      return (
        await prisma.lookbook.findMany({
          where: { isActive: true },
          orderBy: [{ sortOrder: "asc" }, { title: "asc" }],
          select: { id: true, title: true },
        })
      ).map((item) => ({ value: item.id, label: item.title }));
    case "menuItems":
      return (
        await prisma.menuItem.findMany({
          orderBy: [{ location: "asc" }, { sortOrder: "asc" }, { label: "asc" }],
          select: { id: true, label: true },
        })
      ).map((item) => ({ value: item.id, label: item.label }));
    case "roles":
      return (
        await prisma.role.findMany({
          orderBy: [{ name: "asc" }],
          select: { id: true, name: true },
        })
      ).map((item) => ({ value: item.id, label: item.name }));
  }
}

export function getNestedValue(row: unknown, path: string): unknown {
  return path.split(".").reduce<unknown>((value, key) => {
    if (value && typeof value === "object") {
      return (value as Record<string, unknown>)[key];
    }
    return undefined;
  }, row);
}
