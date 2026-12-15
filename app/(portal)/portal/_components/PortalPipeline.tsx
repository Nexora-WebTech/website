"use client";

import { useRef, useState } from "react";

interface StageTask {
  done: boolean;
  label: string;
}

interface PortalStage {
  key: string;
  code: string;
  label: string;
  statusTag: string;
  title: string;
  desc: string;
  tasks: StageTask[];
  pillClass: string;
}

const STAGES: PortalStage[] = [
  {
    key: "enquiry",
    code: "01 · Done",
    label: "Enquiry",
    statusTag: "Completed",
    title: "Stage 01: Enquiry (Completed)",
    desc: "Initial project brief received and reviewed by the studio lead.",
    tasks: [
      { done: true, label: "Enquiry form & goals submitted" },
      { done: true, label: "Automated acknowledgement sent" },
    ],
    pillClass: "bg-sage-green text-on-sage-green",
  },
  {
    key: "discussion",
    code: "02 · Done",
    label: "Discussion",
    statusTag: "Completed",
    title: "Stage 02: Discussion (Completed)",
    desc: "Clarified product catalogue size, design direction, and delivery window.",
    tasks: [
      { done: true, label: "42-product scope reviewed" },
      { done: true, label: "Reference links & brand notes aligned" },
    ],
    pillClass: "bg-sage-green text-on-sage-green",
  },
  {
    key: "confirmed",
    code: "03 · Done",
    label: "Confirmed",
    statusTag: "Completed",
    title: "Stage 03: Confirmed (Completed)",
    desc: "Fixed quotation, milestones, and deposit invoice confirmed.",
    tasks: [
      { done: true, label: "Professional E-commerce scope signed off" },
      { done: true, label: "Deposit invoice INV-001 settled" },
    ],
    pillClass: "bg-sage-green text-on-sage-green",
  },
  {
    key: "design",
    code: "04 · Done",
    label: "Design",
    statusTag: "Completed",
    title: "Stage 04: Design (Completed)",
    desc: "Editorial storefront UI, mobile layouts, and glaze swatches approved.",
    tasks: [
      { done: true, label: "Wireframes & visual direction approved" },
      { done: true, label: "Storefront UI v2 locked for build" },
    ],
    pillClass: "bg-sage-green text-on-sage-green",
  },
  {
    key: "development",
    code: "05 · Active",
    label: "Development",
    statusTag: "Active",
    title: "Stage 05: Development (In Progress)",
    desc: "Building responsive product pages, slide-over cart drawer, and Stripe checkout integration on staging.",
    tasks: [
      { done: true, label: "Homepage & catalogue grid built" },
      { done: true, label: "Slide-over cart drawer on staging" },
      { done: false, label: "Stripe checkout & order emails" },
      { done: false, label: "Mobile checkout polish" },
    ],
    pillClass: "bg-soft-lavender text-on-soft-lavender",
  },
  {
    key: "testing",
    code: "06 · Next",
    label: "Testing",
    statusTag: "Upcoming",
    title: "Stage 06: Testing (Upcoming)",
    desc: "Cross-browser QA, mobile responsiveness checks, and test order verification.",
    tasks: [
      { done: false, label: "Desktop & mobile browser QA" },
      { done: false, label: "Client staging walkthrough" },
    ],
    pillClass: "bg-surface text-on-surface-variant",
  },
  {
    key: "completed",
    code: "07 · Later",
    label: "Completed",
    statusTag: "Upcoming",
    title: "Stage 07: Completed (Upcoming)",
    desc: "Custom domain & SSL deployment, handover guide, and 30-day support window.",
    tasks: [
      { done: false, label: "Production launch & DNS check" },
      { done: false, label: "30-day post-launch support active" },
    ],
    pillClass: "bg-surface text-on-surface-variant",
  },
];

export function PortalPipeline() {
  const [selectedKey, setSelectedKey] = useState<string>("development");
  const current = STAGES.find((s) => s.key === selectedKey) ?? STAGES[4];
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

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
            68% Complete
          </span>
        </div>
        <span className="font-label text-[12px] leading-4 text-on-surface">
          Stage 5 of 7 · Click any stage for tasks
        </span>
      </div>

      <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden border border-outline-variant">
        <div className="h-full w-2/3 bg-primary rounded-full transition-all duration-300" />
      </div>

      <div
        role="tablist"
        aria-label="Project stages"
        className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-1.5"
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
          {current.tasks.map((task) => (
            <li
              key={task.label}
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
