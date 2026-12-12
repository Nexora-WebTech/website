import "server-only";

import { notFound } from "next/navigation";

/**
 * Central authorization boundary for every admin route.
 *
 * It deliberately denies everyone until Better Auth is connected to the
 * project's PostgreSQL database. This keeps /admin closed while infrastructure is
 * still being configured.
 */
export async function requireAdmin(): Promise<never> {
  notFound();
}
