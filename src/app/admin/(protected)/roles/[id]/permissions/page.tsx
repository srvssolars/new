import Link from "next/link";
import { notFound } from "next/navigation";

import { Button } from "@/components/ui/button";
import { AdminFlash } from "@/components/admin/admin-flash";
import { saveRolePermissionsAction } from "@/lib/admin/settings-actions";
import { requirePermission } from "@/lib/admin/auth";
import { ADMIN_PERMISSIONS, hasPermission } from "@/lib/admin/permissions";
import { prisma } from "@/lib/prisma";

type PageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function RolePermissionsPage({
  params,
  searchParams,
}: PageProps) {
  const { id } = await params;
  await requirePermission("roles.view");
  const flashParams = await searchParams;

  const [role, admin] = await Promise.all([
    prisma.role.findUnique({
      where: { id },
      include: { permissions: true },
    }),
    requirePermission("roles.view"),
  ]);

  if (!role) notFound();

  const assigned = new Set(role.permissions.map((permission) => permission.key));
  const canManage = hasPermission(admin.permissions, "roles.manage");
  const groups = Array.from(new Set(ADMIN_PERMISSIONS.map((item) => item.group)));

  return (
    <div className="max-w-5xl space-y-8">
      <div>
        <Link
          href="/admin/roles"
          className="text-[11px] uppercase tracking-[0.14em] text-maroon hover:underline"
        >
          ← Back to roles
        </Link>
        <p className="mt-4 text-[10px] uppercase tracking-[0.22em] text-gold-dark">
          Role permissions
        </p>
        <h1 className="mt-3 font-heading text-4xl text-maroon sm:text-5xl">
          {role.name}
        </h1>
      </div>

      <AdminFlash params={flashParams} />

      {canManage ? (
        <form action={saveRolePermissionsAction} className="space-y-6">
          <input type="hidden" name="roleId" value={role.id} />

          {groups.map((group) => (
            <section key={group} className="border border-stone bg-ivory">
              <h2 className="border-b border-stone bg-sand/60 px-5 py-3 text-[10px] uppercase tracking-[0.18em] text-charcoal/60">
                {group}
              </h2>
              <div className="grid gap-3 p-5 sm:grid-cols-2">
                {ADMIN_PERMISSIONS.filter((item) => item.group === group).map(
                  (permission) => (
                    <label
                      key={permission.key}
                      className="flex cursor-pointer items-start gap-3 border border-stone/70 px-4 py-3 text-sm text-charcoal"
                    >
                      <input
                        type="checkbox"
                        name="permissionKeys"
                        value={permission.key}
                        defaultChecked={assigned.has(permission.key)}
                        className="mt-0.5 size-4 accent-[#591C1D]"
                      />
                      <span>
                        <span className="block font-medium">
                          {permission.label}
                        </span>
                        <span className="mt-1 block text-xs text-charcoal/50">
                          {permission.key}
                        </span>
                      </span>
                    </label>
                  ),
                )}
              </div>
            </section>
          ))}

          <Button type="submit" className="h-11 rounded-none bg-maroon px-7 text-[11px] uppercase tracking-[0.16em] text-ivory hover:bg-maroon-dark">
            Save permissions
          </Button>
        </form>
      ) : (
        <div className="border border-stone bg-ivory p-6 text-sm text-charcoal/65">
          {assigned.size} permissions assigned. You have read-only access to
          role permissions.
        </div>
      )}
    </div>
  );
}
