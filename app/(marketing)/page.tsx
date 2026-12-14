import type { ReactNode } from "react";
import { HeroArtwork } from "./_components/HeroArtwork";
import {
  ArrowForwardIcon,
  DrawIcon,
  ForumIcon,
  JoinInnerIcon,
  NorthEastIcon,
  ShoppingBagIcon,
  SouthIcon,
  SpeedIcon,
  TerminalIcon,
  TuneIcon,
  WebIcon,
} from "./_components/Icons";
import { ProcessTimeline } from "./_components/ProcessTimeline";
import { SiteFooter } from "./_components/SiteFooter";
import { SiteHeader } from "./_components/SiteHeader";
import { KansoPreview, PortalPreview } from "./_components/WorkPreviews";

interface ServiceCardItem {
  eyebrow: string;
  title: string;
  description: string;
  tags: string[];
  startingPrice: string;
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
    startingPrice: "From $49 · Explore service",
    ariaLabel: "Explore Website Development pricing",
    surfaceClass: "bg-soft-lavender text-on-soft-lavender",
    textClass: "text-on-soft-lavender",
    icon: <WebIcon className="w-5 h-5 text-on-surface" />,
  },
  {
    eyebrow: "02 / Web Applications",
    title: "Web Application Development",
    description:
      "Interactive web-based software engineered with custom features, role-based dashboards, and clean data handling.",
    tags: ["Dashboards", "Client portals", "Custom platforms"],
    startingPrice: "From $149 · Explore service",
    ariaLabel: "Explore Web Application Development pricing",
    surfaceClass: "bg-powder-blue text-on-powder-blue",
    textClass: "text-on-powder-blue",
    icon: <TerminalIcon className="w-5 h-5 text-on-surface" />,
  },
  {
    eyebrow: "03 / UI/UX Design",
    title: "UI/UX Design",
    description:
      "Thoughtful user interfaces and user experiences that make digital products intuitive, accessible, and distinct.",
    tags: ["Wireframes", "Prototypes", "Design systems"],
    startingPrice: "From $29 · Explore service",
    ariaLabel: "Explore UI/UX Design pricing",
    surfaceClass: "bg-soft-peach text-on-soft-peach",
    textClass: "text-on-soft-peach",
    icon: <DrawIcon className="w-5 h-5 text-on-surface" />,
  },
  {
    eyebrow: "04 / E-commerce",
    title: "E-commerce Development",
    description:
      "Online stores that help businesses present products beautifully, manage inventory, and convert orders smoothly.",
    tags: ["Product catalogues", "Shopping carts", "Checkout"],
    startingPrice: "From $99 · Explore service",
    ariaLabel: "Explore E-commerce Development pricing",
    surfaceClass: "bg-sage-green text-on-sage-green",
    textClass: "text-on-sage-green",
    icon: <ShoppingBagIcon className="w-5 h-5 text-on-surface" />,
  },
];

const PILLARS = [
  { num: "01", text: "Design with purpose." },
  { num: "02", text: "Build with precision." },
  { num: "03", text: "Think beyond today." },
  { num: "04", text: "Create what's next." },
];

const PRICING_PREVIEW = [
  {
    category: "Website Development",
    minPrice: "$49",
    rangeTail: " – $199+",
    note: "Starter, Professional, and Enterprise tiers.",
  },
  {
    category: "Web Applications",
    minPrice: "$149",
    rangeTail: " – $599+",
    note: "Custom dashboards, portals, and APIs.",
  },
  {
    category: "UI/UX Design",
    minPrice: "$29",
    rangeTail: " – $129+",
    note: "Wireframes, prototypes, and design systems.",
  },
  {
    category: "E-commerce",
    minPrice: "$99",
    rangeTail: " – $399+",
    note: "Catalogues, carts, and secure checkout.",
  },
];

