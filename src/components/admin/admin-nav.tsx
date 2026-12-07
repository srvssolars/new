import Link from "next/link";
import Image from "next/image";

import { logoutAction } from "@/app/admin/login/actions";
import { ADMIN_NAV, hasPermission } from "@/lib/admin/permissions";

type AdminNavProps = {
  permissions: string[];
};

export function AdminNav({ permissions }: AdminNavProps) {
  return (
    <nav className="flex h-full flex-col gap-8" aria-label="Admin navigation">
      <div>
        <Link
          href="/admin"
          className="flex items-center gap-3 font-heading text-2xl text-ivory"
        >
          <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-ivory p-1.5">
            <Image
              src="/virsa-logo.png"
              alt=""
              width={64}
              height={52}
              className="h-full w-full object-contain"
            />
          </span>
          <span>
            VIRSA <span className="text-gold">COUTURE</span>
          </span>
        </Link>
        <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-ivory/45">
          Private administration
        </p>
      </div>

      <div className="flex-1 space-y-6 overflow-y-auto pr-1">
        {ADMIN_NAV.map((section) => {
          const items = section.items.filter((item) =>
            hasPermission(permissions, item.permission),
          );

          if (items.length === 0) return null;

          return (
            <div key={section.group}>
              <p className="text-[10px] uppercase tracking-[0.2em] text-gold/70">
                {section.group}
              </p>
              <ul className="mt-2 space-y-1">
                {items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block px-3 py-2 text-sm text-ivory/75 transition-colors hover:bg-ivory/10 hover:text-ivory"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <div className="border-t border-ivory/15 pt-4">
        <Link
          href="/"
          className="block px-3 py-2 text-xs text-ivory/60 hover:text-ivory"
        >
          View public site
        </Link>
        <form action={logoutAction}>
          <button
            type="submit"
            className="w-full px-3 py-2 text-left text-xs text-ivory/60 hover:text-ivory"
          >
            Sign out
          </button>
        </form>
      </div>
    </nav>
  );
}
