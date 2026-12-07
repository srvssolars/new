"use client";

import { MessageCircle } from "lucide-react";
import { useWhatsapp } from "@/components/site/whatsapp-provider";

export function WhatsappFab() {
  const { generalHref } = useWhatsapp();

  return (
    <a
      href={generalHref()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with VIRSA COUTURE on WhatsApp"
      className="fixed bottom-6 right-5 z-50 inline-flex size-14 items-center justify-center rounded-full bg-maroon text-ivory shadow-[0_12px_40px_-12px_rgba(36,32,32,0.6)] transition-transform duration-300 hover:-translate-y-1 hover:bg-maroon-dark sm:bottom-8 sm:right-8"
    >
      <MessageCircle className="size-6" />
    </a>
  );
}
