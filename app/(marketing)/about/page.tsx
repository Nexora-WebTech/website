import type { Metadata } from "next";
import Link from "next/link";
import {
    ArrowForwardIcon,
    ForumIcon,
    JoinInnerIcon,
    NorthEastIcon,
    SpeedIcon,
    TuneIcon,
} from "../_components/Icons";
import { SiteFooter } from "../_components/SiteFooter";
import { SiteHeader } from "../_components/SiteHeader";

export const metadata: Metadata = {
    title: "About Us — Nexora WebTech",
    description: "How Nexora WebTech approaches communication, craft, performance, and partnerships.",
};

const PILLARS = [
    {
        title: "Clear Communication",
        description:
            "We keep updates direct and easy to follow so you always know what is happening next.",
        icon: <ForumIcon className="w-5 h-5 text-on-surface" />,
    },
    {
        title: "Tailored Solutions",
        description:
            "Every build is shaped around your actual goals and users rather than forcing a rigid template.",
        icon: <TuneIcon className="w-5 h-5 text-on-surface" />,
    },
    {
        title: "Performance & Quality",
        description:
            "Clean structure, responsive layouts, and careful checks across screen sizes before launch.",
        icon: <SpeedIcon className="w-5 h-5 text-on-surface" />,
    },
    {
        title: "Long-Term Partnership",
        description:
            "We stay helpful beyond launch day as your site, store, or product grows.",
        icon: <JoinInnerIcon className="w-5 h-5 text-on-surface" />,
    },
];

export default function AboutPage() {
    return (
        <div id="about" className="paper-grain min-h-screen flex flex-col bg-surface text-on-surface">
            <SiteHeader />

            <main className="flex-1">
                <section className="max-w-[1240px] mx-auto px-4 md:px-8 pt-12 pb-16">
                    <div className="flex flex-col gap-4 max-w-2xl mb-12 animate-fade-up">
            <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
              About Us · Nexora WebTech
            </span>
                        <h1 className="font-display text-[40px] sm:text-[52px] leading-[1.08] tracking-[-0.02em] font-medium text-on-surface">
                            How we approach every build
                        </h1>
                        <p className="font-body text-[17px] leading-7 text-on-surface-variant">
                            We are a human-driven web engineering studio focused on original design, practical
                            architecture, and direct collaboration without AI-template filler.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {PILLARS.map((pillar) => (
                            <div key={pillar.title} className="paper-card rounded-lg p-6 flex flex-col gap-3">
                <span className="w-9 h-9 rounded-full bg-surface-container border border-outline-variant flex items-center justify-center">
                  {pillar.icon}
                </span>
                                <h2 className="font-title text-[17px] leading-6 font-semibold text-on-surface">
                                    {pillar.title}
                                </h2>
                                <p className="font-body text-[14px] leading-6 text-on-surface-variant">
                                    {pillar.description}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="mt-14 pt-10 border-t border-outline-variant flex flex-wrap items-center justify-between gap-4">
                        <Link
                            href="/team"
                            className="inline-flex items-center gap-1.5 font-body text-[14px] font-medium text-on-surface hover:underline"
                        >
                            <span>Meet the full team</span>
                            <ArrowForwardIcon className="w-4 h-4" />
                        </Link>
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-body text-[14px] font-semibold border border-primary"
                        >
                            <span>Contact Us</span>
                            <NorthEastIcon className="w-4 h-4" />
                        </Link>
                    </div>
                </section>
            </main>

            <SiteFooter />
        </div>
    );
}