"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { Prisma } from "@prisma/client";

import {
  getEntityConfig,
  getEntityDelegate,
  type EntityConfig,
} from "@/lib/admin/registry";
import {
  hashPassword,
  logActivity,
  requirePermission,
  type AdminSession,
} from "@/lib/admin/auth";
import { hasPermission } from "@/lib/admin/permissions";
import { prisma } from "@/lib/prisma";

class AdminActionError extends Error {}

function slugify(value: string): string {
  return value
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 180);
}

function configFromForm(formData: FormData): EntityConfig {
  const config = getEntityConfig(String(formData.get("_entity") ?? ""));
  if (!config || config.readOnly) {
    throw new AdminActionError("Unknown or read-only admin entity.");
  }
  return config;
}

function entityIdFromForm(formData: FormData): string {
  const id = String(formData.get("_id") ?? "").trim();
  if (!id) throw new AdminActionError("Missing record id.");
  return id;
}

function redirectToList(config: EntityConfig, query: string): never {
  redirect(`/admin/${config.key}?${query}`);
}

function assertCanManagePermissions(
  admin: AdminSession,
  requiredKeys: string[],
): void {
  if (!requiredKeys.every((key) => hasPermission(admin.permissions, key))) {
    throw new AdminActionError(
      "You cannot manage an account or role with permissions you do not hold.",
    );
  }
}

async function rolePermissionKeys(roleId: string): Promise<string[]> {
  const role = await prisma.role.findUnique({
    where: { id: roleId },
    include: { permissions: true },
  });
  if (!role) throw new AdminActionError("The selected role no longer exists.");
  return role.permissions.map((permission) => permission.key);
}

function handleActionError(error: unknown, config: EntityConfig): never {
  if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
    redirectToList(config, "error=duplicate");
  }

  const message =
    error instanceof AdminActionError ? error.message : "save-failed";
  redirectToList(config, `error=${encodeURIComponent(message.slice(0, 120))}`);
}

async function buildRecordData(
  config: EntityConfig,
  formData: FormData,
  isCreate: boolean,
): Promise<Record<string, unknown>> {
  const data: Record<string, unknown> = {};

  for (const field of config.fields) {
    if (field.type === "multiRelation") continue;

    if (config.key === "users" && field.name === "password") {
      const password = String(formData.get("password") ?? "");
      if (!password && isCreate) {
        throw new AdminActionError("A password is required for new users.");
      }
      if (password) data.passwordHash = hashPassword(password);
      continue;
    }

    const raw = formData.get(field.name);
    const value = raw === null ? "" : String(raw).trim();

    if (field.required && !value) {
      throw new AdminActionError(`${field.label} is required.`);
    }

    switch (field.type) {
      case "checkbox":
        data[field.name] = formData
          .getAll(field.name)
          .some((item) => String(item) === "true" || String(item) === "on");
        break;
      case "number":
        data[field.name] = value === "" ? null : Number(value);
        if (
          data[field.name] !== null &&
          !Number.isFinite(data[field.name] as number)
        ) {
          throw new AdminActionError(`${field.label} must be a number.`);
        }
        break;
      case "date":
      case "datetime": {
        if (!value) {
          data[field.name] = null;
          break;
        }
        const date = new Date(value);
        if (Number.isNaN(date.getTime())) {
          throw new AdminActionError(`${field.label} is not a valid date.`);
        }
        data[field.name] = date;
        break;
      }
      case "slug": {
        const slugSource = field.slugFrom ?? "name";
        const sourceValue = value || String(formData.get(slugSource) ?? "");
        data[field.name] = slugify(sourceValue);
        if (!data[field.name]) {
          throw new AdminActionError(`${field.label} could not be generated.`);
        }
        break;
      }
      default:
        data[field.name] = value === "" ? null : value;
        break;
    }
  }

  return data;
}

async function syncProductCollections(
  productId: string,
  formData: FormData,
): Promise<void> {
  const collectionIds = Array.from(new Set(formData.getAll("collectionIds")))
    .map(String)
    .filter(Boolean);

  await prisma.productCollection.deleteMany({ where: { productId } });

  if (collectionIds.length > 0) {
    await prisma.productCollection.createMany({
      data: collectionIds.map((collectionId) => ({ productId, collectionId })),
    });
  }
}

