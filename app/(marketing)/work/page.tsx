import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowForwardIcon, NorthEastIcon } from "../_components/Icons";
import { SiteFooter } from "../_components/SiteFooter";
import { SiteHeader } from "../_components/SiteHeader";

export const metadata: Metadata = {
    title: "Our Work — Nexora WebTech",
    description: "Projects built by the Nexora WebTech team.",
};

const WORK_ITEMS = [
    {
        title: "sabhya.me",
        image: "/screenshots/sabhya.me.png",
        summary:
            "A personal portfolio designed like an interactive circuit board you can drive around. Park next to a component to explore hardware, keyboard, and software projects.",
        href: "https://sabhya.me",
    },
    {
        title: "PancakeSlicer",
        image: "/screenshots/pancakeSlicer.png",
        summary:
            "A live browser-based 3D slicing web app with printer presets, quality controls, and curved-top slicing methods. Drop in a model and prepare it right in the browser.",
        href: "https://free-pancake.apps.sabhya.me",
    },
    {
        title: "Post Bounce",
        image: "/screenshots/post-bounce.png",
        summary:
            "First-prize winning browser game from Hack Club Haven Muzaffarpur, co-built in a fast-paced game jam. Focused on tight physics, crisp controls, and quick replayability.",
        href: "https://mithilagames.com/?item=game-post-bounce",
    },
    {
        title: "ULTRON",
        image: "/screenshots/ultron.png",
        summary:
            "An interactive cognitive-thinking and argumentation quiz app powered by HTML, CSS, Vanilla JavaScript, and the Gemini API. Built to challenge reasoning with instant, dynamic feedback.",
        href: "https://vsmadhav-dev.github.io/ultron/",
    },
];

export default function WorkPage() {
    return (
        <div id="work" className="paper-grain min-h-screen flex flex-col bg-surface text-on-surface">
            <SiteHeader />

            <main className="flex-1">
                <section className="max-w-[1240px] mx-auto px-4 md:px-8 pt-12 pb-16">
                    <div className="mb-10 flex flex-col gap-2 max-w-2xl animate-fade-up">
            <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
              Portfolio · Nexora WebTech
            </span>
                        <h1 className="font-display text-[40px] sm:text-[52px] leading-[1.08] tracking-[-0.02em] font-medium text-on-surface">
                            Our Work
                        </h1>
                        <p className="font-body text-[17px] leading-7 text-on-surface-variant">
                            Project by Our Team
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {WORK_ITEMS.map((item) => (
                            <article
                                key={item.title}
                                className="paper-card-hover rounded-lg overflow-hidden flex flex-col border border-outline-variant"
                            >
                                <div className="relative w-full aspect-video overflow-hidden border-b border-outline-variant bg-surface-container-low">
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        sizes="(min-width: 768px) 600px, 100vw"
                                        className="object-cover"
                                    />
                                </div>
                                <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                                    <div className="flex flex-col gap-2">
                                        <h2 className="font-title text-[18px] leading-6 font-semibold text-on-surface">
                                            {item.title}
                                        </h2>
                                        <p className="font-body text-[14px] leading-6 text-on-surface-variant">
                                            {item.summary}
                                        </p>
                                    </div>
                                    <a
                                        href={item.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex w-fit items-center gap-1.5 font-body text-[14px] leading-5 font-medium text-on-surface hover:underline"
                                    >
                                        <span>Go to project</span>
                                        <ArrowForwardIcon className="w-4 h-4" />
                                    </a>
                                </div>
                            </article>
                        ))}
                    </div>

                    <div className="mt-14 pt-10 border-t border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <p className="font-body text-[15px] text-on-surface-variant">
                            Want something custom built for your team?
                        </p>
                        <Link
                            href="/contact"
                            className="inline-flex w-fit items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-body text-[14px] font-semibold border border-primary"
                        >
                            <span>Start a Project</span>
                            <NorthEastIcon className="w-4 h-4" />
                        </Link>
                    </div>
                </section>
            </main>

            <SiteFooter />
        </div>
    );
}