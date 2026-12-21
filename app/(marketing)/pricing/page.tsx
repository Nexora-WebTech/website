import type { Metadata } from "next";
import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ArrowForwardIcon } from "../_components/Icons";
import { SiteFooter } from "../_components/SiteFooter";
import { SiteHeader } from "../_components/SiteHeader";

export const metadata: Metadata = {
    title: "Pricing · Nexora WebTech",
    description:
        "Starting packages for websites, web applications, UI/UX design, and e-commerce.",
};

interface PackageItem {
    id: string;
    label: string;
    priceRange: string;
    description: string;
    surfaceClass: string;
    mutedTextClass: string;
}

interface AdditionalServiceItem {
    service: string;
    pricing: string;
}

interface FaqItem {
    question: string;
    answer: string;
}

const PACKAGES: PackageItem[] = [
    {
        id: "website-development",
        label: "WEBSITE DEVELOPMENT",
        priceRange: "$49 – $199+",
        description: "Starter, Professional, and Enterprise tiers.",
        surfaceClass: "bg-soft-lavender text-on-soft-lavender",
        mutedTextClass: "text-on-soft-lavender/80",
    },
    {
        id: "web-applications",
        label: "WEB APPLICATIONS",
        priceRange: "$149 – $599+",
        description: "Custom dashboards, portals, and APIs.",
        surfaceClass: "bg-powder-blue text-on-powder-blue",
        mutedTextClass: "text-on-powder-blue/80",
    },
    {
        id: "ui-ux-design",
        label: "UI/UX DESIGN",
        priceRange: "$29 – $129+",
        description: "Wireframes, prototypes, and design systems.",
        surfaceClass: "bg-soft-peach text-on-soft-peach",
        mutedTextClass: "text-on-soft-peach/80",
    },
    {
        id: "e-commerce",
        label: "E-COMMERCE",
        priceRange: "$99 – $399+",
        description: "Catalogues, carts, and secure checkout.",
        surfaceClass: "bg-sage-green text-on-sage-green",
        mutedTextClass: "text-on-sage-green/80",
    },
];

const ADDITIONAL_SERVICES: AdditionalServiceItem[] = [
    { service: "Domain registration", pricing: "Based on domain cost" },
    { service: "Service hosting", pricing: "Based on hosting plan" },
    { service: "Website maintenance", pricing: "From $10/month" },
    { service: "Extra website pages", pricing: "From $5/page" },
    { service: "Additional revisions", pricing: "From $5" },
    { service: "Custom integrations", pricing: "Custom quotation" },
    { service: "Additional features", pricing: "Custom quotation" },
    { service: "Technical support", pricing: "From $10/month" },
];

const FAQS: FaqItem[] = [
    {
        question: "Is any discount available on the price?",
        answer:
            "Yes, it can be available. We can talk with each other to discuss the project—if the scope is clear, flexible on timeline, or bundled across more than one part, we can work out a fair adjustment.",
    },
    {
        question: "What if I only have a rough idea and not a full plan yet?",
        answer:
            "That's totally fine. Start with whatever rough notes or links you have, and we'll help break down what actually needs to be built first versus what can wait for later.",
    },
    {
        question: "Can we change things midway once work has started?",
        answer:
            "Small tweaks happen all the time as you see things come together. If a change adds real extra work or shifts the whole direction, we'll tell you upfront before doing it so there are no surprises.",
    },
    {
        question: "Do I need to know technical stuff to work with you?",
        answer:
            "Not at all. We explain what's happening in plain language, share progress as we go, and handle the technical setup so you don't have to figure it out alone.",
    },
];

