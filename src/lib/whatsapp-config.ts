import { PrismaClient } from "@prisma/client";
import { cache } from "react";

import { siteConfig } from "@/lib/site-config";
import {
  buildGeneralEnquiryUrl,
  buildProductEnquiryUrl,
  type ProductEnquiry,
} from "@/lib/whatsapp";

export type PublicWhatsappConfig = {
  number: string;
  defaultMessage: string;
  productTemplate: string | null;
  enabled: boolean;
};

const fallbackConfig: PublicWhatsappConfig = {
  number: siteConfig.whatsappNumber,
  defaultMessage: siteConfig.defaultEnquiryMessage,
  productTemplate: null,
  enabled: true,
};

// A separate silent client prevents build-time fallback lookups from flooding
// output when MySQL has not been configured yet. Application errors continue
// to use the standard logging client in src/lib/prisma.ts.
const globalForConfigPrisma = globalThis as unknown as {
  whatsappConfigPrisma?: PrismaClient;
};

const configPrisma =
  globalForConfigPrisma.whatsappConfigPrisma ??
  new PrismaClient({ log: [] });

if (process.env.NODE_ENV !== "production") {
  globalForConfigPrisma.whatsappConfigPrisma = configPrisma;
}

/**
 * Server-side WhatsApp configuration. Database settings are managed in
 * /admin/settings/whatsapp; environment variables remain the safe fallback
 * while MySQL is unavailable during installation or local development.
 */
export const getPublicWhatsappConfig = cache(
  async (): Promise<PublicWhatsappConfig> => {
    try {
      const settings = await configPrisma.whatsappSetting.findFirst({
        where: { enabled: true },
        orderBy: { updatedAt: "desc" },
      });

      if (!settings?.number) return fallbackConfig;

      return {
        number: settings.number,
        defaultMessage: settings.defaultMessage || fallbackConfig.defaultMessage,
        productTemplate: settings.productTemplate || null,
        enabled: settings.enabled,
      };
    } catch {
      return fallbackConfig;
    }
  },
);

export async function getGeneralWhatsappHref(message?: string): Promise<string> {
  const config = await getPublicWhatsappConfig();
  return buildGeneralEnquiryUrl(message ?? config.defaultMessage, config.number);
}

export async function getProductWhatsappHref(
  product: ProductEnquiry,
): Promise<string> {
  const config = await getPublicWhatsappConfig();
  return buildProductEnquiryUrl(
    product,
    config.number,
    config.productTemplate,
  );
}
