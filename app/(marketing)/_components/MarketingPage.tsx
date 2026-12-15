import Link from "next/link";

import { NorthEastIcon } from "./Icons";

export function MarketingPageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="max-w-[1240px] mx-auto px-4 md:px-8 py-12 md:py-20">
      <div className="max-w-4xl flex flex-col gap-5">
        <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
          {eyebrow}
        </span>
        <h1 className="font-display text-[42px] leading-[46px] md:text-[64px] md:leading-[68px] font-medium tracking-[-0.02em] text-on-surface text-balance">
          {title}
        </h1>
        <p className="font-body text-[18px] leading-7 text-on-surface-variant max-w-2xl text-pretty">
          {description}
        </p>
      </div>
    </section>
  );
}

export function ProjectCta({
  title = "Ready to talk about your project?",
  description = "Tell us what you want to build. We will reply with practical next steps, timing, and a clear quote.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="border-t border-outline-variant bg-surface-container-low">
      <div className="max-w-[1240px] mx-auto px-4 md:px-8 py-12 md:py-20">
        <div className="rounded-[28px] border border-outline-variant bg-soft-lavender p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-8 shadow-[0_8px_28px_rgba(41,43,50,0.06)]">
          <div className="max-w-2xl flex flex-col gap-2">
            <h2 className="font-display text-[32px] leading-[38px] md:text-[44px] md:leading-[50px] font-medium text-on-soft-lavender text-balance">
              {title}
            </h2>
            <p className="font-body text-[16px] leading-6 text-on-soft-lavender text-pretty">
              {description}
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 font-body text-[14px] leading-5 font-semibold text-on-primary transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-soft-lavender"
          >
            Start a project
            <NorthEastIcon className="h-[18px] w-[18px]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
