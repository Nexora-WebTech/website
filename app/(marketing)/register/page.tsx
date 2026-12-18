"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState, type FormEvent } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ArrowForwardIcon } from "../_components/Icons";
import { SiteFooter } from "../_components/SiteFooter";
import { SiteHeader } from "../_components/SiteHeader";

type FieldErrors = Partial<
    Record<
        | "name"
        | "email"
        | "message"
        | "phone"
        | "company"
        | "service"
        | "budget"
        | "timeline"
        | "website",
        string
    >
>;

interface QuoteApiResponse {
    ok?: boolean;
    error?: string;
    fieldErrors?: FieldErrors;
}

const SERVICE_OPTIONS = [
    { id: "website-development", label: "Website Development" },
    { id: "web-applications", label: "Web Applications" },
    { id: "ui-ux-design", label: "UI/UX Design" },
    { id: "e-commerce", label: "E-Commerce" },
] as const;

function normalizeServiceSlug(raw: string | null): string {
    if (!raw) return "";
    const value = raw.toLowerCase().trim();
    if (value === "website-design") return "website-development";
    return value;
}

function formatServiceLabel(slug: string): string {
    const match = SERVICE_OPTIONS.find((item) => item.id === slug);
    if (match) return match.label;
    if (!slug) return "General Enquiry";
    return slug
        .split("-")
        .map((part) => (part ? part[0].toUpperCase() + part.slice(1) : ""))
        .join(" ");
}

