"use client";

import Link from "next/link";
import Image from "next/image";
import { Camera, Users, MapPin, Mail, Phone } from "lucide-react";
import { Container } from "@/components/site/container";
import {
  footerCompanyNav,
  footerLegalNav,
  footerShopNav,
} from "@/lib/navigation";
import { useWhatsapp } from "@/components/site/whatsapp-provider";
import { siteConfig } from "@/lib/site-config";

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="font-heading text-xl text-ivory">{title}</h3>
      <div className="mt-5 flex flex-col gap-3">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="text-sm text-ivory/65 transition-colors hover:text-gold"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export function SiteFooter() {
  const { generalHref } = useWhatsapp();

  return (
    <footer className="bg-maroon text-ivory">
      <Container className="py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex size-16 shrink-0 items-center justify-center rounded-full bg-ivory p-2">
                <Image
                  src="/virsa-logo.png"
                  alt=""
                  width={64}
                  height={52}
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-heading text-3xl tracking-[0.2em]">
                  VIRSA
                </span>
                <span className="mt-1 text-[10px] tracking-[0.44em] text-gold">
                  COUTURE
                </span>
              </span>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/70">
              {siteConfig.description}
            </p>

            <div className="mt-8 flex flex-col gap-3 text-sm text-ivory/70">
              <span className="inline-flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
                {siteConfig.location}
              </span>
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-3 hover:text-gold"
              >
                <Mail className="size-4 text-gold" />
                {siteConfig.email}
              </a>
              <a
                href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`}
                className="inline-flex items-center gap-3 hover:text-gold"
              >
                <Phone className="size-4 text-gold" />
                {siteConfig.phone}
              </a>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-ivory/70 hover:text-gold"
              >
                <Camera className="size-5" />
              </a>
              <a
                href={siteConfig.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-ivory/70 hover:text-gold"
              >
                <Users className="size-5" />
              </a>
              <a
                href={generalHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-2 inline-flex items-center gap-2 border border-gold/60 px-4 py-2 text-[10px] uppercase tracking-[0.16em] text-gold transition-colors hover:bg-gold hover:text-maroon"
              >
                WhatsApp us
              </a>
            </div>
          </div>

          <FooterColumn title="Shop" links={footerShopNav} />
          <FooterColumn title="Discover" links={footerCompanyNav} />
          <FooterColumn title="Information" links={footerLegalNav} />
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-ivory/15 pt-8 text-xs text-ivory/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p>Made with care in Raipur, Chhattisgarh.</p>
        </div>
      </Container>
    </footer>
  );
}
