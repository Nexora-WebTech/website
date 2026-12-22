import Link from "next/link";
import type { ReactNode } from "react";
import { HeroArtwork } from "./_components/HeroArtwork";
import {
  ArrowForwardIcon,
  DrawIcon,
  NorthEastIcon,
  ShoppingBagIcon,
  SouthIcon,
  TerminalIcon,
  WebIcon,
} from "./_components/Icons";
import { ProcessTimeline } from "./_components/ProcessTimeline";
import { SiteFooter } from "./_components/SiteFooter";
import { SiteHeader } from "./_components/SiteHeader";

interface ServiceCardItem {
  eyebrow: string;
  title: string;
  description: string;
  tags: string[];
  linkLabel: string;
  ariaLabel: string;
  surfaceClass: string;
  textClass: string;
  icon: ReactNode;
}

const SERVICES: ServiceCardItem[] = [
  {
    eyebrow: "01 / Website Development",
    title: "Website Development",
    description:
        "Responsive, professional websites designed to represent businesses and their goals with clarity and speed.",
    tags: ["Business websites", "Landing pages", "Portfolios"],
    linkLabel: "View pricing",
    ariaLabel: "Explore Website Development pricing",
    surfaceClass: "bg-soft-lavender text-on-soft-lavender",
    textClass: "text-on-soft-lavender",
    icon: <WebIcon className="w-5 h-5 text-on-surface" />,
  },
  {
    eyebrow: "02 / Web Applications",
    title: "Web Application Development",
    description:
        "Interactive web-based software engineered with custom features, workflows, and reliable performance.",
    tags: ["Dashboards", "Client portals", "Custom tools"],
    linkLabel: "View pricing",
    ariaLabel: "Explore Web Application Development pricing",
    surfaceClass: "bg-powder-blue text-on-powder-blue",
    textClass: "text-on-powder-blue",
    icon: <TerminalIcon className="w-5 h-5 text-on-surface" />,
  },
  {
    eyebrow: "03 / UI/UX Design",
    title: "UI/UX Design",
    description:
        "User-focused interfaces, wireframes, and visual systems that make digital products intuitive to use.",
    tags: ["Wireframes", "Design systems", "Prototypes"],
    linkLabel: "View pricing",
    ariaLabel: "Explore UI/UX Design pricing",
    surfaceClass: "bg-soft-peach text-on-soft-peach",
    textClass: "text-on-soft-peach",
    icon: <DrawIcon className="w-5 h-5 text-on-surface" />,
  },
  {
    eyebrow: "04 / E-Commerce",
    title: "E-Commerce Solutions",
    description:
        "Online storefronts built for smooth browsing, clear product presentation, and dependable checkout flows.",
    tags: ["Online stores", "Product catalogs", "Checkout UX"],
    linkLabel: "View pricing",
    ariaLabel: "Explore E-Commerce Solutions pricing",
    surfaceClass: "bg-sage-green text-on-sage-green",
    textClass: "text-on-sage-green",
    icon: <ShoppingBagIcon className="w-5 h-5 text-on-surface" />,
  },
];

const REASONS = [
  {
    eyebrow: "01 / Human-Made",
    title: "Built by people, not AI",
    description:
        "Every layout, color choice, and detail is designed and coded by real people on our team. Because we don't rely on AI generators, your website won't look like the same generic template that hundreds of other businesses use—it will actually feel like your brand.",
  },
  {
    eyebrow: "02 / Custom Fit",
    title: "Made for your goals",
    description:
        "Instead of squeezing your ideas into a rigid drag-and-drop builder, we start by understanding what your customers need. We write clean, fast code shaped around your business so the site loads quickly, works smoothly on every screen, and is easy to grow later.",
  },
  {
    eyebrow: "03 / Direct Help",
    title: "Real people to talk to",
    description:
        "With most website builders, you're left figuring things out alone or talking to automated bots. Here, you work directly with the people building your site—getting clear progress updates, honest advice in plain language, and real support even after launch.",
  },
];

