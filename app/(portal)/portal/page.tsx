import { UserButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";
import { PortalFeedback } from "./_components/PortalFeedback";
import { PortalPipeline } from "./_components/PortalPipeline";

const UPDATES = [
  {
    tag: "Development",
    tagClass: "bg-soft-lavender text-on-soft-lavender",
    date: "Dec 9, 2026",
    title: "Shopping cart drawer & glaze variant selector on staging",
    body: "Customers can now switch glaze finishes and adjust quantities inside the slide-over cart.",
  },
  {
    tag: "Development",
    tagClass: "bg-soft-lavender text-on-soft-lavender",
    date: "Dec 6, 2026",
    title: "Homepage & product catalogue grid built for mobile & desktop",
    body: "Completed responsive grid layouts, category filter chips, and typography pairing.",
  },
  {
    tag: "Design Approved",
    tagClass: "bg-sage-green text-on-sage-green",
    date: "Dec 3, 2026",
    title: "Storefront UI v2 signed off—moved into Development",
    body: "Final revisions approved and locked for production engineering.",
  },
];

const MILESTONES = [
  {
    title: "01. Discovery & Scope Sign-Off",
    subtitle: "Approved · 42 products, 3 glaze categories",
    badge: "Approved",
    badgeClass: "bg-sage-green text-on-sage-green",
    cardClass: "bg-surface border-outline-variant",
  },
  {
    title: "02. Storefront UI & Prototype",
    subtitle: "Approved · Desktop & mobile screens",
    badge: "Approved",
    badgeClass: "bg-sage-green text-on-sage-green",
    cardClass: "bg-surface border-outline-variant",
  },
  {
    title: "03. Catalogue, Cart & Checkout Build",
    subtitle: "In progress · Staging preview updated",
    badge: "Active",
    badgeClass: "bg-surface-container-low text-on-surface",
    cardClass: "bg-soft-lavender text-on-soft-lavender border-ink",
  },
  {
    title: "04. Final QA & Production Launch",
    subtitle: "Scheduled next · Domain & SSL check",
    badge: "Upcoming",
    badgeClass: "bg-surface-container text-on-surface-variant",
    cardClass: "bg-surface border-outline-variant",
  },
];

export default async function ClientPortalPage() {
  // This is the authoritative access check. Signed-out visitors are redirected
  // to Clerk and returned to this page after they authenticate.
  await auth.protect();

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
                Client account
              </span>
              <span className="font-label text-[12px] leading-4 text-on-surface-variant">
                Authenticated with Clerk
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
        {/* PROJECT HEADER & SWITCHER */}
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-outline-variant animate-fade-up">
          <div className="flex flex-col gap-1">
            <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
              Active Project Workspace
            </span>
            <h1 className="font-display text-[32px] leading-[36px] md:text-[48px] md:leading-[54px] font-medium text-on-surface">
              Kanso Ceramics Storefront
            </h1>
            <p className="font-body text-[16px] leading-6 text-on-surface-variant">
              E-commerce Development · Professional Package · Private Client View
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3.5 py-1.5 rounded-full bg-sage-green text-on-sage-green border border-outline-variant font-label text-[12px] leading-4">
              Current Stage: Development
            </span>
            <a
              href="#feedback"
              className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-primary text-on-primary font-body text-[14px] leading-5 font-semibold border border-primary transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span>Submit Feedback</span>
            </a>
          </div>
        </section>

        {/* 7-STAGE PROJECT STATUS PIPELINE */}
        <PortalPipeline />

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
                  Updated Dec 9
                </span>
              </div>

              <div className="flex flex-col gap-2">
                {UPDATES.map((item) => (
                  <article
                    key={item.title}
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
                    <p className="font-body text-[14px] leading-5 text-on-surface-variant">
                      {item.body}
                    </p>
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
                  3 of 4 complete
                </span>
              </div>

              <div className="flex flex-col gap-2">
                {MILESTONES.map((m) => (
                  <div
                    key={m.title}
                    className={`p-4 rounded-[20px] border flex items-center justify-between gap-4 ${m.cardClass}`}
                  >
                    <div>
                      <p className="font-title text-[18px] leading-6 font-semibold">{m.title}</p>
                      <p className="font-body text-[14px] leading-5 opacity-80">{m.subtitle}</p>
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-[20px] bg-surface border border-outline-variant flex flex-col justify-between gap-3">
                  <div>
                    <span className="font-label text-[12px] leading-4 uppercase text-on-surface-variant">
                      Design Spec
                    </span>
                    <p className="font-title text-[18px] leading-6 font-semibold text-on-surface">
                      Kanso Storefront UI v2
                    </p>
                  </div>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 font-body text-[14px] leading-5 font-semibold text-on-surface hover:underline w-fit"
                  >
                    <span>Open approved file</span>
                  </button>
                </div>

                <div className="p-4 rounded-[20px] bg-surface border border-outline-variant flex flex-col justify-between gap-3">
                  <div>
                    <span className="font-label text-[12px] leading-4 uppercase text-on-surface-variant">
                      Brand Assets
                    </span>
                    <p className="font-title text-[18px] leading-6 font-semibold text-on-surface">
                      Product Catalogue CSV
                    </p>
                  </div>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 font-body text-[14px] leading-5 font-semibold text-on-surface hover:underline w-fit"
                  >
                    <span>Download package</span>
                  </button>
                </div>
              </div>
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
                  $199 Total
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <div className="p-4 rounded-[20px] bg-surface border border-outline-variant flex items-center justify-between gap-2">
                  <div>
                    <p className="font-title text-[18px] leading-6 font-semibold text-on-surface tabular-nums">
                      INV-001 · $100
                    </p>
                    <p className="font-body text-[14px] leading-5 text-on-surface-variant">
                      50% Project Deposit
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-sage-green text-on-sage-green border border-outline-variant font-label text-[12px] leading-4">
                    Paid
                  </span>
                </div>

                <div className="p-4 rounded-[20px] bg-surface border border-outline-variant flex items-center justify-between gap-2">
                  <div>
                    <p className="font-title text-[18px] leading-6 font-semibold text-on-surface tabular-nums">
                      INV-002 · $99
                    </p>
                    <p className="font-body text-[14px] leading-5 text-on-surface-variant">
                      Final Balance (On Launch)
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-soft-peach text-on-soft-peach border border-outline-variant font-label text-[12px] leading-4">
                    Pending
                  </span>
                </div>
              </div>
            </section>

            <PortalFeedback />
          </div>
        </div>
      </main>
    </div>
  );
}
