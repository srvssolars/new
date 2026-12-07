"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/site/container";
import { headerNav } from "@/lib/navigation";
import { useWhatsapp } from "@/components/site/whatsapp-provider";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { generalHref } = useWhatsapp();
  const whatsappHref = generalHref();

  return (
    <header className="sticky top-0 z-50 border-b border-stone bg-ivory/95 backdrop-blur-md">
      <Container className="flex h-20 items-center justify-between gap-6">
        <Link
          href="/"
          className="flex items-center gap-2 leading-none"
          onClick={() => setOpen(false)}
          aria-label="VIRSA COUTURE home"
        >
          <Image
            src="/virsa-logo.png"
            alt=""
            width={64}
            height={52}
            priority
            className="h-11 w-14 shrink-0 object-contain"
          />
          <span className="flex flex-col">
            <span className="font-heading text-[26px] tracking-[0.2em] text-maroon">
              VIRSA
            </span>
            <span className="mt-1 text-[9px] tracking-[0.44em] text-charcoal/70">
              COUTURE
            </span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-5 xl:flex"
          aria-label="Primary navigation"
        >
          {headerNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "link-underline text-[10px] font-medium uppercase tracking-[0.14em] text-charcoal/70 transition-colors hover:text-maroon",
                pathname === item.href && "text-maroon",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            asChild
            className="hidden h-10 rounded-none bg-maroon px-5 text-[10px] uppercase tracking-[0.14em] text-ivory hover:bg-maroon-dark sm:inline-flex"
          >
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="size-4" />
              Enquire now
            </a>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="size-10 rounded-none text-maroon xl:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </Container>

      {open ? (
        <nav
          className="border-t border-stone bg-ivory xl:hidden"
          aria-label="Mobile navigation"
        >
          <Container className="grid gap-0 py-4">
            {headerNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "border-b border-stone/70 py-3 font-heading text-xl text-charcoal last:border-b-0",
                  pathname === item.href && "text-maroon",
                )}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center justify-center gap-2 bg-maroon px-5 py-4 text-[11px] uppercase tracking-[0.16em] text-ivory"
            >
              <MessageCircle className="size-4" />
              Enquire on WhatsApp
            </a>
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
