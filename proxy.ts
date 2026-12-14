import { NextResponse, type NextRequest } from "next/server";

// Only /admin is behind the Orchard login. Server Actions run on whatever path
// they're POSTed to, either as a fetch with a Next-Action header or as a plain
// no-JS form POST (multipart body with an $ACTION_ID_ field, no header). The
// public site has no forms that POST, so refuse every POST outside /admin:
// no admin action can be replayed against a public URL, and scanners probing
// for Server Actions get a 403 instead of filling the logs with errors.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isAction = request.method === "POST" || request.headers.has("next-action");
  if (isAction && !isAdminPath(pathname) && !pathname.startsWith("/api/")) {
    return new NextResponse("Forbidden", { status: 403 });
  }
  return NextResponse.next();
}

function isAdminPath(pathname: string) {
  return pathname === "/admin" || pathname.startsWith("/admin/");
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
