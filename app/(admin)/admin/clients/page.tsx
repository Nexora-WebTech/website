import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";

import { listClients } from "@/lib/data-access/admin";

import { Card, Empty, Loading } from "../_components/ui";

export default function ClientsPage() {
  return (
    <>
      <h1 className="font-display text-[40px] leading-[48px] text-on-surface">Clients</h1>
      <Suspense fallback={<Loading />}>
        <Clients />
      </Suspense>
    </>
  );
}

async function Clients() {
  await connection();
  const rows = await listClients();
  return (
    <Card>
      {rows.length === 0 ? <Empty>No clients yet. Clients are added with a new project.</Empty> : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] font-body text-[14px]">
            <thead>
              <tr className="text-left font-label text-[11px] uppercase tracking-[0.08em] text-on-surface-variant">
                <th className="pb-2">Name</th><th className="pb-2">Company</th><th className="pb-2">Email</th><th className="pb-2">Phone</th><th className="pb-2">Portal</th><th className="pb-2 text-right">Projects</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((c) => (
                <tr key={c.id} className="border-t border-outline-variant">
                  <td className="py-2 font-medium"><Link href={`/admin/clients/${c.id}`} className="underline-offset-4 hover:underline">{c.name}</Link></td>
                  <td className="py-2">{c.company ?? "—"}</td>
                  <td className="py-2 break-all">{c.email ?? "—"}</td>
                  <td className="py-2">{c.phone ?? "—"}</td>
                  <td className="py-2">{c.clerkUserId ? "Has access" : "—"}</td>
                  <td className="py-2 text-right">{c.projectCount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}
