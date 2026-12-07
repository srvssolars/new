"use client";

import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWhatsapp } from "@/components/site/whatsapp-provider";
import type { ProductEnquiry } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

type EnquiryButtonProps = {
  product: ProductEnquiry;
  label?: string;
  className?: string;
  variant?: "default" | "outline" | "secondary" | "ghost" | "link";
  showIcon?: boolean;
};

export function EnquiryButton({
  product,
  label = "Enquire on WhatsApp",
  className,
  variant = "default",
  showIcon = true,
}: EnquiryButtonProps) {
  const { productHref } = useWhatsapp();

  return (
    <Button
      asChild
      variant={variant}
      className={cn(
        "rounded-none px-6 py-5 text-[11px] font-medium uppercase tracking-[0.16em]",
        variant === "default" &&
          "bg-maroon text-ivory hover:bg-maroon-dark",
        variant === "outline" &&
          "border-maroon text-maroon hover:bg-maroon hover:text-ivory",
        className,
      )}
    >
      <a
        href={productHref(product)}
        target="_blank"
        rel="noopener noreferrer"
      >
        {showIcon ? <MessageCircle className="size-4" /> : null}
        {label}
      </a>
    </Button>
  );
}
