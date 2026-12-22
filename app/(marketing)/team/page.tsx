import type { Metadata } from "next";
import Link from "next/link";
import { NorthEastIcon } from "../_components/Icons";
import { SiteFooter } from "../_components/SiteFooter";
import { SiteHeader } from "../_components/SiteHeader";

export const metadata: Metadata = {
  title: "Our Team — Nexora WebTech",
  description:
      "Meet the builders, designers, and engineers behind Nexora WebTech.",
};

interface TeamMember {
  name: string;
  initials: string;
  role: string;
  location: string;
  bio: string;
  highlights: string[];
  accentClass: string;
  badgeClass: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Niraj Gundecha",
    initials: "NG",
    role: "Founder & CEO · Technology & Product Development",
    location: "Ratnagiri, India",
    bio: "An inventor and author passionate about building ideas into reality. With a background in robotics, electronics, PCB design, 3D CAD, and embedded systems, he brings a hands-on approach to technology. At Nexora WebTech, he leads the overall vision, manages the team, oversees projects, and drives business growth.",
    highlights: [
      "Business Strategy",
      "Team Leadership",
      "Project Management",
      "Client Relations",
      "Operations & Growth",
    ],
    accentClass: "bg-soft-lavender text-on-soft-lavender",
    badgeClass: "bg-surface-container-low text-on-surface",
  },
  {
    name: "Sabhya Aggarwal",
    initials: "SA",
    role: "UI/UX Designer · Backend & Server Infrastructure",
    location: "Delhi, India",
    bio: "A builder at heart who designs custom circuit boards, mechanical keyboards, and software for the joy of making things work. At Nexora, he shapes the studio's visual interfaces while running the technical backbone—hosting, databases, deployments, and the client portal. Outside the studio, he is the #2 contributor to PancakeSlicer, an open-source browser-based 3D printing slicer.",
    highlights: ["UI/UX Design", "Backend & Databases", "Hosting & Deploys", "Client Portal"],
    accentClass: "bg-powder-blue text-on-powder-blue",
    badgeClass: "bg-surface-container-low text-on-surface",
  },
  {
    name: "Madhav Aanand",
    initials: "MA",
    role: "Frontend Developer",
    location: "Muzaffarpur, India",
    bio: "A 9th-grade builder with a solid foundation in C, HTML, CSS, and Vanilla JavaScript, along with growing experience in SQL, React, and Next.js. At Nexora, he focuses on crafting responsive, clean interfaces and reliable frontend logic. Outside the studio, he has shipped projects like the AI-powered reasoning app ULTRON and co-created Post Bounce, a first-prize winner at Hack Club Haven Muzaffarpur.",
    highlights: ["Frontend Development", "HTML, CSS & JS", "C & SQL", "React & Next.js"],
    accentClass: "bg-sage-green text-on-sage-green",
    badgeClass: "bg-surface-container-low text-on-surface",
  },
  {
    name: "Andrei Dumitru",
    initials: "AD",
    role: "Backend Developer",
    location: "Bucharest, Romania",
    bio: "Focused on backend engineering and full-stack architecture, Andrei builds reliable APIs, data models, and server-side workflows using Python, React, and Next.js. Beyond Nexora, he serves as a Hack Club Trusted Organizer and Lead Organizer of Haven Bucharest, helping young builders ship real projects.",
    highlights: ["Backend Engineering", "Python & Next.js", "Database Management", "Full-Stack"],
    accentClass: "bg-soft-peach text-on-soft-peach",
    badgeClass: "bg-surface-container-low text-on-surface",
  },
  {
    name: "Nguyen Ngo",
    initials: "NN",
    role: "Customer Support Manager",
    location: "California, USA",
    bio: "A student who balances Hack Club projects with competitive swimming and running. Since picking up Python in 2025—alongside HTML, JavaScript, LO--, and CSS—he brings clear, attentive communication to client support.",
    highlights: ["Customer Support", "Client Communication", "HTML & CSS", "JavaScript"],
    accentClass: "bg-soft-lavender text-on-soft-lavender",
    badgeClass: "bg-surface-container-low text-on-surface",
  },
];

