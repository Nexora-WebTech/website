"use client";

import { useRef, useState } from "react";

interface ProcessStage {
  key: string;
  number: string;
  label: string;
  eyebrow: string;
  title: string;
  does: string;
  provides: string;
  activeTint: string;
}

const STAGES: ProcessStage[] = [
  {
    key: "discover",
    number: "01",
    label: "Discover",
    eyebrow: "Stage 01 · Discovery",
    title: "Understand the client's needs.",
    does: "We listen to your goals, audience, and constraints, audit any existing site or references, and identify the simplest path to a strong outcome.",
    provides:
      "Your project brief, target launch window, examples you admire, and any existing brand assets or content notes.",
    activeTint: "bg-soft-lavender text-on-soft-lavender",
  },
  {
    key: "plan",
    number: "02",
    label: "Plan",
    eyebrow: "Stage 02 · Planning",
    title: "Define the scope and solution.",
    does: "We map out pages, features, architecture, and a clear milestone schedule with transparent pricing before any design work begins.",
    provides:
      "Confirmation of priority features, scope sign-off, and feedback on the proposed timeline.",
    activeTint: "bg-powder-blue text-on-powder-blue",
  },
  {
    key: "design",
    number: "03",
    label: "Design",
    eyebrow: "Stage 03 · Design",
    title: "Create the visual experience.",
    does: "We craft wireframes, visual direction, typography, and interactive prototypes so you can review the look and flow early.",
    provides:
      "Focused feedback on layouts, copy tone, and visual direction within agreed revision rounds.",
    activeTint: "bg-soft-peach text-on-soft-peach",
  },
  {
    key: "develop",
    number: "04",
    label: "Develop",
    eyebrow: "Stage 04 · Development",
    title: "Build the product.",
    does: "We write clean, responsive frontend and backend code, wire up forms or APIs, and keep you updated at each milestone.",
    provides:
      "Final text, product photos, or account credentials needed for third-party integrations.",
    activeTint: "bg-sage-green text-on-sage-green",
  },
  {
    key: "test",
    number: "05",
    label: "Test",
    eyebrow: "Stage 05 · Testing",
    title: "Check functionality and quality.",
    does: "We test responsiveness across desktop, tablet, and mobile, verify accessibility, check forms, and tune loading performance.",
    provides:
      "A final walkthrough review on our staging link to confirm everything feels right.",
    activeTint: "bg-soft-lavender text-on-soft-lavender",
  },
  {
    key: "launch",
    number: "06",
    label: "Launch",
    eyebrow: "Stage 06 · Launch",
    title: "Deliver the completed project.",
    does: "We deploy your site or application, verify SEO metadata and SSL, and hand over documentation plus agreed post-launch support.",
    provides:
      "Domain/hosting access if deploying to your account, and final launch sign-off.",
    activeTint: "bg-powder-blue text-on-powder-blue",
  },
];

export function ProcessTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = STAGES[activeIndex];

  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const selectTab = (idx: number) => {
    setActiveIndex(idx);
    tabRefs.current[idx]?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let next: number | null = null;
    if (e.key === "ArrowRight") next = (idx + 1) % STAGES.length;
    else if (e.key === "ArrowLeft") next = (idx - 1 + STAGES.length) % STAGES.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = STAGES.length - 1;
    if (next === null) return;
    e.preventDefault();
    selectTab(next);
  };

  return (
    <>
      <div
        role="tablist"
        aria-label="Project process stages"
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mb-6"
      >
        {STAGES.map((stage, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={stage.key}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={`process-tab-${stage.key}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              aria-controls="process-panel"
              onClick={() => setActiveIndex(idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`text-left p-4 rounded-[16px] border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink ${
                isSelected
                  ? `border-ink ${stage.activeTint}`
                  : "border-outline-variant bg-surface-container-low text-on-surface hover:bg-surface-container"
              }`}
            >
              <span
                className={`block font-label text-[12px] leading-4 tracking-[0.06em] mb-1 ${
                  isSelected ? "" : "text-on-surface-variant"
                }`}
              >
                {stage.number}
              </span>
              <span className="block font-title text-[18px] leading-6 font-semibold">
                {stage.label}
              </span>
            </button>
          );
        })}
      </div>

      <div
        id="process-panel"
        role="tabpanel"
        aria-labelledby={`process-tab-${current.key}`}
        tabIndex={0}
        className="bg-surface-container-low border border-outline-variant rounded-[20px] p-8 shadow-[0_4px_16px_rgba(41,43,50,0.05)] grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
      >
        <div className="md:col-span-5 flex flex-col gap-1">
          <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
            {current.eyebrow}
          </span>
          <h3 className="font-headline text-[28px] leading-[34px] font-medium text-on-surface">
            {current.title}
          </h3>
        </div>
        <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="flex flex-col gap-1">
            <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
              What Nexora does
            </span>
            <p className="font-body text-[16px] leading-6 text-on-surface text-pretty">
              {current.does}
            </p>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
              What you provide
            </span>
            <p className="font-body text-[16px] leading-6 text-on-surface-variant text-pretty">
              {current.provides}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
