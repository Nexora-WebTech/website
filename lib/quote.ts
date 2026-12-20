import "server-only";

import { isIP, isIPv4, isIPv6 } from "node:net";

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

// In memory, so they reset on restart and aren't shared between replicas;
// enough to stop a bot loop.
const WINDOW_MS = 10 * 60 * 1000;

function limiter(max: number) {
  const recent = new Map<string, number[]>();
  return (key: string, now = Date.now()): boolean => {
    const hits = (recent.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
    const limited = hits.length >= max;
    if (!limited) hits.push(now);
    recent.set(key, hits);
    if (recent.size > 10_000) {
      for (const [k, times] of recent) if (times.every((t) => now - t >= WINDOW_MS)) recent.delete(k);
    }
    return limited;
  };
}

const ipLimited = limiter(5);
const emailLimited = limiter(3);
const globalLimited = limiter(60);

function privateAddress(ip: string): boolean {
  const v4 = ip.startsWith("::ffff:") ? ip.slice(7) : ip;
  if (isIPv4(v4)) {
    const [a, b] = v4.split(".").map(Number);
    return a === 0 || a === 10 || a === 127 || (a === 100 && b >= 64 && b <= 127) || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || a >= 224;
  }
  if (!isIPv6(ip)) return true;
  const lower = ip.toLowerCase();
  return lower === "::" || lower === "::1" || /^f[cd]/.test(lower) || /^fe[89ab]/.test(lower) || lower.startsWith("ff");
}

function stripPort(value: string): string {
  const bracketed = value.match(/^\[([^\]]+)\](?::\d+)?$/);
  if (bracketed) return bracketed[1];
  return /^\d+\.\d+\.\d+\.\d+:\d+$/.test(value) ? value.slice(0, value.lastIndexOf(":")) : value;
}

export function clientIp(headers: Headers): string | null {
  const hops = (headers.get("x-forwarded-for") ?? "").split(",").map((h) => stripPort(h.trim())).filter(Boolean);
  if (!hops.length) hops.push(stripPort((headers.get("x-real-ip") ?? "").trim()));
  for (let i = hops.length - 1; i >= 0; i--) {
    if (!isIP(hops[i])) return null;
    if (!privateAddress(hops[i])) return hops[i];
  }
  return null;
}

export function normalizeEmail(email: string): string {
  const [local = "", domain = ""] = email.trim().toLowerCase().split(/@(?=[^@]*$)/);
  let name = local.split("+", 1)[0];
  if (domain === "gmail.com" || domain === "googlemail.com") name = name.replaceAll(".", "");
  return `${name}@${domain === "googlemail.com" ? "gmail.com" : domain}`;
}

export function ipRateLimited(headers: Headers, now = Date.now()): boolean {
  const ip = clientIp(headers);
  return ip !== null && ipLimited(ip, now);
}

export function submissionRateLimited(email: string, now = Date.now()): boolean {
  return emailLimited(normalizeEmail(email), now) || globalLimited("all", now);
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
