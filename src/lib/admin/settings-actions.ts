"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { logActivity, requirePermission } from "@/lib/admin/auth";
import { ALL_PERMISSION_KEYS, hasPermission } from "@/lib/admin/permissions";
import { prisma } from "@/lib/prisma";

function text(formData: FormData, name: string): string {
  return String(formData.get(name) ?? "").trim();
}

export async function saveWhatsappSettingsAction(
  formData: FormData,
): Promise<void> {
  await requirePermission("whatsapp.manage");

  const number = text(formData, "number").replace(/[^\d]/g, "");
  if (!number) redirect("/admin/settings/whatsapp?error=number");

  const data = {
    number,
    defaultMessage: text(formData, "defaultMessage"),
    productTemplate: text(formData, "productTemplate"),
    enabled: formData
      .getAll("enabled")
      .some((value) => String(value) === "true" || String(value) === "on"),
  };

  const id = text(formData, "id");

  const settings = id
    ? await prisma.whatsappSetting.update({ where: { id }, data })
    : await prisma.whatsappSetting.create({ data });

  await logActivity({
    action: "UPDATE",
    entity: "WhatsappSetting",
    entityId: settings.id,
    details: `WhatsApp configuration updated for ${number}`,
  });

  revalidatePath("/", "layout");
  redirect("/admin/settings/whatsapp?saved=1");
}

export async function saveBusinessSettingsAction(
  formData: FormData,
): Promise<void> {
  await requirePermission("business.manage");

  const name = text(formData, "name");
  if (!name) redirect("/admin/settings/business?error=name");

  const record = {
    name,
    tagline: text(formData, "tagline") || null,
    address: text(formData, "address") || null,
    email: text(formData, "email") || null,
    phone: text(formData, "phone") || null,
    mapUrl: text(formData, "mapUrl") || null,
    gstin: text(formData, "gstin") || null,
  };

  const id = text(formData, "id");

  const settings = id
    ? await prisma.businessSetting.update({ where: { id }, data: record })
    : await prisma.businessSetting.create({ data: record });

  await logActivity({
    action: "UPDATE",
    entity: "BusinessSetting",
    entityId: settings.id,
    details: `Business settings updated for ${name}`,
  });

  revalidatePath("/", "layout");
  redirect("/admin/settings/business?saved=1");
}

export async function saveRolePermissionsAction(
  formData: FormData,
): Promise<void> {
  const admin = await requirePermission("roles.manage");

  const roleId = text(formData, "roleId");
  if (!roleId) redirect("/admin/roles?error=role");

  const role = await prisma.role.findUnique({
    where: { id: roleId },
    include: { permissions: true },
  });
  if (!role) redirect("/admin/roles?error=role");

  const validKeys = new Set(ALL_PERMISSION_KEYS);
  const permissionKeys = Array.from(
    new Set(formData.getAll("permissionKeys").map(String)),
  ).filter((key) => validKeys.has(key));

  // A role manager may delegate only permissions it already holds. This
  // prevents a limited role from editing a higher-privilege role or granting
  // itself permissions it does not have.
  const currentKeys = role.permissions.map((permission) => permission.key);
  const requiredKeys = Array.from(new Set([...currentKeys, ...permissionKeys]));
  if (!requiredKeys.every((key) => hasPermission(admin.permissions, key))) {
    redirect(`/admin/roles/${roleId}/permissions?error=permission`);
  }

  const updatedRole = await prisma.role.update({
    where: { id: roleId },
    data: {
      permissions: {
        set: permissionKeys.map((key) => ({ key })),
      },
    },
  });

  await logActivity({
    action: "UPDATE",
    entity: "RolePermissions",
    entityId: updatedRole.id,
    details: `${permissionKeys.length} permissions assigned`,
  });

  redirect(`/admin/roles/${updatedRole.id}/permissions?saved=1`);
}

export async function deleteWhatsappSettingsAction(
  formData: FormData,
): Promise<void> {
  await requirePermission("whatsapp.manage");
  const id = text(formData, "id");

  if (id) {
    await prisma.whatsappSetting.delete({ where: { id } });
    await logActivity({
      action: "DELETE",
      entity: "WhatsappSetting",
      entityId: id,
    });
    revalidatePath("/", "layout");
  }

  redirect("/admin/settings/whatsapp?deleted=1");
}

export async function deleteBusinessSettingsAction(
  formData: FormData,
): Promise<void> {
  await requirePermission("business.manage");
  const id = text(formData, "id");

  if (id) {
    await prisma.businessSetting.delete({ where: { id } });
    await logActivity({
      action: "DELETE",
      entity: "BusinessSetting",
      entityId: id,
    });
    revalidatePath("/", "layout");
  }

  redirect("/admin/settings/business?deleted=1");
}
