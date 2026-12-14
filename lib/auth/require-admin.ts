import "server-only";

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
}
