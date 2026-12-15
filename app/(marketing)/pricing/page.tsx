import type { Metadata } from "next";
import Link from "next/link";

import { MarketingPageHero, ProjectCta } from "../_components/MarketingPage";

export const metadata: Metadata = {
  title: "Pricing | Nexora WebTech",
  description: "Transparent starting prices and scope guidance for Nexora WebTech services.",
};

const packages = [
  { service: "Website", from: "$49", bestFor: "A focused landing page or simple business presence." },
  { service: "Web application", from: "$149", bestFor: "A dashboard, portal, workflow, or custom platform." },
  { service: "UI/UX design", from: "$29", bestFor: "Planning and testing a product before it is built." },
  { service: "Online store", from: "$99", bestFor: "Selling products with a catalogue, cart, and checkout." },
] as const;

const scopeFactors = [
  "How many unique pages or screens are needed",
  "Whether content and brand assets are ready",
  "Custom features, accounts, or database work",
  "Payments and third-party integrations",
  "The launch deadline and support required",
] as const;

export default function PricingPage() {
  return (
    <>
      <MarketingPageHero
        eyebrow="Pricing / Clear starting points"
        title="Know the starting cost before the conversation."
        description="These prices are practical starting points, not surprise-free fixed quotes. We confirm the final price after understanding exactly what you need."
      />

      <section className="border-t border-outline-variant bg-surface-container-low">
        <div className="max-w-[1240px] mx-auto px-4 md:px-8 py-12 md:py-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {packages.map((item) => (
              <article key={item.service} className="rounded-[20px] border border-outline-variant bg-surface p-6 flex flex-col gap-5">
                <div>
                  <p className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">{item.service}</p>
                  <p className="mt-2 font-display text-[42px] leading-[48px] font-medium text-on-surface">{item.from}</p>
                  <p className="font-label text-[12px] leading-4 text-on-surface-variant">starting price</p>
                </div>
                <p className="font-body text-[14px] leading-5 text-on-surface-variant">{item.bestFor}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-outline-variant">
        <div className="max-w-[1240px] mx-auto px-4 md:px-8 py-12 md:py-20 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-[24px] border border-outline-variant bg-soft-lavender p-8">
            <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-soft-lavender">Enterprise and custom work</span>
            <h2 className="mt-3 font-headline text-[30px] leading-[36px] font-medium text-on-soft-lavender">Bring your own budget above $199.</h2>
            <p className="mt-3 font-body text-[16px] leading-6 text-on-soft-lavender">
              For larger projects, tell us the budget you are comfortable with. We will explain what can be delivered within it and remove anything that does not create enough value.
            </p>
            <Link href="/contact" className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 font-body text-[14px] leading-5 font-semibold text-on-primary">
              Request a custom quote
            </Link>
          </div>

          <div className="rounded-[24px] border border-outline-variant bg-surface-container-low p-8">
            <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">What changes the final quote</span>
            <ul className="mt-4 flex flex-col gap-3">
              {scopeFactors.map((factor, index) => (
                <li key={factor} className="flex gap-3 font-body text-[15px] leading-6 text-on-surface">
                  <span className="font-label text-on-surface-variant">0{index + 1}</span>
                  {factor}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ProjectCta title="Get a quote you can understand." description="Send the goal, your preferred deadline, and a rough budget. We will reply with the scope, cost, and what happens next." />
    </>
  );
}
