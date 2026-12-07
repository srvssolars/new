export type PermissionDefinition = {
  key: string;
  label: string;
  group: string;
};

export const ADMIN_PERMISSIONS: PermissionDefinition[] = [
  { key: "dashboard.view", label: "View dashboard", group: "Overview" },

  { key: "products.view", label: "View products", group: "Catalogue" },
  { key: "products.manage", label: "Manage products", group: "Catalogue" },
  { key: "categories.view", label: "View categories", group: "Catalogue" },
  { key: "categories.manage", label: "Manage categories", group: "Catalogue" },
  { key: "collections.view", label: "View collections", group: "Catalogue" },
  { key: "collections.manage", label: "Manage collections", group: "Catalogue" },
  { key: "product-images.view", label: "View product images", group: "Catalogue" },
  { key: "product-images.manage", label: "Manage product images", group: "Catalogue" },

  { key: "banners.view", label: "View homepage banners", group: "Content" },
  { key: "banners.manage", label: "Manage homepage banners", group: "Content" },
  { key: "lookbooks.view", label: "View lookbooks", group: "Content" },
  { key: "lookbooks.manage", label: "Manage lookbooks", group: "Content" },
  { key: "lookbook-images.view", label: "View lookbook images", group: "Content" },
  { key: "lookbook-images.manage", label: "Manage lookbook images", group: "Content" },
  { key: "brides.view", label: "View bride stories", group: "Content" },
  { key: "brides.manage", label: "Manage bride stories", group: "Content" },
  { key: "testimonials.view", label: "View testimonials", group: "Content" },
  { key: "testimonials.manage", label: "Manage testimonials", group: "Content" },
  { key: "blogs.view", label: "View blogs and journal", group: "Content" },
  { key: "blogs.manage", label: "Manage blogs and journal", group: "Content" },
  { key: "pages.view", label: "View CMS pages", group: "Content" },
  { key: "pages.manage", label: "Manage CMS pages", group: "Content" },
  { key: "menus.view", label: "View menus", group: "Content" },
  { key: "menus.manage", label: "Manage menus", group: "Content" },

  { key: "seo.view", label: "View SEO settings", group: "Settings" },
  { key: "seo.manage", label: "Manage SEO settings", group: "Settings" },
  { key: "whatsapp.view", label: "View WhatsApp settings", group: "Settings" },
  { key: "whatsapp.manage", label: "Manage WhatsApp settings", group: "Settings" },
  { key: "business.view", label: "View business settings", group: "Settings" },
  { key: "business.manage", label: "Manage business settings", group: "Settings" },
  { key: "social.view", label: "View social settings", group: "Settings" },
  { key: "social.manage", label: "Manage social settings", group: "Settings" },

  { key: "users.view", label: "View admin users", group: "Administration" },
  { key: "users.manage", label: "Manage admin users", group: "Administration" },
  { key: "roles.view", label: "View roles", group: "Administration" },
  { key: "roles.manage", label: "Manage roles", group: "Administration" },
  { key: "permissions.view", label: "View permissions", group: "Administration" },
  { key: "permissions.manage", label: "Manage permissions", group: "Administration" },
  { key: "logs.view", label: "View activity logs", group: "Administration" },
];

export const ALL_PERMISSION_KEYS = ADMIN_PERMISSIONS.map(
  (permission) => permission.key,
);

export type AdminNavItem = {
  label: string;
  href: string;
  permission: string;
};

export const ADMIN_NAV: { group: string; items: AdminNavItem[] }[] = [
  {
    group: "Overview",
    items: [{ label: "Dashboard", href: "/admin", permission: "dashboard.view" }],
  },
  {
    group: "Catalogue",
    items: [
      { label: "Products", href: "/admin/products", permission: "products.view" },
      { label: "Categories", href: "/admin/categories", permission: "categories.view" },
      { label: "Collections", href: "/admin/collections", permission: "collections.view" },
      {
        label: "Product images",
        href: "/admin/product-images",
        permission: "product-images.view",
      },
    ],
  },
  {
    group: "Content",
    items: [
      { label: "Homepage banners", href: "/admin/banners", permission: "banners.view" },
      { label: "Lookbook", href: "/admin/lookbooks", permission: "lookbooks.view" },
      {
        label: "Lookbook images",
        href: "/admin/lookbook-images",
        permission: "lookbook-images.view",
      },
      { label: "Our brides", href: "/admin/brides", permission: "brides.view" },
      {
        label: "Testimonials",
        href: "/admin/testimonials",
        permission: "testimonials.view",
      },
      { label: "Blogs & journal", href: "/admin/blogs", permission: "blogs.view" },
      { label: "CMS pages", href: "/admin/pages", permission: "pages.view" },
      { label: "Menus", href: "/admin/menus", permission: "menus.view" },
    ],
  },
  {
    group: "Settings",
    items: [
      { label: "SEO settings", href: "/admin/seo-settings", permission: "seo.view" },
      {
        label: "WhatsApp",
        href: "/admin/settings/whatsapp",
        permission: "whatsapp.view",
      },
      {
        label: "Business details",
        href: "/admin/settings/business",
        permission: "business.view",
      },
      {
        label: "Social media",
        href: "/admin/social-settings",
        permission: "social.view",
      },
    ],
  },
  {
    group: "Administration",
    items: [
      { label: "Users", href: "/admin/users", permission: "users.view" },
      { label: "Roles", href: "/admin/roles", permission: "roles.view" },
      {
        label: "Permissions",
        href: "/admin/permissions",
        permission: "permissions.view",
      },
      { label: "Activity logs", href: "/admin/activity-logs", permission: "logs.view" },
    ],
  },
];

export function hasPermission(permissions: string[], permission: string): boolean {
  return permissions.includes("*") || permissions.includes(permission);
}
