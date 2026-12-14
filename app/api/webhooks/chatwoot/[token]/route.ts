import { recordChatwootEvent, validWebhookToken } from "@/lib/integrations/chatwoot";

// Chatwoot → admin enquiries. The secret is the last URL segment, set in
// Chatwoot (Settings → Integrations → Webhooks) and as CHATWOOT_WEBHOOK_TOKEN.
export async function POST(request: Request, { params }: RouteContext<"/api/webhooks/chatwoot/[token]">) {
  const { token } = await params;
  if (!validWebhookToken(token)) return new Response("Not found", { status: 404 });

  const body = await request.text();
  if (body.length > 256 * 1024) return new Response("Too large", { status: 413 });
  let payload: unknown;
  try {
    payload = JSON.parse(body);
  } catch {
    return new Response("Bad JSON", { status: 400 });
  }
  try {
    const result = await recordChatwootEvent(payload as Parameters<typeof recordChatwootEvent>[0]);
    return Response.json({ ok: true, result });
  } catch (error) {
    console.error("Chatwoot webhook failed:", error);
    return new Response("Error", { status: 500 });
  }
}
