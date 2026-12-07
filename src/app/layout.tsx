import type { Metadata } from "next";
import { Cormorant_Garamond, Geist } from "next/font/google";
import "./globals.css";
import { JsonLd } from "@/components/seo/json-ld";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { WhatsappFab } from "@/components/site/whatsapp-fab";
import { WhatsappProvider } from "@/components/site/whatsapp-provider";
import { getSeoSetting } from "@/lib/seo-data";
import { siteConfig } from "@/lib/site-config";
import { organizationSchema } from "@/lib/structured-data";
import { getPublicWhatsappConfig } from "@/lib/whatsapp-config";
import { cn } from "@/lib/utils";

const sans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-serif",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const globalSeo = await getSeoSetting("global");
  const title = globalSeo?.title?.trim() || `${siteConfig.name} — ${siteConfig.tagline}`;
  const description = globalSeo?.description?.trim() || siteConfig.description;

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: title,
      template: `%s | ${siteConfig.name}`,
    },
    description,
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title,
      description,
      locale: "en_IN",
      url: siteConfig.url,
    },
    twitter: {
      card: "summary_large_image",
      ...(globalSeo?.twitterHandle
        ? { site: globalSeo.twitterHandle }
        : {}),
    },
    verification: globalSeo?.googleSiteVerification
      ? { google: globalSeo.googleSiteVerification }
      : undefined,
    robots: globalSeo?.robotsMeta?.toLowerCase().includes("noindex")
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [whatsapp, organization] = await Promise.all([
    getPublicWhatsappConfig(),
    organizationSchema(),
  ]);

  return (
    <html lang="en" className={cn(sans.variable, serif.variable)}>
      <body className="min-h-screen bg-ivory font-sans text-charcoal">
        <JsonLd data={organization} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-maroon focus:px-4 focus:py-2 focus:text-sm focus:text-ivory"
        >
          Skip to content
        </a>
        <WhatsappProvider value={whatsapp}>
          <SiteHeader />
          <main id="main-content">{children}</main>
          <SiteFooter />
          <WhatsappFab />
        </WhatsappProvider>
      </body>
    </html>
  );
}