export default function PricingPage() {
    return (
        <div className="paper-grain min-h-screen flex flex-col bg-surface text-on-surface">
            <SiteHeader />

            <main className="flex-1">
                <section className="max-w-[1240px] mx-auto px-4 md:px-8 pt-14 pb-20">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                        <div className="flex flex-col gap-2">
                            <div className="flex items-center gap-3">
                <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
                  06 / TRANSPARENT PRICING
                </span>
                                <ThemeToggle />
                            </div>
                            <h1 className="font-display text-[36px] sm:text-[48px] leading-[1.1] tracking-[-0.02em] font-medium text-on-surface">
                                Starting packages, no guesswork.
                            </h1>
                        </div>

                        <p className="font-body text-[14px] leading-5 text-on-surface-variant max-w-sm">
                            Final quotes depend on scope. Domain, hosting, and third-party services are always separated clearly.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {PACKAGES.map((pkg) => (
                            <article
                                key={pkg.id}
                                className={`paper-card-hover border border-outline-variant rounded-lg p-7 flex flex-col justify-between gap-6 ${pkg.surfaceClass}`}
                            >
                                <div className="flex flex-col gap-3">
                  <span
                      className={`font-label text-[11px] leading-4 tracking-[0.08em] uppercase ${pkg.mutedTextClass}`}
                  >
                    {pkg.label}
                  </span>
                                    <div className="font-display text-[34px] leading-tight font-medium">
                                        {pkg.priceRange}
                                    </div>
                                    <p className={`font-body text-[15px] leading-6 ${pkg.mutedTextClass}`}>
                                        {pkg.description}
                                    </p>
                                </div>

                                <div>
                                    <Link
                                        href={`/register?service=${pkg.id}`}
                                        className="inline-flex items-center gap-1.5 font-body text-[14px] leading-5 font-medium hover:underline"
                                    >
                                        <span>Request Quote</span>
                                        <ArrowForwardIcon className="w-4 h-4" />
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>

                    <div className="mt-14 pt-10 border-t border-outline-variant">
                        <div className="mb-6">
                            <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
                                ADD-ONS
                            </span>
                            <h2 className="font-headline text-[28px] leading-[34px] font-medium text-on-surface mt-1">
                                Additional Services
                            </h2>
                        </div>

                        <div className="paper-card rounded-lg border border-outline-variant overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                    <tr className="border-b border-outline-variant bg-surface-container-low">
                                        <th
                                            scope="col"
                                            className="px-6 py-4 font-title text-[14px] leading-5 font-semibold text-on-surface"
                                        >
                                            Service
                                        </th>
                                        <th
                                            scope="col"
                                            className="px-6 py-4 font-title text-[14px] leading-5 font-semibold text-on-surface"
                                        >
                                            Pricing
                                        </th>
                                    </tr>
                                    </thead>
                                    <tbody className="divide-y divide-outline-variant">
                                    {ADDITIONAL_SERVICES.map((item) => (
                                        <tr
                                            key={item.service}
                                            className="hover:bg-surface-container-low/60 transition-colors"
                                        >
                                            <td className="px-6 py-4 font-body text-[14px] leading-6 text-on-surface">
                                                {item.service}
                                            </td>
                                            <td className="px-6 py-4 font-body text-[14px] leading-6 text-on-surface-variant">
                                                {item.pricing}
                                            </td>
                                        </tr>
                                    ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <p className="mt-4 font-body text-[14px] leading-6 text-on-surface-variant">
                            For these services, please contact us directly at our email{" "}
                            <a
                                href="mailto:nexorawebtechsupport@gmail.com"
                                className="text-on-surface font-medium underline underline-offset-4 hover:opacity-80"
                            >
                                nexorawebtechsupport@gmail.com
                            </a>{" "}
                            and include the address you used to request a quotation.
                        </p>
                    </div>

                    <div className="mt-14 pt-10 border-t border-outline-variant">
                        <div className="mb-6">
              <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
                FAQS
              </span>
                            <h2 className="font-headline text-[28px] leading-[34px] font-medium text-on-surface mt-1">
                                A few common questions
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            {FAQS.map((faq) => (
                                <div
                                    key={faq.question}
                                    className="paper-card rounded-lg p-6 flex flex-col gap-2"
                                >
                                    <h3 className="font-title text-[16px] leading-6 font-semibold text-on-surface">
                                        {faq.question}
                                    </h3>
                                    <p className="font-body text-[14px] leading-6 text-on-surface-variant">
                                        {faq.answer}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>

            <SiteFooter />
        </div>
    );
}