export default function TeamPage() {
  return (
      <div className="min-h-screen flex flex-col paper-grain">
        <SiteHeader />

        <main className="flex-1">
          {/* HERO / INTRO */}
          <section className="max-w-[1240px] mx-auto px-4 md:px-8 pt-10 pb-12 md:pt-16 md:pb-16">
            <div className="flex flex-col gap-4 max-w-2xl animate-fade-up">
            <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
              Our Team · Nexora WebTech
            </span>
              <h1 className="font-display text-[36px] leading-[40px] md:text-[56px] md:leading-[60px] font-medium tracking-[-0.02em] text-on-surface text-balance">
                The people behind the <em className="italic font-normal">craft.</em>
              </h1>
              <p className="font-body text-[18px] leading-7 text-on-surface-variant text-pretty">
                Nexora is a compact, hands-on studio of designers, backend engineers, and frontend
                builders collaborating directly with clients from first conversation to launch.
              </p>
            </div>
          </section>

          {/* TEAM GRID */}
          <section
              aria-label="Our Team"
              className="border-t border-outline-variant bg-surface-container-low"
          >
            <div className="max-w-[1240px] mx-auto px-4 md:px-8 py-12 md:py-20">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                {TEAM_MEMBERS.map((member, idx) => (
                    <article
                        key={member.name}
                        className={`h-full ${member.accentClass} border border-outline-variant rounded-[24px] p-8 shadow-[0_4px_16px_rgba(41,43,50,0.05)] flex flex-col justify-between gap-6 paper-card-hover animate-fade-up stagger-${(idx % 4) + 1}`}
                    >
                      <div className="flex flex-col gap-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-center gap-3.5">
                            <div className="w-12 h-12 rounded-full bg-surface-container-low text-on-surface border border-outline-variant flex items-center justify-center font-title text-[16px] font-semibold shrink-0">
                              {member.initials}
                            </div>
                            <div>
                              <h2 className="font-headline text-[28px] leading-[32px] font-medium">
                                {member.name}
                              </h2>
                              <p className="font-label text-[12px] leading-4 tracking-[0.04em] opacity-80 mt-0.5">
                                {member.location}
                              </p>
                            </div>
                          </div>
                        </div>

                        <p className="font-title text-[15px] leading-5 font-semibold">
                          {member.role}
                        </p>

                        <p className="font-body text-[16px] leading-6 text-pretty opacity-90">
                          {member.bio}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-outline-variant flex flex-wrap gap-1.5">
                        {member.highlights.map((item) => (
                            <span
                                key={item}
                                className={`px-3 py-1 rounded-full ${member.badgeClass} border border-outline-variant font-label text-[12px] leading-4`}
                            >
                        {item}
                      </span>
                        ))}
                      </div>
                    </article>
                ))}
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="border-t border-outline-variant">
            <div className="max-w-[1240px] mx-auto px-4 md:px-8 py-12 md:py-16">
              <div className="bg-surface-container-low border border-outline-variant rounded-[28px] p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex flex-col gap-1.5 max-w-xl">
                <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
                  Work With Us
                </span>
                  <h2 className="font-headline text-[28px] leading-[34px] font-medium text-on-surface">
                    Have an idea worth building?
                  </h2>
                  <p className="font-body text-[16px] leading-6 text-on-surface-variant">
                    Tell us what you are planning and we will connect you directly with the team.
                  </p>
                </div>
                <Link
                    href="/register"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-body text-[14px] leading-5 font-semibold border border-primary transition-transform duration-200 hover:-translate-y-0.5 shrink-0"
                >
                  <span>Start a Project</span>
                  <NorthEastIcon className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </section>
        </main>

        <SiteFooter />
      </div>
  );
}