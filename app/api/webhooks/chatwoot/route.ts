import { handleChatwootWebhook, validWebhookToken } from "@/lib/integrations/chatwoot";

export async function POST(request: Request) {
  const token = request.headers.get("x-webhook-token") ?? "";
  return handleChatwootWebhook(request, token !== "" && validWebhookToken(token));
}
