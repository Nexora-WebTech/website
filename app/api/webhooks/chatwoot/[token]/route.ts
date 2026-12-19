import { handleChatwootWebhook, validWebhookToken } from "@/lib/integrations/chatwoot";

// Chatwoot → admin enquiries. The secret is the last URL segment, set in
// Chatwoot (Settings → Integrations → Webhooks) and as CHATWOOT_WEBHOOK_TOKEN.
// Signature check runs in log-only mode until a real delivery confirms the
// format; set CHATWOOT_ENFORCE_SIGNATURE=true to reject unsigned requests.
export async function POST(request: Request, { params }: RouteContext<"/api/webhooks/chatwoot/[token]">) {
  const { token } = await params;
  if (!validWebhookToken(token)) return new Response("Not found", { status: 404 });
  return handleChatwootWebhook(request, true);
}
