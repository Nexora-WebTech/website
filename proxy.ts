import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse, type NextFetchEvent, type NextRequest } from "next/server";

import { hostRedirect } from "@/lib/routing/portal-host";

// Only /admin is behind the Orchard login, and the edge decides that from the
// raw URL. Server Actions run on whatever path they're POSTed to (fetch with a
// Next-Action header, or a plain no-JS form POST), and Next.js forwards an
// action it doesn't recognise to the page that owns it, internally, without
// passing the edge again. So every POST and every Next-Action request must be
// on a literal /admin path, judged on the raw path before any decoding: an
// encoded path like /x/..%2Fadmin reaches the app through the public route
// and must not be read as /admin here.
const ADMIN_RAW_PATH = /^\/admin(?:\/[A-Za-z0-9_-]+)*\/?$/;
// Inbound webhooks: exact raw paths, JSON only, never a Server Action. Route
// handlers don't run Server Actions, and each checks its own secret.
const WEBHOOK_RAW_PATH = /^\/api\/webhooks\/chatwoot(?:\/[A-Za-z0-9_-]{32,128})?$/;
// The portal's JSON endpoint for client notes (checks the Clerk session,
// origin and project ownership itself). Same rules as the webhook.
const PORTAL_API_RAW_PATH = /^\/api\/portal\/messages$/;
// The public "request a quote" endpoint (checks origin, input and a rate
// limit itself). Same rules as the webhook.
const QUOTE_API_RAW_PATH = /^\/api\/quote$/;

function enforceRequestBoundary(request: NextRequest) {
  const isAction = request.method !== "GET" && request.method !== "HEAD";
  const path = rawPath(request.url);
  const isWebhook =
    request.method === "POST" &&
    (WEBHOOK_RAW_PATH.test(path) || PORTAL_API_RAW_PATH.test(path) || QUOTE_API_RAW_PATH.test(path)) &&
    !request.headers.has("next-action") &&
    (request.headers.get("content-type") ?? "").toLowerCase().startsWith("application/json");
  if ((isAction || request.headers.has("next-action")) && !ADMIN_RAW_PATH.test(path) && !isWebhook) {
    return new NextResponse("Forbidden", { status: 403 });
  }
  return NextResponse.next();
}

// Signed-out visitors to /portal get a real HTTP redirect to Clerk from here.
// With Cache Components, a page-level redirect runs after the shell has been
// sent with a 200, so it can only redirect on the client. This is a UX check,
// not the security boundary: /portal/page.tsx still calls auth.protect(), so a
// path that slips past this match cannot expose portal data.
const PORTAL_PATH = /^\/portal(?:\/|$)/i;

function isPortalPath(pathname: string) {
  try {
    return PORTAL_PATH.test(decodeURIComponent(pathname));
  } catch {
    return PORTAL_PATH.test(pathname);
  }
}

// Clerk verifies and refreshes the session for every request.
const withClerk = clerkMiddleware(async (auth, request) => {
  const response = enforceRequestBoundary(request);
  if (response.status === 403) return response;
  if (isPortalPath(request.nextUrl.pathname)) await auth.protect();
  return response;
});

// Without Clerk keys (PR previews, local builds, production until they're
// set) Clerk would throw on every request, so the site runs without it and
// the portal is simply unavailable.
const clerkConfigured = Boolean(process.env.CLERK_SECRET_KEY && process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);

export default function proxy(request: NextRequest, event: NextFetchEvent) {
  // The portal has its own host when PORTAL_ORIGIN is set; send each request
  // to the right one before anything else runs.
  const moved = hostRedirect(
    request.method,
    request.headers.get("x-forwarded-host")?.split(",")[0].trim() ?? request.headers.get("host"),
    rawPath(request.url),
    request.nextUrl.search,
  );
  if (moved?.status === 404) return new NextResponse("Not found", { status: 404 });
  if (moved) return NextResponse.redirect(moved.location, moved.status);

  if (clerkConfigured) return withClerk(request, event);
  const response = enforceRequestBoundary(request);
  if (response.status === 403) return response;
  if (isPortalPath(request.nextUrl.pathname)) return new NextResponse("Not found", { status: 404 });
  return response;
}

function rawPath(url: string) {
  // Everything between the host and the query/fragment, exactly as sent.
  const afterScheme = url.slice(url.indexOf("//") + 2);
  const path = afterScheme.slice(afterScheme.indexOf("/"));
  return path.split(/[?#]/, 1)[0];
}

// No matcher: the proxy runs on every request. An exclusion list is a way
// around the check (an unanchored "favicon.ico" also skipped "/faviconXico"),
// and static files are GETs, which pass straight through anyway.
