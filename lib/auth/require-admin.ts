import "server-only";

import { createHash, timingSafeEqual } from "node:crypto";

import { headers } from "next/headers";
import { notFound } from "next/navigation";

/**
 * Central authorization boundary for every admin route and Server Action.
 *
 * Who may reach /admin is enforced at the edge: on every production domain,
 * /admin has its own Orchard route that only signs in members of the Orchard
 * project. The app adds two more layers:
 *
 * 1. The dashboard exists only where ADMIN_ENABLED=true (production). PR
 *    previews and local builds leave it unset, so /admin is a 404 there.
 * 2. proxy.ts refuses Server Action calls on any path outside /admin, so an
 *    admin action can't be invoked through an unprotected public URL.
 *
 * When Better Auth is connected this should also check a real staff session.
 */
export async function requireAdmin(): Promise<void> {
  if (process.env.ADMIN_ENABLED !== "true") notFound();
  const secret = process.env.ADMIN_PROXY_SECRET;
  if (!secret) return;
  const given = (await headers()).get("x-admin-proxy-secret") ?? "";
  if (!sameSecret(given, secret)) notFound();
}

function sameSecret(given: string, expected: string) {
  const digest = (v: string) => createHash("sha256").update(v).digest();
  return timingSafeEqual(digest(given), digest(expected)) && given.length === expected.length;
}

const PROTECTION_COOKIE = /(?:^|;\s*)_orchard_protection(?:_[0-9a-f]{32})?=([^;]+)/g;

export async function adminActor(): Promise<string | null> {
  const cookie = (await headers()).get("cookie") ?? "";
  const subjects = new Set<string>();
  for (const [, token] of cookie.matchAll(PROTECTION_COOKIE)) {
    try {
      const payload = JSON.parse(Buffer.from(token.split(".")[1] ?? "", "base64url").toString("utf8")) as { sub?: unknown };
      if (typeof payload.sub === "string" && /^[A-Za-z0-9-]{1,36}$/.test(payload.sub)) subjects.add(payload.sub);
    } catch {}
  }
  return subjects.size === 1 ? [...subjects][0] : null;
}
