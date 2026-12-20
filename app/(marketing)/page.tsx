import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ChatCta } from "./_components/ChatCta";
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
                      href="/#contact"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-body text-[14px] leading-5 font-semibold border border-primary transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <span>Start a Project</span>
                    <NorthEastIcon className="w-4 h-4" />
                  </Link>
                  <Link
                      href="/pricing"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-surface-container-low text-on-surface font-body text-[14px] leading-5 font-medium border border-outline-variant hover:bg-surface-container transition-colors duration-200"
                  >
                    <span>See Pricing</span>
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

          {/* Our Work */}
          <section id="work" className="max-w-[1240px] mx-auto px-4 md:px-8 py-14 border-t border-outline-variant">
            <div className="mb-8">
              <h2 className="font-headline text-[30px] leading-[36px] font-medium text-on-surface">
                Our Work
              </h2>
              <p className="font-body text-[16px] leading-6 text-on-surface-variant mt-1">
                Projects by our team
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
                        <h3 className="font-title text-[18px] leading-6 font-semibold text-on-surface">
                          {item.title}
                        </h3>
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

          {/* About */}
          <section id="about" className="max-w-[1240px] mx-auto px-4 md:px-8 py-14 border-t border-outline-variant">
            <div className="mb-8">
            <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
              05 / About
            </span>
              <h2 className="font-headline text-[30px] leading-[36px] font-medium text-on-surface mt-1">
                How we approach every build
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {PILLARS.map((pillar) => (
                  <div key={pillar.title} className="paper-card rounded-lg p-6 flex flex-col gap-3">
                <span className="w-9 h-9 rounded-full bg-surface-container border border-outline-variant flex items-center justify-center">
                  {pillar.icon}
                </span>
                    <h3 className="font-title text-[17px] leading-6 font-semibold text-on-surface">
                      {pillar.title}
                    </h3>
                    <p className="font-body text-[14px] leading-6 text-on-surface-variant">
                      {pillar.description}
                    </p>
                  </div>
              ))}
            </div>
          </section>

          {/* Contact */}
          <section id="contact" className="max-w-[1240px] mx-auto px-4 md:px-8 py-14 border-t border-outline-variant">
            <div className="paper-card rounded-xl p-7 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex flex-col gap-2 max-w-xl">
              <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
                06 / Contact
              </span>
                <h2 className="font-headline text-[30px] leading-[36px] font-medium text-on-surface">
                  Ready to talk through your project?
                </h2>
                <p className="font-body text-[15px] leading-6 text-on-surface-variant">
                  Reach out at nexorawebtechsupport@gmail.com or open the chat helper to share what you have in mind.
                </p>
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