const STRENGTHS = [
  {
    title: "Design and development together",
    description:
      "Designers and engineers collaborate from day one so the shipped product matches the vision.",
    icon: <JoinInnerIcon className="w-[22px] h-[22px] text-on-surface" />,
  },
  {
    title: "Clear communication",
    description:
      "Plain-spoken updates, agreed milestones, and direct access to the people building your work.",
    icon: <ForumIcon className="w-[22px] h-[22px] text-on-surface" />,
  },
  {
    title: "Built around your requirements",
    description:
      "Every layout, feature, and tech choice is shaped around your actual business goals.",
    icon: <TuneIcon className="w-[22px] h-[22px] text-on-surface" />,
  },
  {
    title: "Usability, performance & longevity",
    description:
      "Accessible markup, fast load times, and clean architecture designed for long-term improvements.",
    icon: <SpeedIcon className="w-[22px] h-[22px] text-on-surface" />,
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col paper-grain">
      <SiteHeader />

      <main className="flex-1">
        {/* A. HERO SECTION */}
        <section
          id="home"
          className="max-w-[1240px] mx-auto px-4 md:px-8 pt-8 pb-12 md:pt-12 md:pb-20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: Editorial Headline & Actions */}
            <div className="lg:col-span-7 flex flex-col items-start gap-6">
              <div className="flex flex-wrap items-center gap-4">
                <span className="font-label text-[12px] leading-4 tracking-[0.06em] font-medium uppercase text-on-surface-variant">
                  NEXORA WEBTECH · DIGITAL STUDIO / 01
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-sage-green text-on-sage-green border border-outline-variant font-label text-[12px] leading-4 tracking-[0.05em] font-medium">
                  <span>DESIGN · DEVELOPMENT · TECHNOLOGY</span>
                </span>
              </div>

              <h1 className="font-display text-[36px] leading-[40px] md:text-[64px] md:leading-[68px] font-medium tracking-[-0.02em] text-on-surface text-balance">
                Ideas deserve to become something{" "}
                <em className="italic font-normal">extraordinary.</em>
              </h1>

              <p className="font-body text-[18px] leading-7 text-on-surface-variant max-w-prose text-pretty">
                We design and develop thoughtful digital experiences, powerful websites and
                technology that help businesses move forward.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-primary text-on-primary font-body text-[14px] leading-5 font-semibold border border-primary transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                >
                  <span>Start a project</span>
                  <NorthEastIcon className="w-[18px] h-[18px]" />
                </a>

                <a
                  href="#work"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-surface-container-low text-on-surface font-body text-[14px] leading-5 font-semibold border border-outline-variant transition-colors duration-200 hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                >
                  <span>Explore our work</span>
                </a>
              </div>
            </div>

            {/* Right Column: Layered Paper Studio Composition */}
            <HeroArtwork />
          </div>

          {/* Editorial Pillars Strip + Scroll Indicator */}
          <div className="mt-12 pt-6 border-t border-outline-variant grid grid-cols-2 lg:grid-cols-5 gap-6 items-center">
            {PILLARS.map((pillar) => (
              <div key={pillar.num} className="flex flex-col gap-1">
                <span className="font-label text-[12px] leading-4 tracking-[0.06em] text-on-surface-variant">
                  {pillar.num}
                </span>
                <span className="font-body text-[14px] leading-5 font-medium text-on-surface">
                  {pillar.text}
                </span>
              </div>
            ))}
            <div className="col-span-2 lg:col-span-1 flex lg:justify-end">
              <a
                href="#intro"
                className="inline-flex items-center gap-1.5 font-label text-[12px] leading-4 tracking-[0.05em] text-on-surface-variant hover:text-on-surface transition-colors duration-200"
              >
                <span>Scroll to explore</span>
                <SouthIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* B. INTRODUCTION */}
        <section id="intro" className="border-t border-outline-variant bg-surface-container-low">
          <div className="max-w-[1240px] mx-auto px-4 md:px-8 py-12 md:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 flex flex-col gap-2">
                <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
                  02 / Introduction
                </span>
                <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-medium tracking-[-0.01em] text-on-surface text-balance">
                  More than just digital services.
                </h2>
              </div>
              <div className="lg:col-span-7 flex flex-col gap-4">
                <p className="font-body text-[18px] leading-7 text-on-surface text-pretty">
                  Nexora brings design, development, and thoughtful problem-solving together to
                  create useful digital products. Instead of handing off static mockups or generic
                  templates, our studio works as one cohesive team—from early sketches to clean,
                  maintainable production code.
                </p>
                <p className="font-body text-[16px] leading-6 text-on-surface-variant max-w-prose text-pretty">
                  Whether you need a crisp company website, a custom web application, a
                  human-centered interface, or a dependable online store, we focus on clarity,
                  speed, and long-term value.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* C. SERVICES PREVIEW */}
        <section id="services" className="border-t border-outline-variant">
          <div className="max-w-[1240px] mx-auto px-4 md:px-8 py-12 md:py-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
              <div className="flex flex-col gap-2">
                <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
                  03 / Capabilities
                </span>
                <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-medium tracking-[-0.01em] text-on-surface">
                  Four focused disciplines.
                </h2>
              </div>
              <p className="font-body text-[16px] leading-6 text-on-surface-variant max-w-md text-pretty">
                Every project starts with clear scope and transparent starting packages tailored to
                what you are building.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {SERVICES.map((service) => (
                <article
                  key={service.eyebrow}
                  className={`h-full ${service.surfaceClass} border border-outline-variant rounded-[20px] p-8 shadow-[0_4px_16px_rgba(41,43,50,0.05)] flex flex-col justify-between gap-6 transition-transform duration-200 hover:-translate-y-1`}
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-label text-[12px] leading-4 tracking-[0.06em] uppercase ${service.textClass}`}
                      >
                        {service.eyebrow}
                      </span>
                      <div className="w-10 h-10 rounded-full bg-surface-container-low border border-outline-variant flex items-center justify-center">
                        {service.icon}
                      </div>
                    </div>
                    <h3
                      className={`font-headline text-[28px] leading-[34px] font-medium ${service.textClass}`}
                    >
                      {service.title}
                    </h3>
                    <p
                      className={`font-body text-[16px] leading-6 ${service.textClass} text-pretty`}
                    >
                      {service.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface border border-outline-variant font-label text-[12px] leading-4"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <footer className="pt-4 border-t border-outline-variant flex items-center justify-between">
                    <span
                      className={`font-body text-[14px] leading-5 font-semibold ${service.textClass}`}
                    >
                      {service.startingPrice}
                    </span>
                    <a
                      href="#pricing-preview"
                      aria-label={service.ariaLabel}
                      className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-primary text-on-primary transition-transform duration-200 hover:translate-x-0.5"
                    >
                      <ArrowForwardIcon className="w-[18px] h-[18px]" />
                    </a>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* D. SELECTED WORK */}
        <section id="work" className="border-t border-outline-variant bg-surface-container-low">
          <div className="max-w-[1240px] mx-auto px-4 md:px-8 py-12 md:py-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
              <div className="flex flex-col gap-2">
                <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
                  04 / Selected Work
                </span>
                <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-medium tracking-[-0.01em] text-on-surface">
                  Crafted studio builds.
                </h2>
              </div>
              <p className="font-body text-[16px] leading-6 text-on-surface-variant max-w-md text-pretty">
                Studio prototypes and internal platforms demonstrating how we pair editorial design
                with production engineering.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              {/* Project 1 */}
              <article className="h-full bg-surface border border-outline-variant rounded-[20px] p-6 shadow-[0_4px_16px_rgba(41,43,50,0.05)] flex flex-col justify-between gap-6 transition-transform duration-200 hover:-translate-y-1">
                <div className="flex flex-col gap-4">
                  <div className="overflow-hidden rounded-[16px] border border-outline-variant bg-surface-container">
                    <KansoPreview />
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
                      E-commerce · Studio Showcase
                    </span>
                    <span className="px-3 py-1 rounded-full bg-soft-peach text-on-soft-peach border border-outline-variant font-label text-[12px] leading-4">
                      Prototype
                    </span>
                  </div>
                  <header className="flex flex-col gap-1">
                    <h3 className="font-headline text-[28px] leading-[34px] font-medium text-on-surface">
                      Kanso Ceramics Storefront
                    </h3>
                    <p className="font-body text-[16px] leading-6 text-on-surface-variant text-pretty">
                      An editorial online store concept featuring a tactile product catalogue,
                      quick-view variant drawer, and distraction-free checkout flow.
                    </p>
                  </header>
                  <div className="flex flex-wrap gap-1.5">
                    {["Next.js", "Tailwind CSS", "Stripe"].map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface border border-outline-variant font-label text-[12px] leading-4"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <footer className="pt-4 border-t border-outline-variant flex items-center justify-between">
                  <span className="font-body text-[14px] leading-5 text-on-surface-variant">
                    Design &amp; Full-Stack Build
                  </span>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-on-primary font-body text-[14px] leading-5 font-semibold transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <span>View Project</span>
                    <NorthEastIcon className="w-4 h-4" />
                  </a>
                </footer>
              </article>

              {/* Project 2 */}
              <article className="h-full bg-surface border border-outline-variant rounded-[20px] p-6 shadow-[0_4px_16px_rgba(41,43,50,0.05)] flex flex-col justify-between gap-6 transition-transform duration-200 hover:-translate-y-1">
                <div className="flex flex-col gap-4">
                  <div className="overflow-hidden rounded-[16px] border border-outline-variant bg-surface-container">
                    <PortalPreview />
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
                      Web Application · Internal Platform
                    </span>
                    <span className="px-3 py-1 rounded-full bg-powder-blue text-on-powder-blue border border-outline-variant font-label text-[12px] leading-4">
                      In-House
                    </span>
                  </div>
                  <header className="flex flex-col gap-1">
                    <h3 className="font-headline text-[28px] leading-[34px] font-medium text-on-surface">
                      Nexora Client &amp; Milestone Portal
                    </h3>
                    <p className="font-body text-[16px] leading-6 text-on-surface-variant text-pretty">
                      A structured workspace for tracking project stages from Discovery to Launch,
                      sharing approved deliverables, and managing client feedback.
                    </p>
                  </header>
                  <div className="flex flex-wrap gap-1.5">
                    {["React", "PostgreSQL", "TypeScript"].map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface border border-outline-variant font-label text-[12px] leading-4"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <footer className="pt-4 border-t border-outline-variant flex items-center justify-between">
                  <span className="font-body text-[14px] leading-5 text-on-surface-variant">
                    Product Architecture &amp; UI
                  </span>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-on-primary font-body text-[14px] leading-5 font-semibold transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <span>View Project</span>
                    <NorthEastIcon className="w-4 h-4" />
                  </a>
                </footer>
              </article>
            </div>
          </div>
        </section>

        {/* E. HOW WE WORK */}
        <section id="process" className="border-t border-outline-variant">
          <div className="max-w-[1240px] mx-auto px-4 md:px-8 py-12 md:py-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
              <div className="flex flex-col gap-2">
                <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
                  05 / How We Work
                </span>
                <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-medium tracking-[-0.01em] text-on-surface">
                  A clear, six-stage rhythm.
                </h2>
              </div>
              <p className="font-body text-[16px] leading-6 text-on-surface-variant max-w-md text-pretty">
                Select any stage below to see what happens and what we need from you.
              </p>
            </div>

            <ProcessTimeline />
          </div>
        </section>

        {/* F. TRANSPARENT PRICING PREVIEW */}
        <section
          id="pricing-preview"
          className="border-t border-outline-variant bg-surface-container-low"
        >
          <div className="max-w-[1240px] mx-auto px-4 md:px-8 py-12 md:py-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
              <div className="flex flex-col gap-2">
                <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
                  06 / Transparent Pricing
                </span>
                <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-medium tracking-[-0.01em] text-on-surface">
                  Starting packages, no guesswork.
                </h2>
              </div>
              <p className="font-body text-[14px] leading-5 text-on-surface-variant max-w-md text-pretty">
                Final quotes depend on scope. Domain, hosting, and third-party services are always
                separated clearly.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
              {PRICING_PREVIEW.map((item) => (
                <div
                  key={item.category}
                  className="bg-surface border border-outline-variant rounded-[20px] p-6 flex flex-col justify-between gap-4"
                >
                  <div className="flex flex-col gap-1">
                    <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
                      {item.category}
                    </span>
                    <p className="font-display text-[36px] leading-[42px] font-medium text-on-surface tabular-nums">
                      {item.minPrice}
                      <span className="font-body text-[14px] leading-5 text-on-surface-variant">
                        {item.rangeTail}
                      </span>
                    </p>
                    <p className="font-body text-[14px] leading-5 text-on-surface-variant">
                      {item.note}
                    </p>
                  </div>
                  <a
                    href="#contact"
                    className="font-body text-[14px] leading-5 font-semibold text-on-surface inline-flex items-center gap-1 hover:underline"
                  >
                    <span>Request quote</span>
                    <ArrowForwardIcon className="w-4 h-4" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* G. WHY NEXORA */}
        <section id="about" className="border-t border-outline-variant">
          <div className="max-w-[1240px] mx-auto px-4 md:px-8 py-12 md:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4 flex flex-col gap-2">
                <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
                  07 / Why Nexora
                </span>
                <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-medium tracking-[-0.01em] text-on-surface text-balance">
                  Built on trust and craft.
                </h2>
                <p className="font-body text-[16px] leading-6 text-on-surface-variant text-pretty">
                  No inflated promises or hand-offs—just steady collaboration from first
                  conversation to post-launch care.
                </p>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {STRENGTHS.map((strength) => (
                  <div
                    key={strength.title}
                    className="p-6 rounded-[20px] bg-surface-container-low border border-outline-variant flex flex-col gap-1.5"
                  >
                    {strength.icon}
                    <h3 className="font-title text-[18px] leading-6 font-semibold text-on-surface mt-1">
                      {strength.title}
                    </h3>
                    <p className="font-body text-[14px] leading-5 text-on-surface-variant">
                      {strength.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* H. FINAL CALL TO ACTION */}
        <section id="contact" className="border-t border-outline-variant bg-surface-container-low">
          <div className="max-w-[1240px] mx-auto px-4 md:px-8 py-12 md:py-20">
            <div className="bg-soft-lavender text-on-soft-lavender border border-outline-variant rounded-[28px] p-8 md:p-12 shadow-[0_8px_28px_rgba(41,43,50,0.06)] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="flex flex-col gap-2 max-w-xl">
                <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-soft-lavender">
                  Start a Project
                </span>
                <h2 className="font-display text-[30px] leading-[34px] md:text-[48px] md:leading-[54px] font-medium tracking-[-0.015em] text-on-soft-lavender text-balance">
                  Have an idea worth building?
                </h2>
                <p className="font-body text-[18px] leading-7 text-on-soft-lavender text-pretty">
                  Share your goals, timeline, and rough budget—we will respond with a clear, honest
                  plan for moving forward.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="mailto:hello@nexorawebtech.com"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-primary text-on-primary font-body text-[14px] leading-5 font-semibold border border-primary transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-soft-lavender"
                >
                  <span>Let&apos;s make it happen</span>
                  <NorthEastIcon className="w-[18px] h-[18px]" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
