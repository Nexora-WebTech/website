import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense, type ReactNode } from "react";

import { requireAdmin } from "@/lib/auth/require-admin";

import { ThemeToggle } from "./_components/theme-toggler";
import { Loading } from "./_components/ui";

export const metadata: Metadata = {
  title: "Admin · Nexora WebTech",
  robots: { index: false, follow: false },
};

const NAV = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/projects/new", label: "New project" },
  { href: "/admin/enquiries", label: "Enquiries" },
  { href: "/admin/clients", label: "Clients" },
  { href: "/admin/stages", label: "Stages" },
  { href: "/admin/expenses", label: "Expenses" },
];

// The access check runs per request (never at build time), inside Suspense.
async function Gate({ children }: { children: ReactNode }) {
  await connection();
  await requireAdmin();
  return <>{children}</>;
}

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
      <div className="dark paper-grain min-h-full flex-1 bg-surface text-on-surface">
        <header className="border-b border-outline-variant bg-surface/90 backdrop-blur">
          <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 py-4">
            <Link href="/admin" className="font-display text-[26px] leading-8 text-on-surface">
              Nexora <span className="font-label text-[12px] uppercase tracking-[0.1em] text-on-surface-variant">admin</span>
            </Link>
            <div className="flex flex-wrap items-center gap-5">
              <nav className="flex flex-wrap gap-5">
                {NAV.map((item) => (
                    <Link key={item.href} href={item.href} className="nav-link font-body text-[14px] text-on-surface">
                      {item.label}
                    </Link>
                ))}
              </nav>
              <ThemeToggle />
            </div>
          </div>
        </header>
        <main className="mx-auto flex max-w-[1200px] flex-col gap-6 px-6 py-8">
          <Suspense fallback={<Loading />}>
            <Gate>{children}</Gate>
          </Suspense>
        </main>
      </div>
  );
}