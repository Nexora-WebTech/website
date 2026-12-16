import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse, type NextRequest } from "next/server";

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
const WEBHOOK_RAW_PATH = /^\/api\/webhooks\/chatwoot\/[A-Za-z0-9_-]{32,128}$/;

function enforceRequestBoundary(request: NextRequest) {
  const isAction = request.method !== "GET" && request.method !== "HEAD";
  const path = rawPath(request.url);
  const isWebhook =
    request.method === "POST" &&
    WEBHOOK_RAW_PATH.test(path) &&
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
export default clerkMiddleware(async (auth, request) => {
  const response = enforceRequestBoundary(request);
  if (response.status === 403) return response;
  if (isPortalPath(request.nextUrl.pathname)) await auth.protect();
  return response;
});

function rawPath(url: string) {
  // Everything between the host and the query/fragment, exactly as sent.
  const afterScheme = url.slice(url.indexOf("//") + 2);
  const path = afterScheme.slice(afterScheme.indexOf("/"));
  return path.split(/[?#]/, 1)[0];
}

// No matcher: the proxy runs on every request. An exclusion list is a way
// around the check (an unanchored "favicon.ico" also skipped "/faviconXico"),
// and static files are GETs, which pass straight through anyway.
