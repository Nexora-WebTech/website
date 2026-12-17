import { UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";
import { requirePortalClient } from "@/lib/auth/portal";
import { getPortalView } from "@/lib/data-access/portal";
import { formatMoney } from "@/lib/finance/profit-share";
import { PortalFeedback, type NoteMessage } from "./_components/PortalFeedback";
import { PortalPipeline, type PortalStage } from "./_components/PortalPipeline";

const fmtDate = (v: Date | string) =>
  new Date(v).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
const fmtShort = (v: Date | string) => new Date(v).toLocaleDateString("en-US", { month: "short", day: "numeric" });
const pad = (n: number) => String(n).padStart(2, "0");

const DONE_PILL = "bg-sage-green text-on-sage-green";
const ACTIVE_PILL = "bg-soft-lavender text-on-soft-lavender";
const NEXT_PILL = "bg-surface text-on-surface-variant";

export default async function ClientPortalPage({ searchParams }: PageProps<"/portal">) {
  // The authoritative access check: a Clerk session alone isn't enough, the
  // user must be linked to a client by staff (see lib/auth/portal.ts).
  const client = await requirePortalClient();
  const { project: requested } = await searchParams;
  const view = client
    ? await getPortalView(client.id, typeof requested === "string" ? requested : undefined)
    : null;
  const project = view?.project ?? null;

  const stages = project?.stages ?? [];
  const activeIndex = Math.max(0, stages.findIndex((s) => s.id === project?.stageId));
  const completed = project?.status === "completed";
  const stateOf = (i: number) => (completed || i < activeIndex ? "done" : i === activeIndex ? "active" : "next");
  const stageName = (id: string | null) => stages.find((s) => s.id === id)?.name;

  const pipeline: PortalStage[] = stages.map((s, i) => {
    const state = stateOf(i);
    return {
      key: s.id,
      code: `${pad(i + 1)} · ${state === "done" ? "Done" : state === "active" ? "Active" : i === activeIndex + 1 ? "Next" : "Later"}`,
      label: s.name,
      statusTag: state === "done" ? "Completed" : state === "active" ? "Active" : "Upcoming",
      title: `Stage ${pad(i + 1)}: ${s.name} (${state === "done" ? "Completed" : state === "active" ? "In Progress" : "Upcoming"})`,
      desc: s.description ?? "",
      tasks: (project?.tasks ?? []).filter((t) => t.stageId === s.id).map((t) => ({ done: t.done, label: t.label })),
      pillClass: state === "done" ? DONE_PILL : state === "active" ? ACTIVE_PILL : NEXT_PILL,
    };
  });

  const UPDATES = (project?.updates ?? []).map((u) => {
    const i = stages.findIndex((s) => s.id === u.stageId);
    return {
      key: u.id,
      tag: stageName(u.stageId) ?? "Update",
      tagClass: i < 0 ? "bg-surface-container text-on-surface-variant" : stateOf(i) === "done" ? DONE_PILL : ACTIVE_PILL,
      date: fmtDate(u.createdAt),
      title: u.title,
      body: u.body ?? "",
    };
  });

  const MILESTONES = stages.map((s, i) => {
    const state = stateOf(i);
    return {
      key: s.id,
      title: `${pad(i + 1)}. ${s.name}`,
      subtitle: s.description ?? "",
      badge: state === "done" ? "Approved" : state === "active" ? "Active" : "Upcoming",
      badgeClass:
        state === "done"
          ? "bg-sage-green text-on-sage-green"
          : state === "active"
            ? "bg-surface-container-low text-on-surface"
            : "bg-surface-container text-on-surface-variant",
      cardClass:
        state === "active" ? "bg-soft-lavender text-on-soft-lavender border-ink" : "bg-surface border-outline-variant",
    };
  });
  const doneCount = stages.filter((_, i) => stateOf(i) === "done").length;

  const invoices = project?.invoices ?? [];
  const invoiceTotal = project?.quotedAmount
    ? Number(project.quotedAmount)
    : invoices.reduce((sum, p) => sum + Number(p.amount), 0);
  const money = (v: number | string, currency = project?.currency ?? "USD") => formatMoney(v, currency);

  const notes: NoteMessage[] = (project?.messages ?? []).map((m) => ({
    id: m.id,
    author: m.fromClient ? `${client?.name ?? "You"} (Client)` : "Nexora Studio Team",
    time: fmtDate(m.createdAt),
    body: m.body,
    isClient: m.fromClient,
  }));

  return (
    <div className="min-h-screen flex flex-col paper-grain">
      {/* Authenticated Client Portal Header */}
      <header className="sticky top-0 z-40 w-full bg-surface/90 backdrop-blur-md border-b border-outline-variant">
        <div className="max-w-[1240px] mx-auto px-4 md:px-8 h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-sm"
            >
              <span className="font-display text-[28px] leading-[34px] font-medium text-on-surface tracking-tight">
                nexora.
              </span>
            </Link>
            <span className="px-3 py-1 rounded-full bg-powder-blue text-on-powder-blue border border-outline-variant font-label text-[12px] leading-4 uppercase">
              Client Portal
            </span>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <div className="hidden sm:flex flex-col items-end">
              <span className="font-body text-[14px] leading-5 font-medium text-on-surface">
                {client?.name ?? "Client account"}
              </span>
              <span className="font-label text-[12px] leading-4 text-on-surface-variant">
                {client ? `${client.company ?? client.name} · Authorised Client` : "No project linked yet"}
              </span>
            </div>
            <UserButton />
          </div>
        </div>
      </header>

      <main
        id="overview"
        className="flex-1 max-w-[1240px] w-full mx-auto px-4 md:px-8 py-8 md:py-12 flex flex-col gap-8"
      >
        {!project ? (
          <section className="bg-surface-container-low border border-outline-variant rounded-[28px] p-6 md:p-8 flex flex-col gap-2 animate-fade-up">
            <h1 className="font-headline text-[28px] leading-[34px] font-medium text-on-surface">
              {client ? "No active projects yet" : "Your account isn't linked to a project"}
            </h1>
            <p className="font-body text-[16px] leading-6 text-on-surface-variant">
              {client
                ? "Your project workspace will appear here as soon as the Nexora team sets it up."
                : "Ask the Nexora team to give this email address access to your project."}
            </p>
          </section>
        ) : (
        <>
        {/* PROJECT HEADER & SWITCHER */}
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-outline-variant animate-fade-up">
          <div className="flex flex-col gap-1">
            <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
              Active Project Workspace
            </span>
            <h1 className="font-display text-[32px] leading-[36px] md:text-[48px] md:leading-[54px] font-medium text-on-surface">
              {project.name}
            </h1>
            <p className="font-body text-[16px] leading-6 text-on-surface-variant">
              {project.dueAt ? `Target ${fmtDate(project.dueAt)} · ` : ""}Private Client View
            </p>
            {view && view.projects.length > 1 && (
              <div className="flex flex-wrap gap-2 pt-2">
                {view.projects.map((p) => (
                  <Link
                    key={p.id}
                    href={`/portal?project=${p.id}`}
                    aria-current={p.id === project.id ? "page" : undefined}
                    className={`px-3 py-1 rounded-full border font-label text-[12px] leading-4 ${p.id === project.id ? "bg-soft-lavender text-on-soft-lavender border-ink" : "bg-surface text-on-surface-variant border-outline-variant"}`}
                  >
                    {p.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3.5 py-1.5 rounded-full bg-sage-green text-on-sage-green border border-outline-variant font-label text-[12px] leading-4">
              {completed ? "Completed" : `Current Stage: ${stageName(project.stageId) ?? "Not started"}`}
            </span>
            <a
              href="#feedback"
              className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-primary text-on-primary font-body text-[14px] leading-5 font-semibold border border-primary transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span>Submit Feedback</span>
            </a>
          </div>
        </section>

        {/* PROJECT STATUS PIPELINE */}
        {pipeline.length > 0 && (
          <PortalPipeline stages={pipeline} activeKey={pipeline[activeIndex]?.key ?? ""} progress={project.progress} />
        )}

        {/* MAIN WORKSPACE GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Columns: Live Updates, Milestones & Deliverables */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <section className="bg-surface-container-low border border-outline-variant rounded-[28px] p-6 md:p-8 flex flex-col gap-4 paper-card-hover animate-fade-up stagger-2">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-[28px] leading-[34px] font-medium text-on-surface">
                  Live Development Updates
                </h2>
                <span className="font-label text-[12px] leading-4 text-on-surface-variant">
                  {project.updates[0] ? `Updated ${fmtShort(project.updates[0].createdAt)}` : "No updates yet"}
                </span>
              </div>

              <div className="flex flex-col gap-2">
                {UPDATES.map((item) => (
                  <article
                    key={item.key}
                    className="p-4 rounded-[20px] bg-surface border border-outline-variant flex flex-col gap-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full ${item.tagClass} border border-outline-variant font-label text-[12px] leading-4`}
                      >
                        {item.tag}
                      </span>
                      <span className="font-label text-[12px] leading-4 text-on-surface-variant">
                        {item.date}
                      </span>
                    </div>
                    <p className="font-title text-[18px] leading-6 font-semibold text-on-surface">
                      {item.title}
                    </p>
                    {item.body && (
                      <p className="font-body text-[14px] leading-5 text-on-surface-variant whitespace-pre-wrap">
                        {item.body}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </section>

            {/* Milestones */}
            <section className="bg-surface-container-low border border-outline-variant rounded-[28px] p-6 md:p-8 flex flex-col gap-4 paper-card-hover animate-fade-up stagger-3">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-[28px] leading-[34px] font-medium text-on-surface">
                  Milestones
                </h2>
                <span className="font-label text-[12px] leading-4 text-on-surface-variant">
                  {doneCount} of {stages.length} complete
                </span>
              </div>

              <div className="flex flex-col gap-2">
                {MILESTONES.map((m) => (
                  <div
                    key={m.key}
                    className={`p-4 rounded-[20px] border flex items-center justify-between gap-4 ${m.cardClass}`}
                  >
                    <div>
                      <p className="font-title text-[18px] leading-6 font-semibold">{m.title}</p>
                      {m.subtitle && <p className="font-body text-[14px] leading-5 opacity-80">{m.subtitle}</p>}
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full border border-outline-variant font-label text-[12px] leading-4 shrink-0 ${m.badgeClass}`}
                    >
                      {m.badge}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Approved Designs & Delivered Files */}
            <section className="bg-surface-container-low border border-outline-variant rounded-[28px] p-6 md:p-8 flex flex-col gap-4 paper-card-hover animate-fade-up stagger-4">
              <h2 className="font-headline text-[28px] leading-[34px] font-medium text-on-surface">
                Approved Designs &amp; Files
              </h2>
              {project.files.length === 0 ? (
                <p className="font-body text-[14px] leading-5 text-on-surface-variant">
                  Approved designs and delivered files will appear here.
                </p>
              ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.files.map((file) => (
                <div key={file.id} className="p-4 rounded-[20px] bg-surface border border-outline-variant flex flex-col justify-between gap-3">
                  <div>
                    <span className="font-label text-[12px] leading-4 uppercase text-on-surface-variant">
                      {file.kind}
                    </span>
                    <p className="font-title text-[18px] leading-6 font-semibold text-on-surface">
                      {file.title}
                    </p>
                  </div>
                  <a
                    href={file.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1 font-body text-[14px] leading-5 font-semibold text-on-surface hover:underline w-fit"
                  >
                    <span>Open file</span>
                  </a>
                </div>
                ))}
              </div>
              )}
            </section>
          </div>

          {/* Right 5 Columns: Invoices & Team Communication */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <section className="bg-surface-container-low border border-outline-variant rounded-[28px] p-6 md:p-8 flex flex-col gap-4 paper-card-hover animate-fade-up stagger-2">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-[28px] leading-[34px] font-medium text-on-surface">
                  Invoices &amp; Payments
                </h2>
                <span className="font-label text-[12px] leading-4 text-on-surface-variant tabular-nums">
                  {money(invoiceTotal)} Total
                </span>
              </div>

              {invoices.length === 0 ? (
                <p className="font-body text-[14px] leading-5 text-on-surface-variant">No invoices yet.</p>
              ) : (
              <div className="flex flex-col gap-2">
                {invoices.map((inv, i) => (
                <div key={inv.id} className="p-4 rounded-[20px] bg-surface border border-outline-variant flex items-center justify-between gap-2">
                  <div>
                    <p className="font-title text-[18px] leading-6 font-semibold text-on-surface tabular-nums">
                      INV-{String(i + 1).padStart(3, "0")} · {formatMoney(inv.amount, inv.currency)}
                    </p>
                    <p className="font-body text-[14px] leading-5 text-on-surface-variant">
                      {inv.description ?? "Payment"}
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full ${inv.status === "paid" ? "bg-sage-green text-on-sage-green" : "bg-soft-peach text-on-soft-peach"} border border-outline-variant font-label text-[12px] leading-4`}
                  >
                    {inv.status === "paid" ? "Paid" : "Pending"}
                  </span>
                </div>
                ))}
              </div>
              )}
            </section>

            <PortalFeedback projectId={project.id} clientName={client?.name ?? "You"} initialNotes={notes} />
          </div>
        </div>
        </>
        )}
      </main>
    </div>
  );
}
