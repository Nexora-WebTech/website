import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";

import { getProject } from "@/lib/data-access/admin";
import { STAGES, formatMoney, stageLabel } from "@/lib/finance/profit-share";

import { addExpense, postUpdate, recordPayment, updateProgress } from "../../actions";
import { BackLink, Card, Empty, Loading, Pill, StageTrack, buttonClass, formatDate, ghostButtonClass, inputClass, labelClass } from "../../_components/ui";
import { CopyLink } from "./copy-link";

export default function ProjectPage({ params }: PageProps<"/admin/projects/[id]">) {
  return (
    <Suspense fallback={<Loading />}>
      <Project params={params} />
    </Suspense>
  );
}

async function Project({ params }: { params: PageProps<"/admin/projects/[id]">["params"] }) {
  await connection();
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const data = await getProject(id);
  if (!data) notFound();
  const { project, client } = data;
  // Totals per currency: never add rupees and dollars together.
  const byCurrency = (rows: { amount: string; currency: string }[]) => {
    const totals = new Map<string, number>();
    for (const r of rows) totals.set(r.currency, (totals.get(r.currency) ?? 0) + Number(r.amount));
    return totals.size ? [...totals].map(([c, t]) => formatMoney(t, c)).join(" + ") : formatMoney(0, project.currency);
  };
  const paid = byCurrency(data.payments.filter((p) => p.status === "paid"));
  const spent = byCurrency(data.expenses);

  return (
    <>
      <BackLink href="/admin">Overview</BackLink>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-label text-[12px] uppercase tracking-[0.1em] text-on-surface-variant">{client?.company || client?.name || "No client"}</p>
          <h1 className="font-display text-[40px] leading-[48px] text-on-surface">{project.name}</h1>
        </div>
        <Pill>{project.status}</Pill>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <Card title="Progress">
          <div className="mb-5">
            <StageTrack stage={project.stage} progress={project.progress} />
            <p className="mt-2 font-body text-[14px] text-on-surface-variant">
              {stageLabel(project.stage)} · {project.progress}% · due {formatDate(project.dueAt)}
            </p>
          </div>
          <form action={updateProgress} className="grid gap-3 sm:grid-cols-2">
            <input type="hidden" name="projectId" value={project.id} />
            <label className={labelClass}>Stage
              <select name="stage" defaultValue={project.stage} className={inputClass}>
                {STAGES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
            </label>
            <label className={labelClass}>Status
              <select name="status" defaultValue={project.status} className={inputClass}>
                {["planned", "active", "paused", "completed", "cancelled"].map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </label>
            <label className={labelClass}>Progress %<input name="progress" type="number" min={0} max={100} defaultValue={project.progress} className={inputClass} /></label>
            <label className={labelClass}>Due date<input name="dueAt" type="date" defaultValue={project.dueAt ?? ""} className={inputClass} /></label>
            <div className="sm:col-span-2"><button className={buttonClass}>Save progress</button></div>
          </form>
        </Card>

        <Card title="Client">
          <dl className="grid grid-cols-[90px_1fr] gap-y-1.5 font-body text-[14px]">
            <dt className="text-on-surface-variant">Name</dt><dd>{client?.name ?? "—"}</dd>
            <dt className="text-on-surface-variant">Company</dt><dd>{client?.company ?? "—"}</dd>
            <dt className="text-on-surface-variant">Email</dt><dd className="break-all">{client?.email ?? "—"}</dd>
            <dt className="text-on-surface-variant">Phone</dt><dd>{client?.phone ?? "—"}</dd>
            <dt className="text-on-surface-variant">Quoted</dt><dd>{project.quotedAmount ? formatMoney(project.quotedAmount, project.currency) : "—"}</dd>
            <dt className="text-on-surface-variant">Paid</dt><dd>{paid}</dd>
            <dt className="text-on-surface-variant">Costs</dt><dd>{spent}</dd>
          </dl>
          <div className="mt-5 border-t border-outline-variant pt-4">
            <p className="mb-2 font-label text-[11px] uppercase tracking-[0.08em] text-on-surface-variant">Client tracking page</p>
            <p className="mb-3 font-body text-[13px] text-on-surface-variant">Send this private link to the client. It shows the stage, progress and updates marked for the client, never money or internal notes.</p>
            <CopyLink path={`/track/${project.trackingToken}`} />
          </div>
        </Card>
      </div>

      <Card title="Updates">
        <form action={postUpdate} className="mb-5 grid gap-3">
          <input type="hidden" name="projectId" value={project.id} />
          <label className={labelClass}>Title<input name="title" required maxLength={200} className={inputClass} placeholder="Homepage design ready for review" /></label>
          <label className={labelClass}>Details<textarea name="body" rows={3} maxLength={5000} className={inputClass} /></label>
          <div className="flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-2 font-body text-[14px]"><input type="checkbox" name="visibleToClient" defaultChecked /> Show to client</label>
            <button className={buttonClass}>Post update</button>
          </div>
        </form>
        {data.updates.length === 0 ? <Empty>No updates yet.</Empty> : (
          <ol className="flex flex-col divide-y divide-outline-variant">
            {data.updates.map((u) => (
              <li key={u.id} className="py-3 font-body text-[14px]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-medium">{u.title}</span>
                  <span className="flex items-center gap-2 text-on-surface-variant">
                    {!u.visibleToClient && <Pill>internal</Pill>}
                    {u.stage && <Pill>{stageLabel(u.stage)}</Pill>}
                    {formatDate(u.createdAt)}
                  </span>
                </div>
                {u.body && <p className="mt-1 whitespace-pre-wrap text-on-surface-variant">{u.body}</p>}
              </li>
            ))}
          </ol>
        )}
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Payments">
          <form action={recordPayment} className="mb-4 grid gap-3 sm:grid-cols-2">
            <input type="hidden" name="projectId" value={project.id} />
            <label className={labelClass}>Amount<input name="amount" required inputMode="decimal" className={inputClass} /></label>
            <label className={labelClass}>Currency<input name="currency" defaultValue={project.currency} maxLength={3} className={inputClass} /></label>
            <label className={labelClass}>Method<input name="provider" defaultValue="Bank transfer" maxLength={40} className={inputClass} /></label>
            <label className={labelClass}>Date paid<input name="paidAt" type="date" className={inputClass} /></label>
            <label className={`${labelClass} sm:col-span-2`}>Reference<input name="reference" maxLength={190} className={inputClass} placeholder="Transaction id (optional)" /></label>
            <div className="sm:col-span-2"><button className={ghostButtonClass}>Record payment</button></div>
          </form>
          {data.payments.length === 0 ? <Empty>No payments yet.</Empty> : (
            <ul className="divide-y divide-outline-variant font-body text-[14px]">
              {data.payments.map((p) => (
                <li key={p.id} className="flex justify-between py-1.5">
                  <span>{formatDate(p.paidAt ?? p.createdAt)} · {p.provider}{p.providerReference ? ` · ${p.providerReference}` : ""}</span>
                  <span className="font-medium">{formatMoney(p.amount, p.currency)}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card title="Project costs">
          <form action={addExpense} className="mb-4 grid gap-3 sm:grid-cols-2">
            <input type="hidden" name="projectId" value={project.id} />
            <label className={`${labelClass} sm:col-span-2`}>Description<input name="description" required maxLength={200} className={inputClass} placeholder="Domain + hosting" /></label>
            <label className={labelClass}>Amount<input name="amount" required inputMode="decimal" className={inputClass} /></label>
            <label className={labelClass}>Currency<input name="currency" defaultValue={project.currency} maxLength={3} className={inputClass} /></label>
            <div className="sm:col-span-2"><button className={ghostButtonClass}>Add cost</button></div>
          </form>
          {data.expenses.length === 0 ? <Empty>No costs recorded.</Empty> : (
            <ul className="divide-y divide-outline-variant font-body text-[14px]">
              {data.expenses.map((e) => (
                <li key={e.id} className="flex justify-between py-1.5">
                  <span>{formatDate(e.incurredOn)} · {e.description}</span>
                  <span className="font-medium">{formatMoney(e.amount, e.currency)}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </>
  );
}
