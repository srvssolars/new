import type { MetadataRoute } from "next";

import { getSeoSetting } from "@/lib/seo-data";
import { siteConfig } from "@/lib/site-config";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const globalSeo = await getSeoSetting("global");
  const noindex = globalSeo?.robotsMeta?.toLowerCase().includes("noindex");

  return {
    rules: [
      {
        userAgent: "*",
        ...(noindex
          ? { disallow: ["/"] }
          : { allow: "/", disallow: ["/admin", "/api/"] }),
      },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
