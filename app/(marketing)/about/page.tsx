import type { Metadata } from "next";

import { MarketingPageHero, ProjectCta } from "../_components/MarketingPage";

export const metadata: Metadata = {
  title: "About | Nexora WebTech",
  description: "How Nexora WebTech combines design, development, and clear communication.",
};

const process = [
  ["01", "Understand", "We learn what the business needs and what success should look like."],
  ["02", "Plan", "We agree on scope, timing, responsibilities, and price before building."],
  ["03", "Design", "We shape the structure and visual direction around real users."],
  ["04", "Build", "We develop the approved experience and share progress as it moves."],
  ["05", "Review", "We test the details, collect feedback, and make the final adjustments."],
  ["06", "Launch", "We publish the work and stay available for support and improvements."],
] as const;

export default function AboutPage() {
  return (
    <>
      <MarketingPageHero
        eyebrow="About / Nexora WebTech"
        title="A small digital studio built around useful work."
        description="We bring design and development into one team, explain decisions in plain language, and keep clients involved from the first idea through launch."
      />

      <section className="border-t border-outline-variant bg-surface-container-low">
        <div className="max-w-[1240px] mx-auto px-4 md:px-8 py-12 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5">
            <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">What matters to us</span>
            <h2 className="mt-3 font-headline text-[32px] leading-[38px] font-medium text-on-surface text-balance">Clarity before complexity.</h2>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              ["Clear communication", "You should always know what is happening, why it matters, and what comes next."],
              ["Honest scope", "We do not add features or jargon simply to make a project sound larger."],
              ["Practical design", "Every visual decision should make the product easier to understand or use."],
              ["Maintainable work", "We build clean foundations that can be improved after the first launch."],
            ].map(([title, copy]) => (
              <article key={title} className="rounded-[20px] border border-outline-variant bg-surface p-6">
                <h3 className="font-title text-[18px] leading-6 font-semibold text-on-surface">{title}</h3>
                <p className="mt-2 font-body text-[14px] leading-5 text-on-surface-variant">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="scroll-mt-24 border-t border-outline-variant">
        <div className="max-w-[1240px] mx-auto px-4 md:px-8 py-12 md:py-20">
          <div className="max-w-2xl mb-8">
            <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">Our process</span>
            <h2 className="mt-3 font-headline text-[32px] leading-[38px] font-medium text-on-surface">Six understandable stages.</h2>
          </div>
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {process.map(([number, title, copy]) => (
              <li key={number} className="rounded-[20px] border border-outline-variant bg-surface-container-low p-6">
                <span className="font-label text-[12px] leading-4 text-on-surface-variant">{number}</span>
                <h3 className="mt-3 font-title text-[18px] leading-6 font-semibold text-on-surface">{title}</h3>
                <p className="mt-2 font-body text-[14px] leading-5 text-on-surface-variant">{copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ProjectCta title="Work directly with the team building it." />
    </>
  );
}
