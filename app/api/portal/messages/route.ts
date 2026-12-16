import { auth } from "@clerk/nextjs/server";
import { z } from "zod";

import { clerkConfigured } from "@/lib/auth/portal";
import { addClientMessage, clientOwnsProject, getPortalClient } from "@/lib/data-access/portal";

const input = z.object({ projectId: z.string().uuid(), body: z.string().trim().min(1).max(4000) });

// A client posts a note to the team from /portal. Route handler (not a Server
// Action) so proxy.ts can keep Server Actions restricted to /admin.
export async function POST(request: Request) {
  if (!clerkConfigured()) return new Response("Not found", { status: 404 });

  // Same-origin only: the session cookie alone must not be enough.
  const origin = request.headers.get("origin");
  if (!origin || origin !== new URL(request.url).origin) return new Response("Forbidden", { status: 403 });

  const { userId } = await auth();
  if (!userId) return new Response("Unauthorized", { status: 401 });
  const client = await getPortalClient(userId);
  if (!client) return new Response("Forbidden", { status: 403 });

  const raw = await request.text();
  if (raw.length > 16 * 1024) return new Response("Too large", { status: 413 });
  let parsed;
  try {
    parsed = input.parse(JSON.parse(raw));
  } catch {
    return new Response("Bad request", { status: 400 });
  }
  if (!(await clientOwnsProject(client.id, parsed.projectId))) return new Response("Forbidden", { status: 403 });

  const message = await addClientMessage(parsed.projectId, parsed.body);
  return Response.json({ id: message.id });
}
