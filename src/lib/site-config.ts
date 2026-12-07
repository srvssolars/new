/**
 * Central brand and configuration values.
 * Environment variables allow host-specific overrides without code edits.
 */
export const siteConfig = {
  name: "VIRSA COUTURE",
  shortName: "Virsa Couture",
  tagline: "Heirloom craft, worn today.",
  description:
    "Premium Indian couture, bridal wear and customised clothing from Vishal Nagar, Raipur. Browse the catalogue and enquire directly on WhatsApp.",
  location: "Vishal Nagar, Raipur, Chhattisgarh, India",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(
    /\/$/,
    "",
  ),
  whatsappNumber: (
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919999999999"
  ).replace(/[^\d]/g, ""),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@virsacouture.com",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "+91 99999 99999",
  instagramUrl:
    process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "https://www.instagram.com/",
  facebookUrl:
    process.env.NEXT_PUBLIC_FACEBOOK_URL ?? "https://www.facebook.com/",
  defaultEnquiryMessage:
    "Hello VIRSA COUTURE, I would like to know more about your collections and availability.",
} as const;

export const brandColours = {
  maroon: "#591C1D",
  ivory: "#FFFFFF",
  gold: "#D6BD98",
  charcoal: "#242020",
} as const;
