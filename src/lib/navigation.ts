export type NavItem = {
  label: string;
  href: string;
};

export const headerNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Collections", href: "/collections" },
  { label: "Bridal", href: "/collections/bridal" },
  { label: "Custom Couture", href: "/custom-couture" },
  { label: "Lookbook", href: "/lookbook" },
  { label: "Our Brides", href: "/our-brides" },
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
];

export const footerShopNav: NavItem[] = [
  { label: "All products", href: "/products" },
  { label: "Bridal collection", href: "/collections/bridal" },
  { label: "Women's wear", href: "/collections/womens-wear" },
  { label: "Men's wear", href: "/collections/mens-wear" },
  { label: "Kids' wear", href: "/collections/kids-wear" },
  { label: "Festive collection", href: "/collections/festive" },
  { label: "Sarees", href: "/collections/sarees" },
];

export const footerCompanyNav: NavItem[] = [
  { label: "About us", href: "/about" },
  { label: "Custom couture", href: "/custom-couture" },
  { label: "Lookbook", href: "/lookbook" },
  { label: "Our brides", href: "/our-brides" },
  { label: "Fashion journal", href: "/journal" },
  { label: "Blogs", href: "/blogs" },
  { label: "FAQs", href: "/faqs" },
];

export const footerLegalNav: NavItem[] = [
  { label: "Privacy policy", href: "/privacy" },
  { label: "Terms & conditions", href: "/terms" },
];
