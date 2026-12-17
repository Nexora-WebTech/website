import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";

import { clerkConfigured } from "@/lib/auth/portal";
import { portalUrl } from "@/lib/routing/portal-host";
import { getClient } from "@/lib/data-access/admin";

import { grantPortalAccess, revokePortalAccess } from "../../actions";
import { BackLink, Card, Empty, Loading, Pill, buttonClass, ghostButtonClass, inputClass, labelClass } from "../../_components/ui";

export default function ClientPage({ params }: PageProps<"/admin/clients/[id]">) {
  return (
    <Suspense fallback={<Loading />}>
      <Client params={params} />
    </Suspense>
  );
}

async function Client({ params }: { params: PageProps<"/admin/clients/[id]">["params"] }) {
  await connection();
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const data = await getClient(id);
  if (!data) notFound();
  const { client } = data;
  const clerkReady = clerkConfigured();

  return (
    <>
      <BackLink href="/admin/clients">Clients</BackLink>
      <div>
        <p className="font-label text-[12px] uppercase tracking-[0.1em] text-on-surface-variant">{client.company ?? "Client"}</p>
        <h1 className="font-display text-[40px] leading-[48px] text-on-surface">{client.name}</h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Portal access">
          {client.clerkUserId ? (
            <>
              <p className="mb-3 font-body text-[14px]">
                <Pill>Has access</Pill> They sign in at <code>{portalUrl()}</code> with {client.email ?? "their email"} and a one-time code.
              </p>
              <form action={revokePortalAccess}>
                <input type="hidden" name="clientId" value={client.id} />
                <button className={ghostButtonClass}>Remove access (deletes their Clerk login)</button>
              </form>
            </>
          ) : !clerkReady ? (
            <Empty>Clerk isn&apos;t configured on this deployment yet, so portal logins can&apos;t be created.</Empty>
          ) : (
            <form action={grantPortalAccess} className="grid gap-3">
              <input type="hidden" name="clientId" value={client.id} />
              <p className="font-body text-[13px] text-on-surface-variant">
                Creates the client&apos;s login in Clerk. They then sign in at <code>{portalUrl()}</code> with this email and a one-time code, and only ever see their own projects.
              </p>
              <label className={labelClass}>Login email<input name="email" type="email" required maxLength={320} defaultValue={client.email ?? ""} className={inputClass} /></label>
              <div><button className={buttonClass}>Give portal access</button></div>
            </form>
          )}
        </Card>

        <Card title="Details">
          <dl className="grid grid-cols-[90px_1fr] gap-y-1.5 font-body text-[14px]">
            <dt className="text-on-surface-variant">Email</dt><dd className="break-all">{client.email ?? "—"}</dd>
            <dt className="text-on-surface-variant">Phone</dt><dd>{client.phone ?? "—"}</dd>
            <dt className="text-on-surface-variant">Company</dt><dd>{client.company ?? "—"}</dd>
          </dl>
        </Card>
      </div>

      <Card title="Projects">
        {data.projects.length === 0 ? <Empty>No projects.</Empty> : (
          <ul className="divide-y divide-outline-variant font-body text-[14px]">
            {data.projects.map((p) => (
              <li key={p.id} className="flex justify-between py-2">
                <Link href={`/admin/projects/${p.id}`} className="font-medium underline-offset-4 hover:underline">{p.name}</Link>
                <span className="text-on-surface-variant">{p.stageName ?? "—"} · {p.progress}% · {p.status}</span>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </>
  );
}
