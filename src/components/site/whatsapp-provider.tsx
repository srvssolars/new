"use client";

import { createContext, useContext, type ReactNode } from "react";

import { siteConfig } from "@/lib/site-config";
import {
  buildGeneralEnquiryUrl,
  buildProductEnquiryUrl,
  type ProductEnquiry,
} from "@/lib/whatsapp";
import type { PublicWhatsappConfig } from "@/lib/whatsapp-config";

const fallbackConfig: PublicWhatsappConfig = {
  number: siteConfig.whatsappNumber,
  defaultMessage: siteConfig.defaultEnquiryMessage,
  productTemplate: null,
  enabled: true,
};

const WhatsappContext = createContext<PublicWhatsappConfig>(fallbackConfig);

export function WhatsappProvider({
  value,
  children,
}: {
  value: PublicWhatsappConfig;
  children: ReactNode;
}) {
  return (
    <WhatsappContext.Provider value={value}>
      {children}
    </WhatsappContext.Provider>
  );
}

export function useWhatsapp() {
  const config = useContext(WhatsappContext);

  return {
    config,
    generalHref: (message?: string) =>
      buildGeneralEnquiryUrl(message ?? config.defaultMessage, config.number),
    productHref: (product: ProductEnquiry) =>
      buildProductEnquiryUrl(product, config.number, config.productTemplate),
  };
}
