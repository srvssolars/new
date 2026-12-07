import Link from "next/link";
import { notFound } from "next/navigation";

import { AdminForm } from "@/components/admin/admin-form";
import { createEntityAction } from "@/lib/admin/actions";
import { requirePermission } from "@/lib/admin/auth";
import { initialValues } from "@/lib/admin/form-values";
import { getEntityConfig, getFieldOptions } from "@/lib/admin/registry";

type PageProps = {
  params: Promise<{ entity: string }>;
};

export default async function AdminEntityNewPage({ params }: PageProps) {
  const { entity } = await params;
  const config = getEntityConfig(entity);
  if (!config || config.readOnly || config.fields.length === 0) notFound();

  await requirePermission(config.managePermission);

  const [values, ...optionLists] = await Promise.all([
    initialValues(config.fields),
    ...config.fields.map(async (field) => {
      if (field.source) return getFieldOptions(field.source);
      return field.options ?? [];
    }),
  ]);

  const options: Record<string, { value: string; label: string }[]> = {};
  config.fields.forEach((field, index) => {
    options[field.name] = optionLists[index] ?? [];
  });

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <LinkBack href={`/admin/${config.key}`} label={config.label} />
        <p className="mt-4 text-[10px] uppercase tracking-[0.22em] text-gold-dark">
          New record
        </p>
        <h1 className="mt-3 font-heading text-4xl text-maroon sm:text-5xl">
          Add {config.singular.toLowerCase()}
        </h1>
      </div>

      <div className="border border-stone bg-ivory p-6 sm:p-8">
        <AdminForm
          config={config}
          action={createEntityAction}
          values={values}
          options={options}
          submitLabel={`Save ${config.singular.toLowerCase()}`}
        />
      </div>
    </div>
  );
}

function LinkBack({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="text-[11px] uppercase tracking-[0.14em] text-maroon hover:underline">
      ← Back to {label}
    </Link>
  );
}
