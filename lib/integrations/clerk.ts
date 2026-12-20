import "server-only";

import { clerkClient } from "@clerk/nextjs/server";

/**
 * Creates the client's Clerk user (no password: they sign in with an email
 * code) or reuses one that already exists for that email, only if that
 * account has verified the address.
 */
export async function createPortalUser(input: { email: string; name: string; clientId: string }) {
  const clerk = await clerkClient();
  const existing = await clerk.users.getUserList({ emailAddress: [input.email], limit: 10 });
  const email = input.email.trim().toLowerCase();
  const matches = existing.data.flatMap((user) =>
    user.emailAddresses.filter((address) => address.emailAddress.toLowerCase() === email).map((address) => ({ user, address })),
  );
  const verified = matches.find((m) => m.address.verification?.status === "verified");
  if (verified) return verified.user.id;
  if (matches.length) {
    throw new Error("A Clerk account already uses this email but hasn't verified it, so it can't be linked. Have them verify it, or delete that account in Clerk, then try again.");
  }
  const [firstName, ...rest] = input.name.trim().split(/\s+/);
  const user = await clerk.users.createUser({
    emailAddress: [input.email],
    firstName: firstName?.slice(0, 60) || undefined,
    lastName: rest.join(" ").slice(0, 60) || undefined,
    skipPasswordRequirement: true,
    publicMetadata: { role: "client", clientId: input.clientId },
  });
  return user.id;
}

/**
 * Deletes the client's Clerk user, which ends their sessions immediately.
 * A Clerk user that wasn't created for the portal (e.g. a staff account that
 * happened to share the email) is only unlinked, never deleted.
 */
export async function deletePortalUser(clerkUserId: string) {
  const clerk = await clerkClient();
  try {
    const user = await clerk.users.getUser(clerkUserId);
    if ((user.publicMetadata as { role?: string } | undefined)?.role !== "client") return;
    await clerk.users.deleteUser(clerkUserId);
  } catch (error) {
    // Already gone in Clerk: nothing left to revoke.
    if ((error as { status?: number }).status !== 404) throw error;
  }
}
