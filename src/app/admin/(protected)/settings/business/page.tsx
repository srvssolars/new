import { Button } from "@/components/ui/button";
import { AdminFlash } from "@/components/admin/admin-flash";
import {
  deleteBusinessSettingsAction,
  saveBusinessSettingsAction,
} from "@/lib/admin/settings-actions";
import { requirePermission } from "@/lib/admin/auth";
import { hasPermission } from "@/lib/admin/permissions";
import { prisma } from "@/lib/prisma";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const labelClass =
  "text-[10px] font-medium uppercase tracking-[0.18em] text-charcoal/60";
const inputClass =
  "mt-2 w-full border border-stone bg-ivory px-3 py-3 text-sm text-charcoal outline-none focus:border-maroon";

const fields = [
  { name: "name", label: "Business name", required: true },
  { name: "tagline", label: "Tagline", required: false },
  { name: "email", label: "Email", required: false },
  { name: "phone", label: "Phone", required: false },
  { name: "gstin", label: "GSTIN", required: false },
  { name: "mapUrl", label: "Google Maps URL", required: false },
];

export default async function BusinessSettingsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const admin = await requirePermission("business.view");
  const params = await searchParams;
  const settings = await prisma.businessSetting.findFirst({
    orderBy: { createdAt: "desc" },
  });
  const canManage = hasPermission(admin.permissions, "business.manage");
  const settingValues = settings
    ? (settings as unknown as Record<string, unknown>)
    : {};

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <p className="text-[10px] uppercase tracking-[0.22em] text-gold-dark">
          Settings
        </p>
        <h1 className="mt-3 font-heading text-4xl text-maroon sm:text-5xl">
          Business settings
        </h1>
        <p className="mt-2 text-sm text-charcoal/60">
          Keep the atelier name, address and contact details in one place.
        </p>
      </div>

      <AdminFlash params={params} />

      {canManage ? (
        <form action={saveBusinessSettingsAction} className="space-y-6 border border-stone bg-ivory p-6 sm:p-8">
          {settings ? <input type="hidden" name="id" value={settings.id} /> : null}

          <div className="grid gap-6 md:grid-cols-2">
            {fields.map((field) => {
              const value = settingValues[field.name] ?? "";
              return (
                <div key={field.name}>
                  <label htmlFor={field.name} className={labelClass}>
                    {field.label}
                    {field.required ? " *" : ""}
                  </label>
                  <input
                    id={field.name}
                    name={field.name}
                    required={field.required}
                    defaultValue={value === null ? "" : String(value)}
                    className={`${inputClass} h-11 py-0`}
                  />
                </div>
              );
            })}
          </div>

          <div>
            <label htmlFor="address" className={labelClass}>
              Address
            </label>
            <textarea
              id="address"
              name="address"
              rows={4}
              defaultValue={settings?.address ?? ""}
              className={inputClass}
            />
          </div>

          <div className="border-t border-stone pt-6">
            <Button type="submit" className="h-11 rounded-none bg-maroon px-7 text-[11px] uppercase tracking-[0.16em] text-ivory hover:bg-maroon-dark">
              Save settings
            </Button>
          </div>
        </form>
      ) : (
        <div className="border border-stone bg-ivory p-6 text-sm text-charcoal/65">
          You have read-only access to business settings.
        </div>
      )}

      {canManage && settings ? (
        <form action={deleteBusinessSettingsAction} className="border border-stone bg-ivory p-5">
          <input type="hidden" name="id" value={settings.id} />
          <Button type="submit" variant="outline" className="h-11 rounded-none border-maroon px-6 text-[11px] uppercase tracking-[0.16em] text-maroon hover:bg-maroon hover:text-ivory">
            Delete configuration
          </Button>
        </form>
      ) : null}
    </div>
  );
}
