import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";

import { after } from "next/server";

import { chatwootConversationUrl } from "@/lib/chatwoot-url";
import { getDatabase } from "@/lib/db/client";
import { enquiries } from "@/lib/db/schema";
import { notifyTeam } from "@/lib/integrations/notify";
import { logError } from "@/lib/log";

/** Constant-time check of the webhook secret (URL segment or header). */
export function validWebhookToken(token: string): boolean {
  const expected = process.env.CHATWOOT_WEBHOOK_TOKEN ?? "";
  if (expected.length < 32 || token.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(token), Buffer.from(expected));
}

const MAX_SIGNATURE_AGE_S = 5 * 60;

/**
 * Optional second check: Chatwoot's webhook signing secret
 * (CHATWOOT_WEBHOOK_SECRET). Returns "unset" when no secret is configured.
 * Chatwoot sends X-Chatwoot-Timestamp (unix seconds) and X-Chatwoot-Signature,
 * "sha256=" + hex HMAC-SHA256 over "<timestamp>.<body>". A signature older
 * (or further ahead) than 5 minutes is "stale", so a captured delivery can't
 * be replayed later.
 */
export function checkSignature(body: string, headers: Headers, now = Date.now()): "unset" | "valid" | "invalid" | "stale" {
  const secret = process.env.CHATWOOT_WEBHOOK_SECRET ?? "";
  if (!secret) return "unset";
  const sig = (headers.get("x-chatwoot-signature") ?? "").replace(/^sha256=/i, "").trim().toLowerCase();
  const ts = (headers.get("x-chatwoot-timestamp") ?? "").trim();
  if (!/^[0-9a-f]{64}$/.test(sig) || !/^\d{1,12}$/.test(ts)) return "invalid";
  const want = createHmac("sha256", secret).update(`${ts}.${body}`).digest();
  if (!timingSafeEqual(want, Buffer.from(sig, "hex"))) return "invalid";
  return Math.abs(Math.floor(now / 1000) - Number(ts)) > MAX_SIGNATURE_AGE_S ? "stale" : "valid";
}

export async function handleChatwootWebhook(request: Request, tokenVerified: boolean): Promise<Response> {
  const body = await request.text();
  if (body.length > 256 * 1024) return new Response("Too large", { status: 413 });
  const signature = checkSignature(body, request.headers);
  if (signature !== "unset") console.info(`Chatwoot webhook signature: ${signature}`);
  if (!tokenVerified && signature !== "valid") return new Response("Not found", { status: 404 });
  if (signature !== "valid" && signature !== "unset" && process.env.CHATWOOT_ENFORCE_SIGNATURE === "true") {
    return new Response("Bad signature", { status: 401 });
  }
  let payload: unknown;
  try {
    payload = JSON.parse(body);
  } catch {
    return new Response("Bad JSON", { status: 400 });
  }
  if (typeof payload !== "object" || payload === null || Array.isArray(payload)) {
    return new Response("Bad payload", { status: 400 });
  }
  try {
    const result = await recordChatwootEvent(payload as Payload);
    return Response.json({ ok: true, result });
  } catch (error) {
    logError("Chatwoot webhook failed:", error);
    return new Response("Error", { status: 500 });
  }
}

type Sender = { name?: string | null; email?: string | null; phone_number?: string | null; type?: string };
type Payload = {
  event?: string;
  id?: number;
  message_type?: string;
  content?: string | null;
  sender?: Sender;
  meta?: { sender?: Sender };
  messages?: { content?: string | null; message_type?: number | string }[];
  conversation?: { id?: number; meta?: { sender?: Sender } };
  inbox?: { name?: string };
};

/** True for no-reply and other machine addresses (noreply@, mailer-daemon@, …). */
export function isAutomatedSender(email: string): boolean {
  const local = email.toLowerCase().split("@")[0] ?? "";
  if (!email.includes("@")) return false;
  return /(^|[-_.+])(no-?reply|do-?not-?reply|mailer-daemon|postmaster|bounces?|notifications?)([-_.+]|$)/.test(local);
}

const clip = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/**
 * Turns the first customer message of a Chatwoot conversation into an
 * enquiry. Later messages and repeated deliveries are ignored (one enquiry
 * per conversation, enforced by a unique index).
 */
export async function recordChatwootEvent(p: Payload): Promise<"recorded" | "ignored"> {
  let conversationId: number | undefined;
  let sender: Sender | undefined;
  let message = "";

  if (p.event === "message_created" && p.message_type === "incoming") {
    conversationId = p.conversation?.id;
    sender = p.conversation?.meta?.sender ?? p.sender;
    message = clip(p.content, 5000);
  } else if (p.event === "conversation_created") {
    conversationId = p.id;
    sender = p.meta?.sender;
    message = clip(
      (Array.isArray(p.messages) ? p.messages : []).find(
        (m) => (m?.message_type === 0 || m?.message_type === "incoming") && clip(m?.content, 1),
      )?.content,
      5000,
    );
  } else {
    return "ignored";
  }
  if (!Number.isInteger(conversationId) || !message) return "ignored";
  // Automated mail that reaches the support inbox (Google, newsletters,
  // receipts) isn't an enquiry.
  if (isAutomatedSender(clip(sender?.email, 320))) return "ignored";

  const rows = await getDatabase()
    .insert(enquiries)
    .values({
      name: clip(sender?.name, 160) || "Website visitor",
      email: clip(sender?.email, 320),
      phone: clip(sender?.phone_number, 40) || null,
      message,
      source: "chatwoot",
      externalRef: String(conversationId),
    })
    .onConflictDoNothing({ target: [enquiries.source, enquiries.externalRef] })
    .returning({ id: enquiries.id });
  if (!rows.length) return "ignored";
  const name = clip(sender?.name, 160) || "Website visitor";
  after(() =>
    notifyTeam(`New Chatwoot conversation from ${name}`, [
      [clip(sender?.email, 320), clip(sender?.phone_number, 40)].filter(Boolean).join(" · "),
      message.length > 500 ? `${message.slice(0, 500)}…` : message,
      `Reply in Chatwoot: ${chatwootConversationUrl(String(conversationId))}`,
    ].filter(Boolean)),
  );
  return "recorded";
}
