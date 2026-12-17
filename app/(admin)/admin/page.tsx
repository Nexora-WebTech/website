
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";

import { getOverview } from "@/lib/data-access/admin";
import { formatMoney, splitProfit } from "@/lib/finance/profit-share";

import { Card, Empty, Loading, Pill, StageTrack, Stat, formatDate, ghostButtonClass, inputClass } from "./_components/ui";

export default function AdminPage({ searchParams }: PageProps<"/admin">) {
  return (
    <Suspense fallback={<Loading />}>
      <Overview searchParams={searchParams} />
    </Suspense>
  );
}

async function Overview({ searchParams }: { searchParams: PageProps<"/admin">["searchParams"] }) {
  await connection();
  const { month } = await searchParams;
  const data = await getOverview(typeof month === "string" ? month : undefined);
  const primary = data.money[0];
  const monthLabel = new Date(`${data.month}-01T00:00:00Z`).toLocaleDateString("en-IN", { month: "long", year: "numeric", timeZone: "UTC" });

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-label text-[12px] uppercase tracking-[0.1em] text-on-surface-variant">Dashboard</p>
          <h1 className="font-display text-[44px] leading-[52px] text-on-surface">{monthLabel}</h1>
        </div>
        <form className="flex items-end gap-2">
          <label className="sr-only" htmlFor="month">Month</label>
          <input id="month" type="month" name="month" defaultValue={data.month} className={`${inputClass} w-auto`} />
          <button className={ghostButtonClass}>Show</button>
        </form>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Customers" value={data.clientCount} tone="lavender" />
        <Stat label="Active projects" value={data.activeCount} tone="blue" />
        <Stat label="New enquiries" value={data.newEnquiries} tone="peach" />
        <Stat label={`Profit · ${primary.currency}`} value={formatMoney(primary.profit, primary.currency)} tone="sage" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Card title="Money this month">
          <table className="w-full font-body text-[14px]">
            <thead>
              <tr className="text-left font-label text-[11px] uppercase tracking-[0.08em] text-on-surface-variant">
                <th className="pb-2">Currency</th>
                <th className="pb-2 text-right">Revenue (paid)</th>
                <th className="pb-2 text-right">Expenses</th>
                <th className="pb-2 text-right">Profit</th>
              </tr>
            </thead>
            <tbody>
              {data.money.map((m) => (
                <tr key={m.currency} className="border-t border-outline-variant">
                  <td className="py-2">{m.currency}</td>
                  <td className="py-2 text-right">{formatMoney(m.revenue, m.currency)}</td>
                  <td className="py-2 text-right">{formatMoney(m.expenses, m.currency)}</td>
                  <td className={`py-2 text-right font-medium ${m.profit < 0 ? "text-error" : ""}`}>{formatMoney(m.profit, m.currency)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 font-body text-[12px] text-on-surface-variant">
            Revenue counts payments marked paid this month. Record payments on a project and costs under{" "}
            <Link href="/admin/expenses" className="underline">Expenses</Link>.
          </p>
        </Card>

        <Card title="Profit sharing">
          {data.money.map((m) => (
            <div key={m.currency} className="mb-3 last:mb-0">
              {data.money.length > 1 && <p className="mb-1 font-label text-[11px] text-on-surface-variant">{m.currency}</p>}
              <ul className="flex flex-col divide-y divide-outline-variant font-body text-[14px]">
                {splitProfit(m.profit).map((s) => (
                  <li key={s.role} className="flex justify-between py-1.5">
                    <span>
                      {s.role} <span className="text-on-surface-variant">· {s.percent}%</span>
                    </span>
                    <span className="font-medium">{formatMoney(s.amount, m.currency)}</span>
                  </li>
                ))}
              </ul>
              {m.profit <= 0 && <p className="mt-2 font-body text-[12px] text-on-surface-variant">No profit to share this month.</p>}
            </div>
          ))}
        </Card>
      </div>

      <Card title="Projects" action={<Link href="/admin/projects/new" className={ghostButtonClass}>+ New project</Link>}>
        {data.projects.length === 0 ? (
          <Empty>No projects yet. Add the first client with “New project”.</Empty>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] font-body text-[14px]">
              <thead>
                <tr className="text-left font-label text-[11px] uppercase tracking-[0.08em] text-on-surface-variant">
                  <th className="pb-2">Project</th>
                  <th className="pb-2">Client</th>
                  <th className="pb-2">Stage</th>
                  <th className="pb-2 w-[200px]">Progress</th>
                  <th className="pb-2">Due</th>
                  <th className="pb-2 text-right">Quoted</th>
                </tr>
              </thead>
              <tbody>
                {data.projects.map((p) => (
                  <tr key={p.id} className="border-t border-outline-variant align-middle">
                    <td className="py-3">
                      <Link href={`/admin/projects/${p.id}`} className="font-medium underline-offset-4 hover:underline">{p.name}</Link>
                      {p.status !== "active" && <span className="ml-2"><Pill>{p.status}</Pill></span>}
                    </td>
                    <td className="py-3">{p.clientName ?? "—"}</td>
                    <td className="py-3">{p.stageName ?? "—"}</td>
                    <td className="py-3 pr-4">
                      <StageTrack stages={data.stages} stageId={p.stageId} progress={p.progress} />
                      <span className="font-label text-[11px] text-on-surface-variant">{p.progress}%</span>
                    </td>
                    <td className="py-3">{formatDate(p.dueAt)}</td>
                    <td className="py-3 text-right">{p.quotedAmount ? formatMoney(p.quotedAmount, p.currency) : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Card title="Latest updates">
        {data.recentUpdates.length === 0 ? (
          <Empty>Nothing posted yet.</Empty>
        ) : (
          <ul className="flex flex-col divide-y divide-outline-variant font-body text-[14px]">
            {data.recentUpdates.map((u) => (
              <li key={u.id} className="flex justify-between gap-4 py-2">
                <span>
                  <Link href={`/admin/projects/${u.projectId}`} className="font-medium hover:underline">{u.projectName}</Link> · {u.title}
                </span>
                <span className="shrink-0 text-on-surface-variant">{formatDate(u.createdAt)}</span>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </>
  );
}
