"use client";

import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { CloseIcon, MenuIcon, NorthEastIcon } from "./Icons";

const NAV_ITEMS = [
  { label: "Home", href: "#home", id: "home" },
  { label: "Services", href: "#services", id: "services" },
  { label: "Pricing", href: "#pricing-preview", id: "pricing-preview" },
  { label: "Our Work", href: "#work", id: "work" },
  { label: "About", href: "#about", id: "about" },
  { label: "Contact", href: "#contact", id: "contact" },
] as const;

// Every top-level section on the page, in order. Sections that aren't nav
// targets are observed too so the previous link doesn't stay highlighted
// while they are on screen.
const OBSERVED_SECTION_IDS = [
  "home",
  "intro",
  "services",
  "work",
  "process",
  "pricing-preview",
  "about",
  "contact",
];

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");

  useEffect(() => {
    const sections = OBSERVED_SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    // Visible height (px) of each section inside the observer band. The callback
    // only receives entries that changed, so keep the latest value for every
    // section and pick the winner from the whole map.
    const visibleHeights = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleHeights.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRect.height : 0
          );
        }
        let bestId: string | null = null;
        let bestHeight = 0;
        for (const [id, height] of visibleHeights) {
          if (height > bestHeight) {
            bestId = id;
            bestHeight = height;
          }
        }
        // Sections without a nav link (#intro, #process) clear the highlight.
        if (bestId) setActiveSection(bestId);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      id="site-header"
      className="sticky top-0 z-40 w-full bg-surface/90 backdrop-blur-md border-b border-outline-variant transition-colors duration-200"
    >
      <div className="max-w-[1240px] mx-auto px-4 md:px-8 h-20 flex items-center justify-between gap-6">
        {/* Wordmark */}
        <a
          href="#home"
          className="flex items-baseline gap-2 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-sm"
        >
          <span className="font-display text-[28px] leading-[34px] font-medium tracking-[-0.02em] text-on-surface">
            nexora.
          </span>
          <span className="hidden sm:inline-block font-label text-[12px] leading-4 tracking-[0.06em] font-medium text-on-surface-variant uppercase">
            Studio
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                data-active={isActive ? "true" : "false"}
                className={`nav-link font-body text-[14px] leading-5 py-1 transition-colors duration-200 ${
                  isActive
                    ? "text-on-surface font-medium"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right CTA & Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-primary text-on-primary font-body text-[14px] leading-5 font-semibold border border-primary transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            <span>Start a Project</span>
            <NorthEastIcon className="w-[18px] h-[18px]" />
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-low text-on-surface border border-outline-variant transition-colors duration-200 hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
          >
            {mobileMenuOpen ? (
              <CloseIcon className="w-5 h-5" />
            ) : (
              <MenuIcon className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden bg-surface-container-low border-b border-outline-variant px-4 py-6"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`font-title text-[18px] leading-6 font-semibold py-1 ${
                    isActive ? "text-on-surface" : "text-on-surface-variant"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-body text-[14px] leading-5 font-semibold"
            >
              <span>Start a Project</span>
              <NorthEastIcon className="w-[18px] h-[18px]" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
