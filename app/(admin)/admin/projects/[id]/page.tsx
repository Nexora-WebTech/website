import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";

import { getProject } from "@/lib/data-access/admin";
import { formatMoney } from "@/lib/finance/profit-share";

import { addExpense, addFile, addTask, deleteFile, deleteProject, deleteTask, markPaymentPaid, postUpdate, recordPayment, replyToClient, toggleTask, updateProgress } from "../../actions";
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
  const stageName = (stageId: string | null) => data.stages.find((s) => s.id === stageId)?.name ?? null;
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
            <StageTrack stages={data.stages} stageId={project.stageId} progress={project.progress} />
            <p className="mt-2 font-body text-[14px] text-on-surface-variant">
              {stageName(project.stageId) ?? "No stage"} · {project.progress}% · due {formatDate(project.dueAt)}
            </p>
          </div>
          {/* Keyed on the saved values: React resets a form after its action runs, and a
              select would snap back to the value it first rendered with, so the next save
              would quietly undo this one. A new key remounts it with the saved values. */}
          <form key={`${project.stageId}|${project.status}|${project.progress}|${project.dueAt}`} action={updateProgress} className="grid gap-3 sm:grid-cols-2">
            <input type="hidden" name="projectId" value={project.id} />
            <label className={labelClass}>Stage
              <select name="stageId" defaultValue={project.stageId ?? data.stages[0]?.id} className={inputClass}>
                {data.stages.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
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
            <dt className="text-on-surface-variant">Name</dt><dd>{client ? <a href={`/admin/clients/${client.id}`} className="underline-offset-4 hover:underline">{client.name}</a> : "—"}</dd>
            <dt className="text-on-surface-variant">Portal</dt><dd>{client?.clerkUserId ? "Has access" : "No access yet"}</dd>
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
                    {stageName(u.stageId) && <Pill>{stageName(u.stageId)}</Pill>}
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
            <label className={labelClass}>Status
              <select name="status" defaultValue="paid" className={inputClass}><option value="paid">Paid</option><option value="pending">Pending (invoice sent)</option></select>
            </label>
            <label className={labelClass}>Shown to client as<input name="description" maxLength={200} className={inputClass} placeholder="50% project deposit" /></label>
            <label className={`${labelClass} sm:col-span-2`}>Reference<input name="reference" maxLength={190} className={inputClass} placeholder="Transaction id (optional)" /></label>
            <div className="sm:col-span-2"><button className={ghostButtonClass}>Record payment</button></div>
          </form>
          {data.payments.length === 0 ? <Empty>No payments yet.</Empty> : (
            <ul className="divide-y divide-outline-variant font-body text-[14px]">
              {data.payments.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-2 py-1.5">
                  <span>{formatDate(p.paidAt ?? p.createdAt)} · {p.description ?? p.provider}{p.providerReference ? ` · ${p.providerReference}` : ""}</span>
                  <span className="flex items-center gap-2">
                    {p.status !== "paid" && <Pill>{p.status}</Pill>}
                    {p.status === "pending" && (
                      <form action={markPaymentPaid}>
                        <input type="hidden" name="projectId" value={project.id} />
                        <input type="hidden" name="paymentId" value={p.id} />
                        <button className={ghostButtonClass}>Mark paid</button>
                      </form>
                    )}
                    <span className="font-medium">{formatMoney(p.amount, p.currency)}</span>
                  </span>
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

      <Card title="Client portal: stage tasks">
        <p className="mb-4 font-body text-[13px] text-on-surface-variant">Checklist items the client sees under each stage in their portal.</p>
        <div className="grid gap-4 md:grid-cols-2">
          {data.stages.map((s) => {
            const items = data.tasks.filter((t) => t.stageId === s.id);
            return (
              <div key={s.id} className="rounded-[14px] border border-outline-variant p-3">
                <p className="mb-2 font-body text-[14px] font-medium">{s.name}{s.id === project.stageId && " (current)"}</p>
                <ul className="mb-2 flex flex-col gap-1">
                  {items.map((t) => (
                    <li key={t.id} className="flex items-center justify-between gap-2 font-body text-[14px]">
                      <form action={toggleTask} className="flex items-center gap-2">
                        <input type="hidden" name="projectId" value={project.id} />
                        <input type="hidden" name="taskId" value={t.id} />
                        <button className="text-left" title="Toggle done">{t.done ? "☑" : "☐"} {t.label}</button>
                      </form>
                      <form action={deleteTask}>
                        <input type="hidden" name="projectId" value={project.id} />
                        <input type="hidden" name="taskId" value={t.id} />
                        <button className="font-label text-[11px] text-on-surface-variant hover:text-on-surface">remove</button>
                      </form>
                    </li>
                  ))}
                </ul>
                <form action={addTask} className="flex gap-2">
                  <input type="hidden" name="projectId" value={project.id} />
                  <input type="hidden" name="stageId" value={s.id} />
                  <input name="label" required maxLength={200} placeholder="Add a task" className={inputClass} />
                  <button className={ghostButtonClass}>Add</button>
                </form>
              </div>
            );
          })}
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Client portal: files">
          <form action={addFile} className="mb-4 grid gap-3 sm:grid-cols-2">
            <input type="hidden" name="projectId" value={project.id} />
            <label className={labelClass}>Type<input name="kind" required maxLength={60} defaultValue="Design spec" className={inputClass} /></label>
            <label className={labelClass}>Title<input name="title" required maxLength={200} className={inputClass} /></label>
            <label className={`${labelClass} sm:col-span-2`}>Link (https)<input name="url" type="url" required maxLength={2000} className={inputClass} placeholder="https://…" /></label>
            <div className="sm:col-span-2"><button className={ghostButtonClass}>Share file</button></div>
          </form>
          {data.files.length === 0 ? <Empty>No files shared.</Empty> : (
            <ul className="divide-y divide-outline-variant font-body text-[14px]">
              {data.files.map((f) => (
                <li key={f.id} className="flex items-center justify-between gap-2 py-1.5">
                  <a href={f.url} target="_blank" rel="noreferrer noopener" className="break-all underline-offset-4 hover:underline">{f.kind} · {f.title}</a>
                  <form action={deleteFile}>
                    <input type="hidden" name="projectId" value={project.id} />
                    <input type="hidden" name="fileId" value={f.id} />
                    <button className="font-label text-[11px] text-on-surface-variant hover:text-on-surface">remove</button>
                  </form>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card title="Client portal: feedback">
          {data.messages.length === 0 ? <Empty>No messages yet.</Empty> : (
            <ol className="mb-4 flex max-h-80 flex-col gap-2 overflow-y-auto">
              {data.messages.map((m) => (
                <li key={m.id} className={`rounded-[12px] border border-outline-variant p-2.5 font-body text-[14px] ${m.fromClient ? "bg-soft-peach" : "bg-surface-container"}`}>
                  <p className="font-label text-[11px] text-on-surface-variant">{m.fromClient ? client?.name ?? "Client" : "Nexora team"} · {formatDate(m.createdAt)}</p>
                  <p className="whitespace-pre-wrap">{m.body}</p>
                </li>
              ))}
            </ol>
          )}
          <form action={replyToClient} className="flex flex-col gap-2">
            <input type="hidden" name="projectId" value={project.id} />
            <textarea name="body" required rows={2} maxLength={4000} className={inputClass} placeholder="Reply to the client" />
            <div><button className={ghostButtonClass}>Send reply</button></div>
          </form>
        </Card>
      </div>

      <Card title="Delete project">
        <p className="mb-3 font-body text-[13px] text-on-surface-variant">
          Permanently deletes this project with its updates, tasks, files, portal messages and unpaid payments. Costs linked to it are kept but unlinked. This can&apos;t be undone. A project with paid payments can&apos;t be deleted: mark it completed or cancelled instead.
        </p>
        <form action={deleteProject} className="flex flex-wrap items-end gap-3">
          <input type="hidden" name="projectId" value={project.id} />
          <label className={labelClass}>Type “{project.name}” to confirm
            <input name="confirm" required autoComplete="off" pattern={escapeRegExp(project.name.trim())} className={inputClass} />
          </label>
          <button className={ghostButtonClass}>Delete project</button>
        </form>
      </Card>
    </>
  );
}

// The confirm field's pattern must match the name literally.
function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
