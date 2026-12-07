import { Button } from "@/components/ui/button";
import { AdminFlash } from "@/components/admin/admin-flash";
import {
  deleteWhatsappSettingsAction,
  saveWhatsappSettingsAction,
} from "@/lib/admin/settings-actions";
import { requirePermission } from "@/lib/admin/auth";
import { hasPermission } from "@/lib/admin/permissions";
import { prisma } from "@/lib/prisma";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const labelClass =
  "text-[10px] font-medium uppercase tracking-[0.18em] text-charcoal/60";
const inputClass =
  "mt-2 w-full border border-stone bg-ivory px-3 py-3 text-sm text-charcoal outline-none focus:border-maroon";

export default async function WhatsappSettingsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const admin = await requirePermission("whatsapp.view");
  const params = await searchParams;
  const settings = await prisma.whatsappSetting.findFirst({
    orderBy: { createdAt: "desc" },
  });
  const canManage = hasPermission(admin.permissions, "whatsapp.manage");

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <p className="text-[10px] uppercase tracking-[0.22em] text-gold-dark">
          Settings
        </p>
        <h1 className="mt-3 font-heading text-4xl text-maroon sm:text-5xl">
          WhatsApp configuration
        </h1>
        <p className="mt-2 text-sm text-charcoal/60">
          Store the enquiry number and message templates used across the
          public site. Environment variables are used only as a fallback when
          no active configuration is available.
        </p>
      </div>

      <AdminFlash params={params} />

      {canManage ? (
        <form action={saveWhatsappSettingsAction} className="space-y-6 border border-stone bg-ivory p-6 sm:p-8">
          {settings ? <input type="hidden" name="id" value={settings.id} /> : null}

          <div>
            <label htmlFor="number" className={labelClass}>
              WhatsApp number *
            </label>
            <input
              id="number"
              name="number"
              required
              defaultValue={settings?.number ?? ""}
              placeholder="919876543210"
              className={`${inputClass} mt-2 h-11 py-0`}
            />
            <p className="mt-1 text-xs text-charcoal/55">
              Digits only, international format, without + or spaces.
            </p>
          </div>

          <div>
            <label htmlFor="defaultMessage" className={labelClass}>
              Default enquiry message
            </label>
            <textarea
              id="defaultMessage"
              name="defaultMessage"
              rows={4}
              defaultValue={settings?.defaultMessage ?? ""}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="productTemplate" className={labelClass}>
              Product enquiry template
            </label>
            <textarea
              id="productTemplate"
              name="productTemplate"
              rows={6}
              defaultValue={settings?.productTemplate ?? ""}
              placeholder="Hello VIRSA COUTURE, I would like to enquire about {{productName}}..."
              className={inputClass}
            />
          </div>

          <div className="border border-stone px-4 py-3">
            <input type="hidden" name="enabled" value="false" />
            <label className="flex cursor-pointer items-center gap-3 text-sm text-charcoal">
              <input
                type="checkbox"
                name="enabled"
                value="true"
                defaultChecked={settings?.enabled ?? true}
                className="size-4 accent-[#591C1D]"
              />
              Enable WhatsApp enquiries
            </label>
          </div>

          <div className="flex flex-wrap gap-4 border-t border-stone pt-6">
            <Button type="submit" className="h-11 rounded-none bg-maroon px-7 text-[11px] uppercase tracking-[0.16em] text-ivory hover:bg-maroon-dark">
              Save settings
            </Button>
          </div>
        </form>
      ) : (
        <div className="border border-stone bg-ivory p-6 text-sm text-charcoal/65">
          You have read-only access to WhatsApp settings.
        </div>
      )}

      {canManage && settings ? (
        <form action={deleteWhatsappSettingsAction} className="border border-stone bg-ivory p-5">
          <p className="text-xs text-charcoal/60">
            Removing this configuration does not affect the public WhatsApp
            fallback configured through environment variables.
          </p>
          <input type="hidden" name="id" value={settings.id} />
          <Button type="submit" variant="outline" className="mt-4 h-11 rounded-none border-maroon px-6 text-[11px] uppercase tracking-[0.16em] text-maroon hover:bg-maroon hover:text-ivory">
            Delete configuration
          </Button>
        </form>
      ) : null}
    </div>
  );
}
