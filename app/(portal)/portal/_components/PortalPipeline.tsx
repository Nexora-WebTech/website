"use client";

import { useRef, useState } from "react";

interface StageTask {
  done: boolean;
  label: string;
}

export interface PortalStage {
  key: string;
  code: string;
  label: string;
  statusTag: string;
  title: string;
  desc: string;
  tasks: StageTask[];
  pillClass: string;
}

// Literal class names so Tailwind keeps them; one column per stage on large screens.
const LG_COLS: Record<number, string> = {
  1: "lg:grid-cols-1",
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
  6: "lg:grid-cols-6",
  7: "lg:grid-cols-7",
  8: "lg:grid-cols-8",
};

export function PortalPipeline({
  stages: STAGES,
  activeKey,
  progress,
}: {
  stages: PortalStage[];
  activeKey: string;
  progress: number;
}) {
  const [selectedKey, setSelectedKey] = useState<string>(activeKey);
  const current = STAGES.find((s) => s.key === selectedKey) ?? STAGES[0];
  const activeIndex = Math.max(0, STAGES.findIndex((s) => s.key === activeKey));
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  if (!current) return null;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let next: number | null = null;
    if (e.key === "ArrowRight") next = (idx + 1) % STAGES.length;
    else if (e.key === "ArrowLeft") next = (idx - 1 + STAGES.length) % STAGES.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = STAGES.length - 1;
    if (next === null) return;
    e.preventDefault();
    setSelectedKey(STAGES[next].key);
    tabRefs.current[next]?.focus();
  };

  return (
    <section
      aria-label="Project status pipeline"
      className="bg-surface-container-low border border-outline-variant rounded-[28px] p-6 md:p-8 shadow-[0_4px_16px_rgba(41,43,50,0.04)] flex flex-col gap-4 animate-fade-up stagger-1"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-4">
          <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
            Project Status Pipeline
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-soft-lavender text-on-soft-lavender border border-outline-variant font-label text-[12px] leading-4 tabular-nums">
            {progress}% Complete
          </span>
        </div>
        <span className="font-label text-[12px] leading-4 text-on-surface">
          Stage {activeIndex + 1} of {STAGES.length} · Click any stage for tasks
        </span>
      </div>

      <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden border border-outline-variant">
        <div className="h-full bg-primary rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
      </div>

      <div
        role="tablist"
        aria-label="Project stages"
        className={`grid grid-cols-2 sm:grid-cols-4 ${LG_COLS[STAGES.length] ?? "lg:grid-cols-7"} gap-1.5`}
      >
        {STAGES.map((stage, idx) => {
          const isSelected = stage.key === selectedKey;
          return (
            <button
              key={stage.key}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={`portal-stage-tab-${stage.key}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls="portal-stage-panel"
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setSelectedKey(stage.key)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`text-left p-3 rounded-[16px] ${stage.pillClass} border flex flex-col gap-0.5 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink ${
                isSelected ? "border-ink font-semibold" : "border-outline-variant hover:bg-surface-container"
              }`}
            >
              <span className="font-label text-[11px] leading-4">{stage.code}</span>
              <span className="font-body text-[14px] leading-5">{stage.label}</span>
            </button>
          );
        })}
      </div>

      {/* Selected Stage Task Checklist */}
      <div
        id="portal-stage-panel"
        role="tabpanel"
        aria-labelledby={`portal-stage-tab-${current.key}`}
        tabIndex={0}
        className="p-4 rounded-[20px] bg-surface border border-outline-variant grid grid-cols-1 lg:grid-cols-12 gap-4 items-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
      >
        <div className="lg:col-span-5 flex flex-col gap-1">
          <span className="font-title text-[18px] leading-6 font-semibold text-on-surface">
            {current.title}
          </span>
          <p className="font-body text-[14px] leading-5 text-on-surface-variant text-pretty">
            {current.desc}
          </p>
        </div>
        <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
          {current.tasks.map((task, i) => (
            <li
              key={`${i}-${task.label}`}
              className={`flex items-center gap-2 p-2.5 rounded-[12px] bg-surface-container-low border border-outline-variant font-body text-[14px] leading-5 ${
                task.done ? "text-on-surface" : "text-on-surface-variant"
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  task.done ? "bg-ink" : "border border-outline-variant"
                }`}
                aria-hidden="true"
              />
              <span>{task.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
