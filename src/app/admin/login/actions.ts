"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";

import {
  ADMIN_SESSION_COOKIE,
  checkLoginRateLimit,
  clearLoginAttempts,
  createSessionToken,
  logActivity,
  recordLoginFailure,
  sessionCookieOptions,
  verifyPassword,
} from "@/lib/admin/auth";
import { prisma } from "@/lib/prisma";

function requestIp(forwardedFor: string | null): string {
  const value = forwardedFor
    ?.split(",")[0]
    ?.trim()
    .replace(/[\r\n]+/g, " ")
    .slice(0, 64);
  return value || "unknown";
}

export async function loginAction(formData: FormData): Promise<void> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const ip = requestIp((await headers()).get("x-forwarded-for"));

  if (email.length > 191 || password.length > 1024) {
    redirect("/admin/login?error=invalid");
  }

  if (!email || !password || !checkLoginRateLimit(email)) {
    redirect("/admin/login?error=rate-limit");
  }

  const admin = await prisma.adminUser.findUnique({
    where: { email },
    include: { role: { include: { permissions: true } } },
  });

  const valid =
    admin?.isActive === true && verifyPassword(password, admin.passwordHash);

  if (!admin || !valid) {
    recordLoginFailure(email);
    await logActivity({
      action: "LOGIN_FAILED",
      entity: "AdminUser",
      details: `Failed login for ${email}`,
      ipAddress: ip,
    });
    redirect("/admin/login?error=invalid");
  }

  clearLoginAttempts(email);

  (await cookies()).set(
    ADMIN_SESSION_COOKIE,
    createSessionToken(admin.id, admin.passwordHash),
    sessionCookieOptions(),
  );

  await prisma.adminUser.update({
    where: { id: admin.id },
    data: { lastLoginAt: new Date() },
  });

  await logActivity({
    action: "LOGIN",
    entity: "AdminUser",
    entityId: admin.id,
    details: `${admin.name} signed in`,
    ipAddress: ip,
  });

  redirect("/admin?welcome=1");
}

export async function logoutAction(): Promise<void> {
  const ip = requestIp((await headers()).get("x-forwarded-for"));

  await logActivity({
    action: "LOGOUT",
    entity: "AdminUser",
    details: "Signed out",
    ipAddress: ip,
  });

  (await cookies()).delete(ADMIN_SESSION_COOKIE);
  redirect("/admin/login?logged-out=1");
}
