import Link from "next/link";
import type { ReactNode } from "react";


export const inputClass =
  "w-full rounded-[10px] border border-outline-variant bg-surface-container-low px-3 py-2 font-body text-[14px] text-on-surface outline-none focus:border-ink";
export const labelClass = "flex flex-col gap-1 font-label text-[11px] uppercase tracking-[0.08em] text-on-surface-variant";
export const buttonClass =
  "inline-flex items-center justify-center rounded-full bg-ink px-5 py-2 font-body text-[14px] font-medium text-paper-cream hover:opacity-90";
export const ghostButtonClass =
  "inline-flex items-center justify-center rounded-full border border-outline-variant px-4 py-1.5 font-body text-[13px] text-on-surface hover:bg-surface-container";

export function Card({ title, action, children, className = "" }: { title?: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`paper-card p-5 ${className}`}>
      {(title || action) && (
        <div className="mb-4 flex items-center justify-between gap-3">
          {title && <h2 className="font-headline text-[22px] leading-7 text-on-surface">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function Stat({ label, value, tone = "lavender" }: { label: string; value: ReactNode; tone?: "lavender" | "blue" | "peach" | "sage" }) {
  const bg = { lavender: "bg-soft-lavender", blue: "bg-powder-blue", peach: "bg-soft-peach", sage: "bg-sage-green" }[tone];
  return (
    <div className={`rounded-[20px] border border-outline-variant p-5 ${bg}`}>
      <p className="font-label text-[11px] uppercase tracking-[0.08em] text-on-surface/70">{label}</p>
      <p className="mt-2 font-display text-[34px] leading-10 text-on-surface">{value}</p>
    </div>
  );
}

export function StageTrack({ stages, stageId, progress }: { stages: { id: string; name: string }[]; stageId: string | null; progress: number }) {
  const current = stages.findIndex((s) => s.id === stageId);
  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-1" aria-label={`Stage ${current + 1} of ${stages.length}`}>
        {stages.map((s, i) => (
          <span
            key={s.id}
            title={s.name}
            className={`h-1.5 flex-1 rounded-full ${i < current ? "bg-ink" : i === current ? "bg-ink/60" : "bg-surface-container-high"}`}
          />
        ))}
      </div>
      <div className="h-1 w-full overflow-hidden rounded-full bg-surface-container-high" aria-label={`${progress}% complete`}>
        <div className="h-full bg-sage-green" style={{ width: `${Math.min(100, Math.max(0, progress))}%` }} />
      </div>
    </div>
  );
}

export function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex rounded-full border border-outline-variant bg-surface-container px-2.5 py-0.5 font-label text-[11px] uppercase tracking-[0.06em] text-on-surface-variant">
      {children}
    </span>
  );
}

export function BackLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="font-label text-[12px] uppercase tracking-[0.08em] text-on-surface-variant hover:text-on-surface">
      ← {children}
    </Link>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="font-body text-[14px] text-on-surface-variant">{children}</p>;
}

export function Loading() {
  return <p className="font-body text-[14px] text-on-surface-variant">Loading…</p>;
}

export function formatDate(value: Date | string | null | undefined) {
  if (!value) return "—";
  const d = typeof value === "string" ? new Date(value) : value;
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });
}
