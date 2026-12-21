// The client portal can live on its own host (PORTAL_ORIGIN, e.g.
// https://nexora.sabhya.vip) while the public site stays on SITE_ORIGIN. Clerk's
// production instance is tied to the portal's domain, so portal pages must only
// ever be served there. Both unset (PR previews, local builds): one host.

function origin(name: "PORTAL_ORIGIN" | "SITE_ORIGIN") {
  const value = process.env[name];
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.hostname === "localhost" ? url : null;
  } catch {
    return null;
  }
}

export const portalOrigin = () => origin("PORTAL_ORIGIN");
export const siteOrigin = () => origin("SITE_ORIGIN");

/** Where clients sign in, for display in /admin. */
export function portalUrl() {
  const portal = portalOrigin();
  return portal ? new URL("/portal", portal).toString() : "/portal";
}

const PORTAL_PATH = /^\/(?:portal|api\/portal)(?:\/|$)/i;
// Build output and Clerk's own assets, needed by portal pages on either host.
const SHARED_PATH = /^\/(?:_next|__clerk)(?:\/|$)/;

/**
 * Where this request belongs, or null to serve it here. Portal paths on the
 * site host go to the portal host; anything else on the portal host goes back
 * to the site. Only GET/HEAD are redirected: other methods on the wrong host
 * get a 404, so a POST is never replayed somewhere else.
 */
export function hostRedirect(method: string, host: string | null, pathname: string, search: string) {
  const portal = portalOrigin();
  if (!portal || !host) return null;
  const onPortalHost = host.toLowerCase() === portal.host.toLowerCase();
  if (SHARED_PATH.test(pathname)) return null;
  if (onPortalHost && siteOrigin()?.host.toLowerCase() === portal.host.toLowerCase()) return null;

  let target: URL | null = null;
  if (!onPortalHost && PORTAL_PATH.test(safeDecode(pathname))) {
    target = new URL(pathname + search, portal);
  } else if (onPortalHost && !PORTAL_PATH.test(safeDecode(pathname))) {
    if (pathname === "/") target = new URL("/portal", portal);
    else {
      const site = siteOrigin();
      target = site ? new URL(pathname + search, site) : null;
      // Without SITE_ORIGIN, non-portal pages are simply not served here.
      if (!site) return { status: 404 as const };
    }
  }
  if (!target) return null;
  if (method !== "GET" && method !== "HEAD") return { status: 404 as const };
  return { status: 308 as const, location: target.toString() };
}

function safeDecode(pathname: string) {
  try {
    return decodeURIComponent(pathname);
  } catch {
    return pathname;
  }
}
