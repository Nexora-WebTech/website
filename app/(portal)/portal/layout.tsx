import { ClerkProvider } from "@clerk/nextjs";
import { notFound } from "next/navigation";

import { clerkConfigured } from "@/lib/auth/portal";

// Clerk only loads on the portal: the public site never depends on it, and
// without Clerk keys the portal is a 404 instead of an error.
export default function PortalLayout({ children }: LayoutProps<"/portal">) {
  if (!clerkConfigured()) notFound();
  return <ClerkProvider>{children}</ClerkProvider>;
}
