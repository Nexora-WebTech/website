import Link from "next/link";
import { NorthIcon } from "./Icons";

export function SiteFooter() {
  return (
      <footer className="border-t border-outline-variant bg-surface">
        <div className="max-w-[1240px] mx-auto px-4 md:px-8 pt-12 pb-8">
          <div className="paper-card rounded-xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-outline-variant">
              <div className="md:col-span-4 flex flex-col gap-2">
                <div className="flex items-center gap-2">
                <span className="font-display text-[36px] leading-[42px] font-medium text-on-surface">
                  nexora.
                </span>
                  <span
                      className="w-2.5 h-2.5 rounded-full bg-sage-green border border-outline-variant"
                      aria-hidden="true"
                  />
                </div>
                <p className="font-body text-[16px] leading-6 text-on-surface-variant">
                  Make your next move digital.
                </p>
                <p className="font-label text-[12px] leading-4 tracking-[0.05em] text-on-surface-variant pt-1">
                  nexorawebtechsupport@gmail.com · International Studio
                </p>
              </div>

              <div className="md:col-span-2 flex flex-col gap-2">
              <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
                Explore
              </span>
                <Link href="/#home" className="font-body text-[14px] leading-5 text-on-surface hover:underline">
                  Home
                </Link>
                <Link href="/#services" className="font-body text-[14px] leading-5 text-on-surface hover:underline">
                  Services
                </Link>
                <Link href="/pricing" className="font-body text-[14px] leading-5 text-on-surface hover:underline">
                  Pricing
                </Link>
                <Link href="/#work" className="font-body text-[14px] leading-5 text-on-surface hover:underline">
                  Our Work
                </Link>
                <Link href="/#about" className="font-body text-[14px] leading-5 text-on-surface hover:underline">
                  About
                </Link>
              </div>

              <div className="md:col-span-3 flex flex-col gap-2">
              <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
                Company
              </span>
                <Link href="/team" className="font-body text-[14px] leading-5 text-on-surface hover:underline">
                  Our Team
                </Link>
                <Link href="/register" className="font-body text-[14px] leading-5 text-on-surface hover:underline">
                  Start an Enquiry
                </Link>
                <Link href="/#contact" className="font-body text-[14px] leading-5 text-on-surface hover:underline">
                  Contact
                </Link>
                <Link href="/#process" className="font-body text-[14px] leading-5 text-on-surface hover:underline">
                  How We Work
                </Link>
                <a
                    href="https://nexora.sabhya.vip/portal"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-[14px] leading-5 text-on-surface hover:underline"
                >
                  Client Portal
                </a>
              </div>
            </div>

            <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="font-label text-[12px] leading-4 tracking-[0.05em] text-on-surface-variant">
              © 2026 Nexora WebTech. Thoughtful technology.
            </span>
              <a
                  href="#site-header"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface border border-outline-variant font-label text-[12px] leading-4 tracking-[0.05em] text-on-surface hover:bg-surface-container transition-colors duration-200"
              >
                <span>Back to top</span>
                <NorthIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </footer>
  );
}