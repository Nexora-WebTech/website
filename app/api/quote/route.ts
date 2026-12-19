import { logError } from "@/lib/log";
import { ipRateLimited, quoteSchema, recordQuoteRequest, submissionRateLimited, type QuoteFields } from "@/lib/quote";

/**
 * "Request a quote" form → admin Enquiries + a Slack alert.
 *
 *   const res = await fetch("/api/quote", {
 *     method: "POST",
 *     headers: { "content-type": "application/json" },
 *     body: JSON.stringify({ name, email, message, phone, company, service, budget, timeline, website }),
 *   });
 *   const data = await res.json();
 *   // 200 { ok: true }
 *   // 400 { ok: false, error, fieldErrors: { email: "Please enter a valid email", ... } }
 *   // 429 { ok: false, error }   too many requests
 *   // 403 / 413 / 500 { ok: false, error }
 *
 * Required: name, email, message (the problem / what they need, 10+ chars).
 * Optional: phone, company, service (e.g. the pricing package id), budget,
 * timeline. `website` is a honeypot: render it visually hidden, leave it empty.
 *
 * Route handler, not a Server Action, so proxy.ts can keep Server Actions on
 * /admin only.
 */
export async function POST(request: Request) {
  if (!sameOriginHost(request)) return fail(403, "Forbidden");

  if (ipRateLimited(request.headers)) return fail(429, TOO_MANY);

  const raw = await request.text();
  if (raw.length > 32 * 1024) return fail(413, "Too large");
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return fail(400, "Bad request");
  }

  const parsed = quoteSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<QuoteFields, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as QuoteFields;
      fieldErrors[key] ??= issue.message;
    }
    return Response.json({ ok: false, error: "Please check the highlighted fields.", fieldErrors }, { status: 400 });
  }

  // Bots fill every field; pretend it worked so they don't retry.
  if (parsed.data.website?.trim()) return Response.json({ ok: true });
  if (submissionRateLimited(parsed.data.email)) return fail(429, TOO_MANY);

  try {
    await recordQuoteRequest(parsed.data);
  } catch (error) {
    logError("quote request failed:", error);
    return fail(500, "Something went wrong on our side. Please try again, or email nexorawebtechsupport@gmail.com.");
  }
  return Response.json({ ok: true });
}

const TOO_MANY = "Too many requests. Please try again in a few minutes.";
const fail = (status: number, error: string) => Response.json({ ok: false, error }, { status });

// Same-origin only. Compare hosts, not full origins: behind the TLS proxy the
// app sees plain http.
function sameOriginHost(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || !host) return false;
  try {
    const url = new URL(origin);
    return url.protocol === "https:" || url.hostname === "localhost" ? url.host === host.split(",")[0].trim() : false;
  } catch {
    return false;
  }
}
