import Link from "next/link";
import { notFound } from "next/navigation";

import { AdminForm } from "@/components/admin/admin-form";
import { updateEntityAction } from "@/lib/admin/actions";
import { requirePermission } from "@/lib/admin/auth";
import { prisma } from "@/lib/prisma";
import { getEntityConfig, getEntityDelegate, getFieldOptions } from "@/lib/admin/registry";

type PageProps = {
  params: Promise<{ entity: string; id: string }>;
};

function toFormValue(value: unknown, type: string): string {
  if (value === null || value === undefined) return "";
  if (value instanceof Date) {
    return type === "date"
      ? value.toISOString().slice(0, 10)
      : value.toISOString().slice(0, 16);
  }
  if (typeof value === "boolean") return value ? "true" : "false";
  return String(value);
}

export default async function AdminEntityEditPage({ params }: PageProps) {
  const { entity, id } = await params;
  const config = getEntityConfig(entity);
  if (!config || config.readOnly || config.fields.length === 0) notFound();

  await requirePermission(config.managePermission);

  const [record, ...optionLists] = await Promise.all([
    getEntityDelegate(config.key).findUnique({ where: { id } }),
    ...config.fields.map(async (field) => {
      if (field.source) return getFieldOptions(field.source);
      return field.options ?? [];
    }),
  ]);

  if (!record) notFound();

  const values: Record<string, string> = {};
  for (const field of config.fields) {
    values[field.name] = field.writeOnly
      ? ""
      : toFormValue(record[field.name], field.type);
  }

  if (config.key === "products") {
    const links = await prisma.productCollection.findMany({
      where: { productId: id },
      select: { collectionId: true },
    });
    values.collectionIds = links.map((link) => link.collectionId).join(",");
  }

  const options: Record<string, { value: string; label: string }[]> = {};
  config.fields.forEach((field, index) => {
    options[field.name] = optionLists[index] ?? [];
  });

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <Link
          href={`/admin/${config.key}`}
          className="text-[11px] uppercase tracking-[0.14em] text-maroon hover:underline"
        >
          ← Back to {config.label}
        </Link>
        <p className="mt-4 text-[10px] uppercase tracking-[0.22em] text-gold-dark">
          Edit record
        </p>
        <h1 className="mt-3 font-heading text-4xl text-maroon sm:text-5xl">
          {config.singular}
        </h1>
      </div>

      <div className="border border-stone bg-ivory p-6 sm:p-8">
        <AdminForm
          config={config}
          action={updateEntityAction}
          values={values}
          options={options}
          recordId={id}
          submitLabel={`Update ${config.singular.toLowerCase()}`}
        />
      </div>
    </div>
  );
}
