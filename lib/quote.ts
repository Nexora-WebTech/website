import "server-only";

import { z } from "zod";

import { getDatabase } from "@/lib/db/client";
import { enquiries } from "@/lib/db/schema";
import { notifyTeam } from "@/lib/integrations/notify";

const optional = (max: number) =>
  z.string().trim().max(max, `Keep this under ${max} characters`).optional().transform((v) => (v ? v : null));

export const quoteSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(160, "Keep this under 160 characters"),
  email: z.string().trim().toLowerCase().max(320).email("Please enter a valid email"),
  message: z.string().trim().min(10, "Tell us a little more (at least 10 characters)").max(5000, "Keep this under 5000 characters"),
  phone: optional(40),
  company: optional(160),
  service: optional(120),
  budget: optional(80),
  timeline: optional(80),
  // Honeypot: real people never fill it.
  website: z.string().optional(),
});
export type QuoteFields = keyof z.input<typeof quoteSchema>;

// Per-IP limit: 5 requests per 10 minutes. In memory, so it resets on restart
// and isn't shared between replicas; enough to stop a bot loop.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recent = new Map<string, number[]>();

export function rateLimited(ip: string, now = Date.now()): boolean {
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  const limited = hits.length >= MAX_PER_WINDOW;
  if (!limited) hits.push(now);
  recent.set(ip, hits);
  if (recent.size > 10_000) {
    for (const [key, times] of recent) if (times.every((t) => now - t >= WINDOW_MS)) recent.delete(key);
  }
  return limited;
}

/** Saves a validated quote request as an enquiry and alerts the team. */
export async function recordQuoteRequest(q: z.output<typeof quoteSchema>): Promise<void> {
  await getDatabase().insert(enquiries).values({
    name: q.name,
    email: q.email,
    phone: q.phone,
    company: q.company,
    serviceInterest: q.service,
    budget: q.budget,
    timeline: q.timeline,
    message: q.message,
    source: "quote-form",
  });
  await notifyTeam(`New quote request from ${q.name}`, [
    [q.email, q.phone, q.company].filter(Boolean).join(" · "),
    [q.service && `Service: ${q.service}`, q.budget && `Budget: ${q.budget}`, q.timeline && `Timing: ${q.timeline}`].filter(Boolean).join(" · "),
    q.message.length > 500 ? `${q.message.slice(0, 500)}…` : q.message,
    "Open /admin/enquiries to follow up.",
  ].filter(Boolean));
}
