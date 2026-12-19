import { logError } from "@/lib/log";
import { checkSignature, recordChatwootEvent, validWebhookToken } from "@/lib/integrations/chatwoot";

// Chatwoot → admin enquiries. The secret is the last URL segment, set in
// Chatwoot (Settings → Integrations → Webhooks) and as CHATWOOT_WEBHOOK_TOKEN.
export async function POST(request: Request, { params }: RouteContext<"/api/webhooks/chatwoot/[token]">) {
  const { token } = await params;
  if (!validWebhookToken(token)) return new Response("Not found", { status: 404 });

  const body = await request.text();
  if (body.length > 256 * 1024) return new Response("Too large", { status: 413 });
  // Signature check runs in log-only mode until a real delivery confirms the
  // format; set CHATWOOT_ENFORCE_SIGNATURE=true to reject unsigned requests.
  const signature = checkSignature(body, request.headers);
  if (signature !== "unset") console.info(`Chatwoot webhook signature: ${signature}`);
  if (signature === "invalid" && process.env.CHATWOOT_ENFORCE_SIGNATURE === "true") {
    return new Response("Bad signature", { status: 401 });
  }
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
    logError("Chatwoot webhook failed:", error);
    return new Response("Error", { status: 500 });
  }
}
