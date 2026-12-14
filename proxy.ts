import { NextResponse, type NextRequest } from "next/server";

// Server Actions are POSTs carrying a Next-Action header, and Next.js accepts
// them on any path. Only /admin is behind the Orchard login, so refuse action
// calls anywhere else: an admin action can't be replayed against a public URL.
export function proxy(request: NextRequest) {
  if (request.headers.has("next-action") && !isAdminPath(request.nextUrl.pathname)) {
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
