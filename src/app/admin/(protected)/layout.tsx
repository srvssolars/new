import { AdminNav } from "@/components/admin/admin-nav";
import { requireAdmin } from "@/lib/admin/auth";

export default async function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const admin = await requireAdmin();

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-sand/50">
      <div className="flex h-full">
        <aside className="hidden w-72 shrink-0 bg-charcoal px-6 py-8 lg:block">
          <AdminNav permissions={admin.permissions} />
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="flex shrink-0 items-center justify-between gap-4 border-b border-stone bg-ivory px-4 py-3 sm:px-8">
            <details className="lg:hidden">
              <summary className="cursor-pointer border border-stone px-4 py-2 text-[11px] uppercase tracking-[0.14em] text-maroon">
                Menu
              </summary>
              <div className="fixed inset-x-0 top-[69px] z-50 max-h-[70vh] overflow-y-auto bg-charcoal px-6 py-8">
                <AdminNav permissions={admin.permissions} />
              </div>
            </details>

            <div className="hidden sm:block">
              <p className="text-[10px] uppercase tracking-[0.18em] text-charcoal/50">
                Signed in as
              </p>
              <p className="text-sm font-medium text-charcoal">{admin.name}</p>
            </div>

            <div className="text-right">
              <p className="text-[10px] uppercase tracking-[0.18em] text-charcoal/50">
                Role
              </p>
              <p className="text-sm font-medium text-maroon">{admin.role}</p>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto">
            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-8 sm:py-10">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
