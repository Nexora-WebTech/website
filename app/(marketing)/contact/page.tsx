import type { Metadata } from "next";

import { MarketingPageHero } from "../_components/MarketingPage";

export const metadata: Metadata = {
  title: "Contact | Nexora WebTech",
  description: "Start a website, application, design, or e-commerce project with Nexora WebTech.",
};

export default function ContactPage() {
  return (
    <>
      <MarketingPageHero
        eyebrow="Contact / Start a project"
        title="Tell us what you want to make possible."
        description="You do not need a technical specification. A clear description of the problem, your deadline, and an approximate budget is enough to begin."
      />

      <section className="border-t border-outline-variant bg-surface-container-low">
        <div className="max-w-[1240px] mx-auto px-4 md:px-8 py-12 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 rounded-[28px] border border-outline-variant bg-soft-lavender p-8 md:p-10">
            <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-soft-lavender">Email us</span>
            <h2 className="mt-3 font-display text-[32px] leading-[38px] md:text-[44px] md:leading-[50px] font-medium text-on-soft-lavender text-balance">
              nexorawebtechsupport@gmail.com
            </h2>
            <p className="mt-4 font-body text-[16px] leading-6 text-on-soft-lavender max-w-xl">
              Include what you need, who it is for, when you hope to launch, and the budget range you have in mind.
            </p>
            <a
              href="mailto:nexorawebtechsupport@gmail.com?subject=New%20project%20with%20Nexora"
              className="mt-7 inline-flex rounded-full bg-primary px-7 py-3.5 font-body text-[14px] leading-5 font-semibold text-on-primary transition-transform duration-200 hover:-translate-y-0.5"
            >
              Write an email
            </a>
          </div>

          <aside className="lg:col-span-5 rounded-[28px] border border-outline-variant bg-surface p-8 md:p-10">
            <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">What happens next</span>
            <ol className="mt-5 flex flex-col gap-5">
              {[
                ["1", "We read your request and ask any important questions."],
                ["2", "We suggest a scope, timeline, and price."],
                ["3", "If it feels right, we agree on the first milestone and begin."],
              ].map(([number, copy]) => (
                <li key={number} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-container font-label text-[12px] text-on-surface">{number}</span>
                  <p className="pt-1 font-body text-[14px] leading-5 text-on-surface-variant">{copy}</p>
                </li>
              ))}
            </ol>
            <p className="mt-8 border-t border-outline-variant pt-5 font-body text-[14px] leading-5 text-on-surface-variant">
              Prefer chat? Use the message button in the corner and the conversation will appear in our enquiries dashboard.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
