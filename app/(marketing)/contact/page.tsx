import type { Metadata } from "next";
import Link from "next/link";
import { ChatCta } from "../_components/ChatCta";
import { ArrowForwardIcon, NorthEastIcon } from "../_components/Icons";
import { SiteFooter } from "../_components/SiteFooter";
import { SiteHeader } from "../_components/SiteHeader";

export const metadata: Metadata = {
    title: "Contact — Nexora WebTech",
    description: "Get in touch with Nexora WebTech for projects, quotes, and support.",
};

export default function ContactPage() {
    return (
        <div id="contact" className="paper-grain min-h-screen flex flex-col bg-surface text-on-surface">
            <SiteHeader />

            <main className="flex-1">
                <section className="max-w-[1240px] mx-auto px-4 md:px-8 pt-12 pb-16">
                    <div className="paper-card rounded-xl p-7 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="flex flex-col gap-3 max-w-xl">
              <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
                Contact · Nexora WebTech
              </span>
                            <h1 className="font-display text-[36px] sm:text-[48px] leading-[1.1] tracking-[-0.02em] font-medium text-on-surface">
                                Ready to talk through your project?
                            </h1>
                            <p className="font-body text-[15px] leading-6 text-on-surface-variant">
                                Reach out at{" "}
                                <a
                                    href="mailto:nexorawebtechsupport@gmail.com"
                                    className="text-on-surface font-medium underline underline-offset-4"
                                >
                                    nexorawebtechsupport@gmail.com
                                </a>{" "}
                                or{" "}
                                <a
                                    href="mailto:webtech.nexora@gmail.com"
                                    className="text-on-surface font-medium underline underline-offset-4"
                                >
                                    webtech.nexora@gmail.com
                                </a>{" "}
                                or open the chat helper to share what you have in mind.
                            </p>
                            <div className="pt-1">
                                <Link
                                    href="/register"
                                    className="inline-flex items-center gap-1.5 font-body text-[14px] font-medium text-on-surface hover:underline"
                                >
                                    <span>Or submit a quotation request</span>
                                    <ArrowForwardIcon className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>

                        <ChatCta className="inline-flex w-fit shrink-0 items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-body text-[14px] leading-5 font-semibold border border-primary transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2">
                            <span>Start a conversation</span>
                            <NorthEastIcon className="w-4 h-4" />
                        </ChatCta>
                    </div>
                </section>
            </main>

            <SiteFooter />
        </div>
    );
}