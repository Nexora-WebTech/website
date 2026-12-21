"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { CloseIcon, MenuIcon, NorthEastIcon } from "./Icons";

const PORTAL_URL = "https://nexora.sabhya.vip/portal";

const NAV_ITEMS = [
  { label: "Home", href: "/#home", id: "home" },
  { label: "Services", href: "/#services", id: "services" },
  { label: "Pricing", href: "/pricing", id: "pricing" },
  { label: "Our Work", href: "/#work", id: "work" },
  { label: "Our Team", href: "/team", id: "team" },
  { label: "Contact", href: "/#contact", id: "contact" },
] as const;

const OBSERVED_SECTION_IDS = [
  "home",
  "intro",
  "services",
  "work",
  "process",
  "about",
  "contact",
];

export function SiteHeader() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const isPricingPage = pathname === "/pricing";
  const isTeamPage = pathname === "/team";
  const isRegisterPage = pathname === "/register";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");

  useEffect(() => {
    if (!isHomePage) return;

    const sections = OBSERVED_SECTION_IDS.map((id) => document.getElementById(id)).filter(
        (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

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
          if (bestId) setActiveSection(bestId);
        },
        { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHomePage]);

  return (
      <header
          id="site-header"
          className="sticky top-0 z-40 w-full bg-surface/90 backdrop-blur-md border-b border-outline-variant transition-colors duration-200"
      >
        <div className="max-w-[1240px] mx-auto px-4 md:px-8 h-20 flex items-center justify-between gap-6">
          <Link
              href="/#home"
              className="flex items-baseline gap-2 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-sm"
          >
          <span className="font-display text-[28px] leading-[34px] font-medium tracking-[-0.02em] text-on-surface">
            nexora.
          </span>
            <span className="hidden sm:inline-block font-label text-[12px] leading-4 tracking-[0.06em] font-medium text-on-surface-variant uppercase">
            Studio
          </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const isActive = isRegisterPage
                  ? false
                  : isPricingPage
                      ? item.id === "pricing"
                      : isTeamPage
                          ? item.id === "team"
                          : isHomePage && activeSection === item.id;
              return (
                  <Link
                      key={item.id}
                      href={item.href}
                      data-active={isActive ? "true" : "false"}
                      className={`nav-link whitespace-nowrap font-body text-[14px] leading-5 py-1 transition-colors duration-200 ${
                          isActive
                              ? "text-on-surface font-medium"
                              : "text-on-surface-variant hover:text-on-surface"
                      }`}
                  >
                    {item.label}
                  </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle />

            <a
                href={PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1 px-2 py-1.5 font-body text-[14px] leading-5 font-medium text-on-surface-variant hover:text-on-surface whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-sm"
            >
              <span>Client Portal</span>
              <NorthEastIcon className="w-3.5 h-3.5" />
            </a>

            <Link
                href="/register"
                className="hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary font-body text-[14px] leading-5 font-semibold border border-primary transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              <span>Start a Project</span>
              <NorthEastIcon className="w-[18px] h-[18px]" />
            </Link>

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

        {mobileMenuOpen && (
            <div
                id="mobile-menu"
                className="lg:hidden bg-surface-container-low border-b border-outline-variant px-4 py-6"
            >
              <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
                {NAV_ITEMS.map((item) => {
                  const isActive = isRegisterPage
                      ? false
                      : isPricingPage
                          ? item.id === "pricing"
                          : isTeamPage
                              ? item.id === "team"
                              : isHomePage && activeSection === item.id;
                  return (
                      <Link
                          key={item.id}
                          href={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className={`font-title text-[18px] leading-6 font-semibold py-1 ${
                              isActive ? "text-on-surface" : "text-on-surface-variant"
                          }`}
                      >
                        {item.label}
                      </Link>
                  );
                })}
                <a
                    href={PORTAL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileMenuOpen(false)}
                    className="mt-2 inline-flex items-center justify-center gap-1.5 px-6 py-3 rounded-full bg-surface border border-outline-variant text-on-surface font-body text-[14px] leading-5 font-medium"
                >
                  <span>Client Portal</span>
                  <NorthEastIcon className="w-4 h-4" />
                </a>
                <Link
                    href="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-body text-[14px] leading-5 font-semibold"
                >
                  <span>Start a Project</span>
                  <NorthEastIcon className="w-[18px] h-[18px]" />
                </Link>
              </nav>
            </div>
        )}
      </header>
  );
}