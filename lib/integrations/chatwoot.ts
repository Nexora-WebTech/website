import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";


import { getDatabase } from "@/lib/db/client";
import { enquiries } from "@/lib/db/schema";

/** Constant-time check of the secret in the webhook URL. */
export function validWebhookToken(token: string): boolean {
  const expected = process.env.CHATWOOT_WEBHOOK_TOKEN ?? "";
  if (expected.length < 32 || token.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(token), Buffer.from(expected));
}

/**
 * Optional second check: Chatwoot's webhook signing secret
 * (CHATWOOT_WEBHOOK_SECRET). Returns "unset" when no secret is configured.
 * Accepts X-Chatwoot-Signature as HMAC-SHA256 over "<timestamp>.<body>"
 * (or the bare body), hex, with or without a "sha256=" prefix.
 */
export function checkSignature(body: string, headers: Headers): "unset" | "valid" | "invalid" {
  const secret = process.env.CHATWOOT_WEBHOOK_SECRET ?? "";
  if (!secret) return "unset";
  const sig = (headers.get("x-chatwoot-signature") ?? "").replace(/^sha256=/i, "").trim().toLowerCase();
  if (!/^[0-9a-f]{64}$/.test(sig)) return "invalid";
  const ts = headers.get("x-chatwoot-timestamp") ?? "";
  const given = Buffer.from(sig, "hex");
  for (const signed of ts ? [`${ts}.${body}`, body] : [body]) {
    const want = createHmac("sha256", secret).update(signed).digest();
    if (timingSafeEqual(want, given)) return "valid";
  }
  return "invalid";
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
    message = clip(p.messages?.find((m) => clip(m.content, 1))?.content, 5000);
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
  return rows.length ? "recorded" : "ignored";
}