export default function HomePage() {
  return (
      <div id="home" className="paper-grain min-h-screen flex flex-col bg-surface text-on-surface">
        <SiteHeader />

        <main className="flex-1">
          {/* Hero */}
          <section className="max-w-[1240px] mx-auto px-4 md:px-8 pt-12 pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 flex flex-col gap-5 animate-fade-up">
              <span className="inline-flex w-fit items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-low border border-outline-variant font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
                Nexora WebTech · Studio
              </span>
                <h1 className="font-display text-[44px] sm:text-[60px] leading-[1.06] tracking-[-0.02em] font-medium text-on-surface text-balance">
                  Make your next move digital.
                </h1>
                <p className="font-body text-[18px] leading-7 text-on-surface-variant max-w-xl text-pretty">
                  Thoughtful technology, clean interfaces, and dependable web engineering for businesses ready to grow online.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-body text-[14px] leading-5 font-semibold border border-primary transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <span>Start a Project</span>
                    <NorthEastIcon className="w-4 h-4" />
                  </Link>
                  <Link
                      href="/work"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-surface-container-low text-on-surface font-body text-[14px] leading-5 font-medium border border-outline-variant hover:bg-surface-container transition-colors duration-200"
                  >
                    <span>Explore Our Work</span>
                    <ArrowForwardIcon className="w-4 h-4" />
                  </Link>
                </div>
                <a
                    href="#intro"
                    className="inline-flex w-fit items-center gap-1.5 pt-2 font-label text-[12px] leading-4 tracking-[0.05em] text-on-surface-variant hover:text-on-surface"
                >
                  <span>Scroll to introduction</span>
                  <SouthIcon className="w-4 h-4" />
                </a>
              </div>

              <HeroArtwork />
            </div>
          </section>

          {/* Expanded Introduction */}
          <section id="intro" className="max-w-[1240px] mx-auto px-4 md:px-8 py-14 border-t border-outline-variant">
            <div className="paper-card rounded-xl p-7 md:p-10 flex flex-col gap-4">
            <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
              01 / Introduction
            </span>
              <h2 className="font-headline text-[30px] sm:text-[36px] leading-[38px] sm:leading-[44px] font-medium text-on-surface">
                What Nexora does and how working together happens.
              </h2>
              <p className="font-body text-[16px] sm:text-[17px] leading-7 text-on-surface-variant max-w-3xl">
                Nexora builds websites, web apps, interface designs, and online stores for
                people and businesses that want things done cleanly without overcomplicating
                them. How it works is simple: we talk through what you need, figure out the
                practical plan together, build and share updates step by step, and launch
                something fast and easy to use.
              </p>
            </div>
          </section>

          {/* Services */}
          <section id="services" className="max-w-[1240px] mx-auto px-4 md:px-8 py-14 border-t border-outline-variant">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
              <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
                02 / Services
              </span>
                <h2 className="font-headline text-[30px] leading-[36px] font-medium text-on-surface mt-1">
                  What we build
                </h2>
              </div>
              <Link
                  href="/pricing"
                  className="inline-flex items-center gap-1.5 font-label text-[12px] leading-4 tracking-[0.05em] text-on-surface hover:underline"
              >
                <span>Compare starting packages</span>
                <ArrowForwardIcon className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SERVICES.map((service) => (
                  <article
                      key={service.title}
                      className={`paper-card-hover border border-outline-variant rounded-lg p-7 flex flex-col justify-between gap-6 ${service.surfaceClass}`}
                  >
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-3">
                    <span className="font-label text-[11px] leading-4 tracking-[0.08em] uppercase opacity-80">
                      {service.eyebrow}
                    </span>
                        <span className="w-9 h-9 rounded-full bg-surface-container-low border border-outline-variant flex items-center justify-center shrink-0">
                      {service.icon}
                    </span>
                      </div>
                      <h3 className="font-headline text-[24px] leading-[30px] font-medium">
                        {service.title}
                      </h3>
                      <p className="font-body text-[15px] leading-6 opacity-90">
                        {service.description}
                      </p>
                      <div className="flex flex-wrap gap-2 pt-1">
                        {service.tags.map((tag) => (
                            <span
                                key={tag}
                                className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface border border-outline-variant font-label text-[11px] leading-4"
                            >
                        {tag}
                      </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <Link
                          href="/pricing"
                          aria-label={service.ariaLabel}
                          className="inline-flex items-center gap-1.5 font-body text-[14px] leading-5 font-medium hover:underline"
                      >
                        <span>{service.linkLabel}</span>
                        <ArrowForwardIcon className="w-4 h-4" />
                      </Link>
                    </div>
                  </article>
              ))}
            </div>
          </section>

          {/* Why Choose Us */}
          <section
              id="why-nexora"
              className="max-w-[1240px] mx-auto px-4 md:px-8 py-14 border-t border-outline-variant"
          >
            <div className="flex flex-col gap-2 mb-8 max-w-3xl">
            <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
              03 / The Difference
            </span>
              <h2 className="font-headline text-[30px] sm:text-[36px] leading-[38px] font-medium text-on-surface">
                Why Choose Us?
              </h2>
              <p className="font-body text-[16px] leading-7 text-on-surface-variant">
                A lot of builders today hand out the same AI-generated layouts and call it a day.
                Our designs are crafted by real people who care about how your website looks, feels,
                and performs—so your business stands out for the right reasons.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {REASONS.map((reason) => (
                  <article
                      key={reason.title}
                      className="paper-card rounded-xl p-7 flex flex-col gap-3 border border-outline-variant"
                  >
                <span className="font-label text-[11px] leading-4 tracking-[0.08em] uppercase text-on-surface-variant">
                  {reason.eyebrow}
                </span>
                    <h3 className="font-headline text-[22px] leading-[28px] font-medium text-on-surface">
                      {reason.title}
                    </h3>
                    <p className="font-body text-[15px] leading-6 text-on-surface-variant">
                      {reason.description}
                    </p>
                  </article>
              ))}
            </div>
          </section>

          {/* Process */}
          <section id="process" className="max-w-[1240px] mx-auto px-4 md:px-8 py-14 border-t border-outline-variant">
            <div className="mb-8">
            <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
              04 / How We Work
            </span>
              <h2 className="font-headline text-[30px] leading-[36px] font-medium text-on-surface mt-1">
                Six steady steps from idea to launch
              </h2>
            </div>
            <ProcessTimeline />
          </section>

          {/* Page Links */}
          <section className="max-w-[1240px] mx-auto px-4 md:px-8 py-14 border-t border-outline-variant">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Link
                  href="/work"
                  className="paper-card-hover rounded-xl p-7 border border-outline-variant flex flex-col justify-between gap-4"
              >
                <div className="flex flex-col gap-2">
                <span className="font-label text-[12px] tracking-[0.06em] uppercase text-on-surface-variant">
                  Portfolio
                </span>
                  <h2 className="font-headline text-[24px] leading-[30px] font-medium text-on-surface">
                    Our Work
                  </h2>
                  <p className="font-body text-[14px] leading-6 text-on-surface-variant">
                    Browse shipped websites, tools, and games built by our team.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-body text-[14px] font-medium text-on-surface">
                <span>View projects</span>
                <ArrowForwardIcon className="w-4 h-4" />
              </span>
              </Link>

              <Link
                  href="/about"
                  className="paper-card-hover rounded-xl p-7 border border-outline-variant flex flex-col justify-between gap-4"
              >
                <div className="flex flex-col gap-2">
                <span className="font-label text-[12px] tracking-[0.06em] uppercase text-on-surface-variant">
                  Studio
                </span>
                  <h2 className="font-headline text-[24px] leading-[30px] font-medium text-on-surface">
                    About Us
                  </h2>
                  <p className="font-body text-[14px] leading-6 text-on-surface-variant">
                    Read how we communicate, tailor builds, and partner long-term.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-body text-[14px] font-medium text-on-surface">
                <span>Read about us</span>
                <ArrowForwardIcon className="w-4 h-4" />
              </span>
              </Link>

              <Link
                  href="/contact"
                  className="paper-card-hover rounded-xl p-7 border border-outline-variant flex flex-col justify-between gap-4"
              >
                <div className="flex flex-col gap-2">
                <span className="font-label text-[12px] tracking-[0.06em] uppercase text-on-surface-variant">
                  Get in Touch
                </span>
                  <h2 className="font-headline text-[24px] leading-[30px] font-medium text-on-surface">
                    Contact
                  </h2>
                  <p className="font-body text-[14px] leading-6 text-on-surface-variant">
                    Start a conversation or email our team directly for quotes and support.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-body text-[14px] font-medium text-on-surface">
                <span>Go to contact</span>
                <NorthEastIcon className="w-4 h-4" />
              </span>
              </Link>
            </div>
          </section>
        </main>

        <SiteFooter />
      </div>
  );
}