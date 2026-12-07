import { siteConfig } from "@/lib/site-config";

export type ProductEnquiry = {
  name: string;
  code: string;
  price: string;
  url: string;
  message?: string;
};

export type ProductMessageTemplate = {
  productName: string;
  productCode: string;
  price: string;
  productUrl: string;
  enquiryText: string;
};

/** Normalise any configurable number to the digits-only format wa.me expects. */
export function normaliseWhatsappNumber(number: string): string {
  return number.replace(/[^\d]/g, "");
}

/** Build a wa.me deep link from a message and an optional number override. */
export function buildWhatsappUrl(
  message: string,
  number: string = siteConfig.whatsappNumber,
): string {
  const safeNumber = normaliseWhatsappNumber(number);
  return `https://wa.me/${safeNumber}?text=${encodeURIComponent(message)}`;
}

function renderTemplate(
  template: string,
  variables: ProductMessageTemplate,
): string {
  return template.replace(/{{\s*(\w+)\s*}}/g, (_match, key: string) => {
    return variables[key as keyof ProductMessageTemplate] ?? "";
  });
}

/**
 * Product enquiries always include the product name, code, price, URL and
 * a short enquiry message, as required by the business model. A configured
 * template may change the wording, but required details are never dropped.
 */
export function buildProductEnquiryMessage(
  product: ProductEnquiry,
  template?: string | null,
): string {
  const enquiryText = product.message ?? "";
  const variables: ProductMessageTemplate = {
    productName: product.name,
    productCode: product.code,
    price: product.price,
    productUrl: product.url,
    enquiryText,
  };

  const requiredDetails = [
    `Product: ${product.name}`,
    `Product code: ${product.code}`,
    `Price: ${product.price}`,
    `Product link: ${product.url}`,
    enquiryText ? `Enquiry: ${enquiryText}` : "",
  ].filter(Boolean);

  if (!template?.trim()) {
    return [
      `Hello ${siteConfig.name}, I would like to enquire about ${product.name}.`,
      ...requiredDetails,
      "Please share availability, sizing and customisation options.",
    ].join("\n");
  }

  const rendered = renderTemplate(template, variables).trim();
  const missingDetails = requiredDetails.filter(
    (detail) => !rendered.includes(detail),
  );

  return [rendered, ...missingDetails].filter(Boolean).join("\n");
}

export function buildProductEnquiryUrl(
  product: ProductEnquiry,
  number?: string,
  template?: string | null,
): string {
  return buildWhatsappUrl(
    buildProductEnquiryMessage(product, template),
    number,
  );
}

export function buildGeneralEnquiryUrl(
  message: string = siteConfig.defaultEnquiryMessage,
  number?: string,
): string {
  return buildWhatsappUrl(message, number);
}
