import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";

import { getTrackingView } from "@/lib/data-access/admin";
import { STAGES, stageLabel } from "@/lib/finance/profit-share";

export const metadata: Metadata = {
  title: "Project progress · Nexora WebTech",
  robots: { index: false, follow: false },
};

export default function TrackPage({ params }: PageProps<"/track/[token]">) {
  return (
    <main className="paper-grain min-h-full flex-1">
      <div className="mx-auto flex max-w-[760px] flex-col gap-8 px-6 py-12">
        <p className="font-display text-[24px] text-on-surface">Nexora WebTech</p>
        <Suspense fallback={<p className="font-body text-on-surface-variant">Loading…</p>}>
          <Tracking params={params} />
        </Suspense>
      </div>
    </main>
  );
}

const date = (v: Date | string | null) =>
  v ? new Date(v).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" }) : null;

async function Tracking({ params }: { params: PageProps<"/track/[token]">["params"] }) {
  await connection();
  const { token } = await params;
  const view = await getTrackingView(token);
  if (!view) notFound();
  const current = STAGES.findIndex((s) => s.id === view.stage);

  return (
    <>
      <header>
        <p className="font-label text-[12px] uppercase tracking-[0.1em] text-on-surface-variant">
          {view.clientName ? `For ${view.clientName}` : "Your project"}
        </p>
        <h1 className="font-display text-[44px] leading-[52px] text-on-surface">{view.name}</h1>
        <p className="mt-2 font-body text-[15px] text-on-surface-variant">
          {view.status === "completed" ? "Completed" : `Currently in ${stageLabel(view.stage)}`} · {view.progress}% done
          {date(view.dueAt) ? ` · target ${date(view.dueAt)}` : ""}
        </p>
      </header>

      <section className="paper-card p-6">
        <div className="mb-5 h-2 w-full overflow-hidden rounded-full bg-surface-container-high">
          <div className="h-full rounded-full bg-sage-green" style={{ width: `${view.progress}%` }} />
        </div>
        <ol className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {STAGES.map((s, i) => {
            const state = i < current || view.status === "completed" ? "done" : i === current ? "now" : "next";
            return (
              <li
                key={s.id}
                className={`rounded-[14px] border px-3 py-2 font-body text-[14px] ${
                  state === "now" ? "border-ink bg-soft-lavender" : state === "done" ? "border-outline-variant bg-sage-green/60" : "border-outline-variant text-on-surface-variant"
                }`}
              >
                <span className="font-label text-[11px] uppercase tracking-[0.08em]">{i + 1}</span> {s.label}
                {state === "done" && " ✓"}
              </li>
            );
          })}
        </ol>
      </section>

      <section>
        <h2 className="mb-3 font-headline text-[26px] text-on-surface">Updates</h2>
        {view.updates.length === 0 ? (
          <p className="font-body text-on-surface-variant">No updates yet.</p>
        ) : (
          <ol className="flex flex-col gap-3">
            {view.updates.map((u) => (
              <li key={u.id} className="paper-card p-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-body text-[15px] font-medium text-on-surface">{u.title}</p>
                  <p className="font-label text-[11px] text-on-surface-variant">{date(u.createdAt)}</p>
                </div>
                {u.body && <p className="mt-1 whitespace-pre-wrap font-body text-[14px] text-on-surface-variant">{u.body}</p>}
              </li>
            ))}
          </ol>
        )}
      </section>
      <p className="font-body text-[12px] text-on-surface-variant">This page is private to you. Please don&apos;t share the link.</p>
    </>
  );
}
