import { redirect } from "next/navigation";

import { Button } from "@/components/ui/button";
import { AdminFlash } from "@/components/admin/admin-flash";
import { loginAction } from "@/app/admin/login/actions";
import { getCurrentAdmin } from "@/lib/admin/auth";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export const metadata = {
  title: "Admin sign in",
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  if (await getCurrentAdmin()) redirect("/admin");
  const params = await searchParams;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal">
      <div className="mx-auto flex min-h-full max-w-md flex-col justify-center px-6 py-12">
        <div>
          <p className="text-[10px] uppercase tracking-[0.28em] text-gold">
            VIRSA COUTURE
          </p>
          <h1 className="mt-4 font-heading text-4xl text-ivory">
            Private atelier access
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ivory/60">
            Sign in to manage the catalogue, editorial content and business
            settings.
          </p>
        </div>

        <div className="mt-10">
          <AdminFlash params={params} />
        </div>

        <form action={loginAction} className="mt-6 space-y-5">
          <div>
            <label
              htmlFor="email"
              className="text-[10px] uppercase tracking-[0.18em] text-ivory/60"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="username"
              className="mt-2 h-11 w-full border border-ivory/20 bg-ivory/5 px-3 text-sm text-ivory outline-none focus:border-gold"
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="text-[10px] uppercase tracking-[0.18em] text-ivory/60"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className="mt-2 h-11 w-full border border-ivory/20 bg-ivory/5 px-3 text-sm text-ivory outline-none focus:border-gold"
            />
          </div>
          <Button
            type="submit"
            className="h-11 w-full rounded-none bg-gold px-6 text-[11px] uppercase tracking-[0.16em] text-charcoal hover:bg-gold-dark hover:text-ivory"
          >
            Sign in
          </Button>
        </form>

        <p className="mt-8 text-xs text-ivory/40">
          Admin access is private. Do not share your credentials.
        </p>
      </div>
    </div>
  );
}
