import {
  createHmac,
  randomBytes,
  scryptSync,
  timingSafeEqual,
} from "node:crypto";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { prisma } from "@/lib/prisma";
import { hasPermission } from "@/lib/admin/permissions";

export const ADMIN_SESSION_COOKIE = "virsa_admin_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 8;

export type AdminSession = {
  id: string;
  name: string;
  email: string;
  role: string;
  permissions: string[];
};

type SessionPayload = {
  sub: string;
  exp: number;
  ver: string;
};

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_ATTEMPTS = 5;
const RATE_LIMIT_PRUNE_INTERVAL_MS = 60 * 1000;

const loginAttempts = new Map<string, { count: number; resetAt: number }>();
let lastRateLimitPrune = 0;

function sessionSecret(): string {
  const secret = process.env.ADMIN_SESSION_SECRET;

  if (!secret || secret.length < 16) {
    if (process.env.NODE_ENV === "production") {
      throw new Error(
        "ADMIN_SESSION_SECRET must be set to at least 16 characters in production.",
      );
    }
    return "virsa-local-development-secret";
  }

  return secret;
}

function safeEqual(left: string, right: string): boolean {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);

  if (leftBuffer.length !== rightBuffer.length) return false;
  return timingSafeEqual(leftBuffer, rightBuffer);
}

function sign(data: string): string {
  return createHmac("sha256", sessionSecret()).update(data).digest("base64url");
}

function passwordFingerprint(passwordHash: string): string {
  return createHmac("sha256", sessionSecret())
    .update(`password:${passwordHash}`)
    .digest("base64url")
    .slice(0, 24);
}

export function createSessionToken(adminId: string, passwordHash: string): string {
  const payload: SessionPayload = {
    sub: adminId,
    exp: Date.now() + SESSION_MAX_AGE_SECONDS * 1000,
    ver: passwordFingerprint(passwordHash),
  };
  const data = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${data}.${sign(data)}`;
}

export function verifySessionToken(token?: string): SessionPayload | null {
  if (!token) return null;

  const [data, signature] = token.split(".");
  if (!data || !signature || !safeEqual(signature, sign(data))) return null;

  try {
    const payload = JSON.parse(
      Buffer.from(data, "base64url").toString("utf8"),
    ) as SessionPayload;

    if (!payload.sub || typeof payload.exp !== "number") return null;
    if (typeof payload.ver !== "string" || !payload.ver) return null;
    if (payload.exp <= Date.now()) return null;

    return payload;
  } catch {
    return null;
  }
}

export function sessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  };
}

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;

  const candidate = scryptSync(password, salt, 64);
  const expected = Buffer.from(hash, "hex");

  if (candidate.length !== expected.length) return false;
  return timingSafeEqual(candidate, expected);
}

function pruneLoginAttempts(now: number): void {
  if (now - lastRateLimitPrune < RATE_LIMIT_PRUNE_INTERVAL_MS) return;
  lastRateLimitPrune = now;

  for (const [key, value] of loginAttempts) {
    if (value.resetAt <= now) loginAttempts.delete(key);
  }
}

export function checkLoginRateLimit(key: string): boolean {
  const now = Date.now();
  pruneLoginAttempts(now);
  const current = loginAttempts.get(key);

  if (!current || current.resetAt <= now) {
    loginAttempts.set(key, {
      count: 0,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return true;
  }

  return current.count < RATE_LIMIT_MAX_ATTEMPTS;
}

export function recordLoginFailure(key: string): void {
  const now = Date.now();
  const current = loginAttempts.get(key) ?? {
    count: 0,
    resetAt: now + RATE_LIMIT_WINDOW_MS,
  };
  loginAttempts.set(key, { ...current, count: current.count + 1 });
}

export function clearLoginAttempts(key: string): void {
  loginAttempts.delete(key);
}

export const getCurrentAdmin = cache(async (): Promise<AdminSession | null> => {
  const token = (await cookies()).get(ADMIN_SESSION_COOKIE)?.value;
  const payload = verifySessionToken(token);

  if (!payload) return null;

  const admin = await prisma.adminUser.findUnique({
    where: { id: payload.sub },
    include: { role: { include: { permissions: true } } },
  });

  if (!admin?.isActive) return null;
  if (!safeEqual(payload.ver, passwordFingerprint(admin.passwordHash))) {
    return null;
  }

  return {
    id: admin.id,
    name: admin.name,
    email: admin.email,
    role: admin.role.name,
    permissions: admin.role.permissions.map((permission) => permission.key),
  };
});

export async function requireAdmin(): Promise<AdminSession> {
  const admin = await getCurrentAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}

export async function requirePermission(permission: string): Promise<AdminSession> {
  const admin = await requireAdmin();

  if (!hasPermission(admin.permissions, permission)) {
    redirect("/admin/forbidden");
  }

  return admin;
}

function logText(value: string | undefined, maxLength: number): string | null {
  if (!value) return null;
  const clean = value.replace(/[\r\n]+/g, " ").trim().slice(0, maxLength);
  return clean || null;
}

export async function logActivity(input: {
  action: string;
  entity?: string;
  entityId?: string;
  details?: string;
  adminUserId?: string;
  ipAddress?: string;
}): Promise<void> {
  const adminId = input.adminUserId ?? (await getCurrentAdmin())?.id ?? null;

  await prisma.activityLog.create({
    data: {
      adminUserId: adminId,
      action: logText(input.action, 120) ?? "UNKNOWN",
      entity: logText(input.entity, 80),
      entityId: logText(input.entityId, 120),
      details: logText(input.details, 4000),
      ipAddress: logText(input.ipAddress, 64),
    },
  });
}
