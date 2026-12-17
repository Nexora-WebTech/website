import "server-only";

import { auth } from "@clerk/nextjs/server";

import { getPortalClient } from "@/lib/data-access/portal";

/** True when Clerk keys are configured for this deployment. */
export const clerkConfigured = () =>
  Boolean(process.env.CLERK_SECRET_KEY && process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);

/**
 * The portal's authorization boundary. Signing in to Clerk is not enough:
 * the Clerk user must be linked to a client by staff in /admin/clients.
 * Returns null for a signed-in user with no linked client.
 */
export async function requirePortalClient() {
  const { userId } = await auth.protect();
  return getPortalClient(userId);
}