function revalidate(config: EntityConfig): void {
  for (const path of config.revalidatePaths ?? []) {
    revalidatePath(path);
  }

  revalidatePath("/sitemap.xml");

  if (config.key === "seo-settings") {
    revalidatePath("/", "layout");
    revalidatePath("/robots.txt");
  }

  if (["social-settings", "menus"].includes(config.key)) {
    revalidatePath("/", "layout");
  }
}

export async function createEntityAction(formData: FormData): Promise<void> {
  let config: EntityConfig | undefined;

  try {
    config = configFromForm(formData);
    const admin = await requirePermission(config.managePermission);

    const data = await buildRecordData(config, formData, true);
    if (config.key === "users") {
      assertCanManagePermissions(
        admin,
        await rolePermissionKeys(String(data.roleId ?? "")),
      );
    }
    const record = await getEntityDelegate(config.key).create({ data });

    if (config.key === "products") {
      await syncProductCollections(record.id, formData);
    }

    await logActivity({
      action: "CREATE",
      entity: config.singular,
      entityId: record.id,
      details: Object.keys(data).join(", "),
    });

    revalidate(config);
    redirectToList(config, "created=1");
  } catch (error) {
    if (isRedirectError(error)) throw error;
    if (!config) redirect("/admin?error=invalid-entity");
    handleActionError(error, config);
  }
}

export async function updateEntityAction(formData: FormData): Promise<void> {
  let config: EntityConfig | undefined;

  try {
    config = configFromForm(formData);
    const admin = await requirePermission(config.managePermission);

    const id = entityIdFromForm(formData);
    const data = await buildRecordData(config, formData, false);

    if (config.key === "users") {
      const existing = await prisma.adminUser.findUnique({
        where: { id },
        select: { roleId: true },
      });
      if (!existing) throw new AdminActionError("Admin user not found.");

      const requiredKeys = Array.from(
        new Set([
          ...(await rolePermissionKeys(existing.roleId)),
          ...(await rolePermissionKeys(String(data.roleId ?? ""))),
        ]),
      );
      assertCanManagePermissions(admin, requiredKeys);
    }

    await getEntityDelegate(config.key).update({ where: { id }, data });

    if (config.key === "products") {
      await syncProductCollections(id, formData);
    }

    await logActivity({
      action: "UPDATE",
      entity: config.singular,
      entityId: id,
      details: Object.keys(data).join(", "),
    });

    revalidate(config);
    redirectToList(config, "updated=1");
  } catch (error) {
    if (isRedirectError(error)) throw error;
    if (!config) redirect("/admin?error=invalid-entity");
    handleActionError(error, config);
  }
}

export async function deleteEntityAction(formData: FormData): Promise<void> {
  let config: EntityConfig | undefined;

  try {
    config = configFromForm(formData);
    const admin = await requirePermission(config.managePermission);
    const id = entityIdFromForm(formData);

    if (config.key === "users") {
      if (id === admin.id) {
        throw new AdminActionError("You cannot delete your own account.");
      }

      const existing = await prisma.adminUser.findUnique({
        where: { id },
        select: { roleId: true },
      });
      if (!existing) throw new AdminActionError("Admin user not found.");
      assertCanManagePermissions(
        admin,
        await rolePermissionKeys(existing.roleId),
      );
    }

    await getEntityDelegate(config.key).delete({ where: { id } });

    await logActivity({
      action: "DELETE",
      entity: config.singular,
      entityId: id,
    });

    revalidate(config);
    redirectToList(config, "deleted=1");
  } catch (error) {
    if (isRedirectError(error)) throw error;
    if (!config) redirect("/admin?error=invalid-entity");
    handleActionError(error, config);
  }
}

function isRedirectError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "digest" in error &&
    String((error as { digest?: unknown }).digest ?? "").startsWith("NEXT_REDIRECT")
  );
}