function QuoteFormContent() {
    const searchParams = useSearchParams();
    const initialService = normalizeServiceSlug(
        searchParams.get("service") ?? searchParams.get("type")
    );

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [company, setCompany] = useState("");
    const [service, setService] = useState(initialService);
    const [budget, setBudget] = useState("");
    const [timeline, setTimeline] = useState("");
    const [message, setMessage] = useState("");
    const [website, setWebsite] = useState(""); // Spam trap — leave empty

    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [formError, setFormError] = useState<string | null>(null);
    const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

    const clearFieldError = (field: keyof FieldErrors) => {
        if (!fieldErrors[field]) return;
        setFieldErrors((prev) => {
            const next = { ...prev };
            delete next[field];
            return next;
        });
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setFormError(null);
        setFieldErrors({});
        setSubmitting(true);

        try {
            const res = await fetch("/api/quote", {
                method: "POST",
                headers: { "content-type": "application/json" },
                body: JSON.stringify({
                    name,
                    email,
                    message,
                    phone,
                    company,
                    service,
                    budget,
                    timeline,
                    website,
                }),
            });

            const data = (await res.json().catch(() => ({}))) as QuoteApiResponse;

            if (res.status === 200 && data.ok) {
                setSubmitted(true);
                return;
            }

            if (res.status === 400) {
                setFieldErrors(data.fieldErrors ?? {});
                setFormError(data.error ?? "Please check the highlighted fields.");
                return;
            }

            if (res.status === 429) {
                setFormError(
                    data.error ?? "Too many requests from your connection. Please wait a few minutes and try again."
                );
                return;
            }

            setFormError(data.error ?? "Something went wrong while sending your request.");
        } catch {
            setFormError("Network error. Please check your connection and try again.");
        } finally {
            setSubmitting(false);
        }
    };

    const serviceDisplay = formatServiceLabel(service);

    return (
        <section className="w-full max-w-[1240px] mx-auto px-4 md:px-8 py-14">
            <div className="max-w-2xl mx-auto paper-card rounded-xl p-7 sm:p-9 flex flex-col gap-6 animate-fade-up">
                <div className="border-b border-outline-variant pb-4 flex items-start justify-between gap-4">
                    <div className="flex flex-col gap-1.5">
                        <p className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
                            Type of Design: {serviceDisplay}
                        </p>
                        <h1 className="font-display text-[32px] leading-[38px] font-medium text-on-surface">
                            Request Quote
                        </h1>
                        <p className="font-body text-[14px] leading-5 text-on-surface-variant">
                            No account needed. Once we take on your project, portal access is granted separately.
                        </p>
                    </div>
                    <ThemeToggle />
                </div>

                {submitted ? (
                    <div className="flex flex-col gap-4 py-2">
            <span className="inline-flex w-fit px-3 py-1 rounded-full bg-sage-green text-on-sage-green border border-outline-variant font-label text-[11px] uppercase">
              Received
            </span>
                        <h2 className="font-headline text-[24px] leading-[30px] font-medium text-on-surface">
                            Thanks, we&apos;ll be in touch.
                        </h2>
                        <p className="font-body text-[15px] leading-6 text-on-surface-variant">
                            Your enquiry for <strong className="text-on-surface">{serviceDisplay}</strong> has been logged for review.
                        </p>
                        <button
                            type="button"
                            onClick={() => {
                                setSubmitted(false);
                                setName("");
                                setEmail("");
                                setPhone("");
                                setCompany("");
                                setBudget("");
                                setTimeline("");
                                setMessage("");
                                setWebsite("");
                                setFieldErrors({});
                                setFormError(null);
                            }}
                            className="w-fit px-5 py-2.5 rounded-full border border-outline-variant bg-surface font-body text-[14px] text-on-surface hover:bg-surface-container transition-colors"
                        >
                            Send another enquiry
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
                        {/* Spam trap: visually hidden, not type="hidden", tabIndex={-1} */}
                        <div
                            aria-hidden="true"
                            className="sr-only"
                        >
                            <label htmlFor="quote-website">Website</label>
                            <input
                                id="quote-website"
                                name="website"
                                type="text"
                                tabIndex={-1}
                                autoComplete="off"
                                value={website}
                                onChange={(e) => setWebsite(e.target.value)}
                            />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1.5">
                                <label
                                    htmlFor="quote-name"
                                    className="font-label text-[12px] uppercase text-on-surface-variant"
                                >
                                    Name *
                                </label>
                                <input
                                    id="quote-name"
                                    name="name"
                                    type="text"
                                    required
                                    value={name}
                                    onChange={(e) => {
                                        setName(e.target.value);
                                        clearFieldError("name");
                                    }}
                                    placeholder="Your name"
                                    aria-invalid={Boolean(fieldErrors.name)}
                                    className="rounded-md border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-[14px] text-on-surface focus:outline-none focus:ring-2 focus:ring-ink"
                                />
                                {fieldErrors.name && (
                                    <span className="font-body text-[12px] text-on-surface">
                    {fieldErrors.name}
                  </span>
                                )}
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label
                                    htmlFor="quote-email"
                                    className="font-label text-[12px] uppercase text-on-surface-variant"
                                >
                                    Email *
                                </label>
                                <input
                                    id="quote-email"
                                    name="email"
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => {
                                        setEmail(e.target.value);
                                        clearFieldError("email");
                                    }}
                                    placeholder="you@company.com"
                                    aria-invalid={Boolean(fieldErrors.email)}
                                    className="rounded-md border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-[14px] text-on-surface focus:outline-none focus:ring-2 focus:ring-ink"
                                />
                                {fieldErrors.email && (
                                    <span className="font-body text-[12px] text-on-surface">
                    {fieldErrors.email}
                  </span>
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1.5">
                                <label
                                    htmlFor="quote-phone"
                                    className="font-label text-[12px] uppercase text-on-surface-variant"
                                >
                                    Phone
                                </label>
                                <input
                                    id="quote-phone"
                                    name="phone"
                                    type="tel"
                                    value={phone}
                                    onChange={(e) => {
                                        setPhone(e.target.value);
                                        clearFieldError("phone");
                                    }}
                                    placeholder="Optional"
                                    aria-invalid={Boolean(fieldErrors.phone)}
                                    className="rounded-md border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-[14px] text-on-surface focus:outline-none focus:ring-2 focus:ring-ink"
                                />
                                {fieldErrors.phone && (
                                    <span className="font-body text-[12px] text-on-surface">
                    {fieldErrors.phone}
                  </span>
                                )}
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label
                                    htmlFor="quote-company"
                                    className="font-label text-[12px] uppercase text-on-surface-variant"
                                >
                                    Company
                                </label>
                                <input
                                    id="quote-company"
                                    name="company"
                                    type="text"
                                    value={company}
                                    onChange={(e) => {
                                        setCompany(e.target.value);
                                        clearFieldError("company");
                                    }}
                                    placeholder="Optional"
                                    aria-invalid={Boolean(fieldErrors.company)}
                                    className="rounded-md border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-[14px] text-on-surface focus:outline-none focus:ring-2 focus:ring-ink"
                                />
                                {fieldErrors.company && (
                                    <span className="font-body text-[12px] text-on-surface">
                    {fieldErrors.company}
                  </span>
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <div className="flex flex-col gap-1.5">
                                <label
                                    htmlFor="quote-service"
                                    className="font-label text-[12px] uppercase text-on-surface-variant"
                                >
                                    Service
                                </label>
                                <select
                                    id="quote-service"
                                    name="service"
                                    value={service}
                                    onChange={(e) => {
                                        setService(e.target.value);
                                        clearFieldError("service");
                                    }}
                                    aria-invalid={Boolean(fieldErrors.service)}
                                    className="rounded-md border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-[14px] text-on-surface focus:outline-none focus:ring-2 focus:ring-ink"
                                >
                                    <option value="">Select package</option>
                                    {SERVICE_OPTIONS.map((opt) => (
                                        <option key={opt.id} value={opt.id}>
                                            {opt.label}
                                        </option>
                                    ))}
                                </select>
                                {fieldErrors.service && (
                                    <span className="font-body text-[12px] text-on-surface">
                    {fieldErrors.service}
                  </span>
                                )}
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label
                                    htmlFor="quote-budget"
                                    className="font-label text-[12px] uppercase text-on-surface-variant"
                                >
                                    Budget
                                </label>
                                <input
                                    id="quote-budget"
                                    name="budget"
                                    type="text"
                                    value={budget}
                                    onChange={(e) => {
                                        setBudget(e.target.value);
                                        clearFieldError("budget");
                                    }}
                                    placeholder="e.g. $150 – $300"
                                    aria-invalid={Boolean(fieldErrors.budget)}
                                    className="rounded-md border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-[14px] text-on-surface focus:outline-none focus:ring-2 focus:ring-ink"
                                />
                                {fieldErrors.budget && (
                                    <span className="font-body text-[12px] text-on-surface">
                    {fieldErrors.budget}
                  </span>
                                )}
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label
                                    htmlFor="quote-timeline"
                                    className="font-label text-[12px] uppercase text-on-surface-variant"
                                >
                                    Timeline
                                </label>
                                <input
                                    id="quote-timeline"
                                    name="timeline"
                                    type="text"
                                    value={timeline}
                                    onChange={(e) => {
                                        setTimeline(e.target.value);
                                        clearFieldError("timeline");
                                    }}
                                    placeholder="e.g. 2–3 weeks"
                                    aria-invalid={Boolean(fieldErrors.timeline)}
                                    className="rounded-md border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-[14px] text-on-surface focus:outline-none focus:ring-2 focus:ring-ink"
                                />
                                {fieldErrors.timeline && (
                                    <span className="font-body text-[12px] text-on-surface">
                    {fieldErrors.timeline}
                  </span>
                                )}
                            </div>
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label
                                htmlFor="quote-message"
                                className="font-label text-[12px] uppercase text-on-surface-variant"
                            >
                                What do you need? *
                            </label>
                            <textarea
                                id="quote-message"
                                name="message"
                                rows={4}
                                required
                                minLength={10}
                                value={message}
                                onChange={(e) => {
                                    setMessage(e.target.value);
                                    clearFieldError("message");
                                }}
                                placeholder="Describe the problem or what you want to build (at least 10 characters)..."
                                aria-invalid={Boolean(fieldErrors.message)}
                                className="rounded-md border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-[14px] text-on-surface focus:outline-none focus:ring-2 focus:ring-ink"
                            />
                            {fieldErrors.message && (
                                <span className="font-body text-[12px] text-on-surface">
                  {fieldErrors.message}
                </span>
                            )}
                        </div>

                        {formError && (
                            <p
                                role="alert"
                                className="rounded-md border border-outline-variant bg-soft-peach text-on-soft-peach px-3.5 py-2.5 font-body text-[13px]"
                            >
                                {formError}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={submitting}
                            className="mt-1 inline-flex w-full items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-body text-[14px] font-semibold transition-transform duration-200 hover:-translate-y-0.5 disabled:opacity-60"
                        >
                            <span>{submitting ? "Sending..." : "Request Quote"}</span>
                            <ArrowForwardIcon className="w-4 h-4" />
                        </button>
                    </form>
                )}
            </div>
        </section>
    );
}

export default function RegisterPage() {
    return (
        <div className="paper-grain min-h-screen flex flex-col bg-surface text-on-surface">
            <SiteHeader />
            <main className="flex-1 flex items-center">
                <Suspense fallback={null}>
                    <QuoteFormContent />
                </Suspense>
            </main>
            <SiteFooter />
        </div>
    );
}