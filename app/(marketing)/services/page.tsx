import type { Metadata } from "next";
import Link from "next/link";

import { MarketingPageHero, ProjectCta } from "../_components/MarketingPage";

export const metadata: Metadata = {
  title: "Services | Nexora WebTech",
  description: "Websites, web applications, UI/UX design, and e-commerce development from Nexora WebTech.",
};

const services = [
  {
    id: "websites",
    number: "01",
    title: "Business websites",
    summary: "A fast, professional website that clearly explains your business and helps visitors take action.",
    deliverables: ["Responsive pages", "Clear calls to action", "Search-friendly structure", "Launch support"],
    price: "Starting at $49",
    color: "bg-soft-lavender text-on-soft-lavender",
  },
  {
    id: "applications",
    number: "02",
    title: "Web applications",
    summary: "Custom software for the work a normal website cannot do, from dashboards to client portals.",
    deliverables: ["Secure user flows", "Dashboards and portals", "Database integration", "Custom business logic"],
    price: "Starting at $149",
    color: "bg-powder-blue text-on-powder-blue",
  },
  {
    id: "design",
    number: "03",
    title: "UI/UX design",
    summary: "A practical design process that makes your product easy to understand before development begins.",
    deliverables: ["User flows", "Wireframes", "Interactive prototypes", "Reusable design system"],
    price: "Starting at $29",
    color: "bg-soft-peach text-on-soft-peach",
  },
  {
    id: "commerce",
    number: "04",
    title: "Online stores",
    summary: "An e-commerce experience that presents products clearly and makes ordering straightforward.",
    deliverables: ["Product catalogue", "Cart and checkout", "Payment integration", "Order management"],
    price: "Starting at $99",
    color: "bg-sage-green text-on-sage-green",
  },
] as const;

export default function ServicesPage() {
  return (
    <>
      <MarketingPageHero
        eyebrow="Services / What we build"
        title="Digital work that solves a clear business problem."
        description="Choose the kind of help you need. We define the scope with you, explain what is included, and build only what supports your goal."
      />

      <section className="border-t border-outline-variant">
        <div className="max-w-[1240px] mx-auto px-4 md:px-8 py-12 md:py-20 grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service) => (
            <article
              id={service.id}
              key={service.id}
              className={`${service.color} scroll-mt-24 rounded-[24px] border border-outline-variant p-7 md:p-9 flex flex-col gap-7 shadow-[0_4px_16px_rgba(41,43,50,0.05)]`}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase">Service {service.number}</span>
                <span className="rounded-full border border-outline-variant bg-surface-container-low px-3 py-1 font-label text-[12px] leading-4 text-on-surface">
                  {service.price}
                </span>
              </div>
              <div className="flex flex-col gap-3">
                <h2 className="font-headline text-[30px] leading-[36px] font-medium">{service.title}</h2>
                <p className="font-body text-[16px] leading-6 text-pretty">{service.summary}</p>
              </div>
              <div className="border-t border-current/20 pt-5">
                <h3 className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase mb-3">Typical project includes</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-body text-[14px] leading-5">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span aria-hidden="true">—</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-outline-variant bg-surface-container-low">
        <div className="max-w-[1240px] mx-auto px-4 md:px-8 py-12 md:py-16 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-headline text-[28px] leading-[34px] font-medium text-on-surface">Not sure which service fits?</h2>
            <p className="mt-2 font-body text-[16px] leading-6 text-on-surface-variant">
              Describe the outcome you need. We can combine design and development into one project instead of making you choose technical labels.
            </p>
          </div>
          <Link href="/pricing" className="font-body text-[14px] leading-5 font-semibold text-on-surface underline underline-offset-4">
            See pricing and scope
          </Link>
        </div>
      </section>

      <ProjectCta />
    </>
  );
}
