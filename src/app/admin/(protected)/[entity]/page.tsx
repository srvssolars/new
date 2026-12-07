import Link from "next/link";
import { notFound } from "next/navigation";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { AdminFlash } from "@/components/admin/admin-flash";
import { AdminTable } from "@/components/admin/admin-table";
import { requirePermission } from "@/lib/admin/auth";
import { hasPermission } from "@/lib/admin/permissions";
import { getEntityConfig, getEntityDelegate } from "@/lib/admin/registry";

type PageProps = {
  params: Promise<{ entity: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function AdminEntityListPage({
  params,
  searchParams,
}: PageProps) {
  const { entity } = await params;
  const config = getEntityConfig(entity);
  if (!config) notFound();

  const admin = await requirePermission(config.viewPermission);
  const flashParams = await searchParams;
  const rows = await getEntityDelegate(config.key).findMany({
    orderBy: config.orderBy,
    ...(config.include ? { include: config.include } : {}),
    take: 500,
  });
  const canManage =
    !config.readOnly && hasPermission(admin.permissions, config.managePermission);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-[0.22em] text-gold-dark">
            Administration
          </p>
          <h1 className="mt-3 font-heading text-4xl text-maroon sm:text-5xl">
            {config.label}
          </h1>
          <p className="mt-2 text-sm text-charcoal/60">
            Manage {config.label.toLowerCase()} records. Changes are saved to
            MySQL and recorded in the activity log.
          </p>
        </div>

        {canManage && config.fields.length > 0 ? (
          <Button asChild className="h-11 rounded-none bg-maroon px-6 text-[11px] uppercase tracking-[0.16em] text-ivory hover:bg-maroon-dark">
            <Link href={`/admin/${config.key}/new`}>
              <Plus className="size-4" />
              Add {config.singular.toLowerCase()}
            </Link>
          </Button>
        ) : null}
      </div>

      <AdminFlash params={flashParams} />

      <AdminTable config={config} rows={rows} canManage={canManage} />
    </div>
  );
}
