import Link from "next/link";

import { Button } from "@/components/ui/button";
import { requireAdmin } from "@/lib/admin/auth";

export const metadata = {
  title: "Access denied",
};

export default async function AdminForbiddenPage() {
  await requireAdmin();

  return (
    <div className="mx-auto max-w-xl border border-stone bg-ivory px-8 py-16 text-center">
      <p className="text-[10px] uppercase tracking-[0.22em] text-gold-dark">
        Access denied
      </p>
      <h1 className="mt-4 font-heading text-4xl text-maroon">
        You do not have permission for this module.
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-charcoal/65">
        Your current role does not include the permission required to view this
        page. Ask a super administrator to update your role permissions.
      </p>
      <Button asChild className="mt-8 h-11 rounded-none bg-maroon px-7 text-[11px] uppercase tracking-[0.16em] text-ivory hover:bg-maroon-dark">
        <Link href="/admin">Return to dashboard</Link>
      </Button>
    </div>
  );
}
