"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowForwardIcon, NorthEastIcon } from "../_components/Icons";
import { SiteFooter } from "../_components/SiteFooter";
import { SiteHeader } from "../_components/SiteHeader";

type AuthMode = "signup" | "login";

interface SavedProfile {
    name: string;
    email: string;
    role: string;
    field: string;
    goalNote?: string;
}

const ROLE_OPTIONS = [
    {
        id: "founder",
        title: "Founder / Business Owner",
        detail: "Running a company, startup, or independent brand.",
        tint: "bg-soft-lavender text-on-soft-lavender",
    },
    {
        id: "product-manager",
        title: "Product / Project Manager",
        detail: "Planning roadmaps, launches, and team delivery.",
        tint: "bg-powder-blue text-on-powder-blue",
    },
    {
        id: "developer",
        title: "Developer / Engineer",
        detail: "Building web apps, APIs, or technical systems.",
        tint: "bg-sage-green text-on-sage-green",
    },
    {
        id: "designer",
        title: "Designer / Creative",
        detail: "Crafting interfaces, visuals, or brand identity.",
        tint: "bg-soft-peach text-on-soft-peach",
    },
    {
        id: "marketing",
        title: "Marketing / Operations",
        detail: "Growing traffic, campaigns, or client workflows.",
        tint: "bg-soft-lavender text-on-soft-lavender",
    },
    {
        id: "other",
        title: "Student / Exploring",
        detail: "Learning, researching, or planning a future project.",
        tint: "bg-powder-blue text-on-powder-blue",
    },
] as const;

const FIELD_OPTIONS = [
    "SaaS & Software",
    "E-Commerce & Retail",
    "Agency & Consulting",
    "Education & EdTech",
    "Finance & Operations",
    "Media & Content",
    "Healthcare & Wellness",
    "Other",
] as const;

const STORAGE_KEY = "nexora_auth_profile";

export default function AuthPage() {
    const [mode, setMode] = useState<AuthMode>("signup");

    // Login state
    const [loginEmail, setLoginEmail] = useState("");
    const [loginPassword, setLoginPassword] = useState("");

    // Multi-step Signup state
    const [step, setStep] = useState<1 | 2 | 3>(1);
    const [fullName, setFullName] = useState("");
    const [signupEmail, setSignupEmail] = useState("");
    const [signupPassword, setSignupPassword] = useState("");
    const [role, setRole] = useState<string>("");
    const [field, setField] = useState<string>("");
    const [goalNote, setGoalNote] = useState("");

    // Feedback state
    const [error, setError] = useState<string | null>(null);
    const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

    const switchMode = (nextMode: AuthMode) => {
        setMode(nextMode);
        setStep(1);
        setError(null);
        setSubmittedMessage(null);
    };

    const handleNextStep = () => {
        setError(null);
        if (step === 1) {
            if (!fullName.trim()) {
                setError("Please enter your name.");
                return;
            }
            if (!signupEmail.trim() || !signupEmail.includes("@")) {
                setError("Please enter a valid email address.");
                return;
            }
            if (signupPassword.length < 6) {
                setError("Please choose a password with at least 6 characters.");
                return;
            }
            setStep(2);
        } else if (step === 2) {
            if (!role) {
                setError("Please select the option that best describes your role.");
                return;
            }
            setStep(3);
        }
    };

    const handleSignupSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError(null);

        if (!field) {
            setError("Please pick the field you work in.");
            return;
        }

        const profile: SavedProfile = {
            name: fullName.trim(),
            email: signupEmail.trim(),
            role,
            field,
            goalNote: goalNote.trim() || undefined,
        };

        // Lightweight frontend persistence; swap for a real POST /api/auth/signup call when ready
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
        } catch {
            // Ignore storage quota/privacy errors on client
        }

        setSubmittedMessage(
            `Profile saved for ${profile.name} (${profile.role} · ${profile.field}). Ready to connect your backend auth endpoint.`
        );
    };

    const handleLoginSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError(null);

        if (!loginEmail.trim() || !loginPassword) {
            setError("Please enter both your email and password.");
            return;
        }

        // Lightweight frontend check; swap for a real POST /api/auth/login call when ready
        let matchedName: string | null = null;
        try {
            const raw = window.localStorage.getItem(STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw) as SavedProfile;
                if (parsed.email.toLowerCase() === loginEmail.trim().toLowerCase()) {
                    matchedName = parsed.name;
                }
            }
        } catch {
            // Ignore parse/storage errors on client
        }

        setSubmittedMessage(
            `Signed in${matchedName ? ` as ${matchedName}` : ""} (${loginEmail.trim()}). Ready to connect your backend session redirect.`
        );
    };

    return (
        <div className="paper-grain min-h-screen flex flex-col bg-surface text-on-surface">
            <SiteHeader />

            <main className="flex-1 flex items-center">
                <section className="w-full max-w-[1240px] mx-auto px-4 md:px-8 py-14">
                    <div className="max-w-xl mx-auto animate-fade-up">
                        {/* Top Mode Switcher with Sliding Pill Indicator */}
                        <div className="flex items-center justify-between gap-4 mb-6">
                            <div
                                role="tablist"
                                aria-label="Account mode"
                                className="relative grid grid-cols-2 p-1 rounded-full bg-surface-container-low border border-outline-variant"
                            >
                <span
                    aria-hidden="true"
                    className={`absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full bg-primary transition-transform duration-300 ease-out ${
                        mode === "login" ? "translate-x-full" : "translate-x-0"
                    }`}
                />
                                <button
                                    type="button"
                                    role="tab"
                                    aria-selected={mode === "signup"}
                                    onClick={() => switchMode("signup")}
                                    className={`relative z-10 px-5 py-2 rounded-full font-body text-[14px] leading-5 font-medium transition-colors duration-200 ${
                                        mode === "signup"
                                            ? "text-on-primary"
                                            : "text-on-surface-variant hover:text-on-surface"
                                    }`}
                                >
                                    Sign up
                                </button>
                                <button
                                    type="button"
                                    role="tab"
                                    aria-selected={mode === "login"}
                                    onClick={() => switchMode("login")}
                                    className={`relative z-10 px-5 py-2 rounded-full font-body text-[14px] leading-5 font-medium transition-colors duration-200 ${
                                        mode === "login"
                                            ? "text-on-primary"
                                            : "text-on-surface-variant hover:text-on-surface"
                                    }`}
                                >
                                    Log in
                                </button>
                            </div>

                            {mode === "signup" && (
                                <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant transition-opacity duration-300">
                  Step {step} of 3
                </span>
                            )}
                        </div>

                        {/* Card Container */}
                        <div className="paper-card rounded-xl p-7 sm:p-9 overflow-hidden transition-all duration-300">
                            {submittedMessage ? (
                                <div key="submitted" className="flex flex-col gap-5 animate-fade-up">
                  <span className="inline-flex w-fit px-3 py-1 rounded-full bg-sage-green text-on-sage-green border border-outline-variant font-label text-[11px] leading-4 tracking-[0.06em] uppercase">
                    Done
                  </span>
                                    <h1 className="font-headline text-[28px] leading-[34px] font-medium text-on-surface">
                                        {mode === "signup" ? "You're all set." : "Welcome back."}
                                    </h1>
                                    <p className="font-body text-[15px] leading-6 text-on-surface-variant">
                                        {submittedMessage}
                                    </p>
                                    <div className="pt-2 flex flex-wrap items-center gap-3">
                                        <Link
                                            href="/#home"
                                            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary text-on-primary font-body text-[14px] leading-5 font-semibold border border-primary transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                                        >
                                            <span>Back to homepage</span>
                                            <NorthEastIcon className="w-4 h-4" />
                                        </Link>
                                        <button
                                            type="button"
                                            onClick={() => setSubmittedMessage(null)}
                                            className="px-5 py-2.5 rounded-full bg-surface border border-outline-variant font-body text-[14px] leading-5 text-on-surface transition-colors duration-200 hover:bg-surface-container active:scale-[0.98]"
                                        >
                                            Reset form
                                        </button>
                                    </div>
                                </div>
                            ) : mode === "login" ? (
                                /* LOGIN FORM */
                                <form
                                    key="login-form"
                                    onSubmit={handleLoginSubmit}
                                    className="flex flex-col gap-5 animate-fade-up"
                                    noValidate
                                >
                                    <div className="flex flex-col gap-1.5">
                    <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
                      Account Access
                    </span>
                                        <h1 className="font-display text-[32px] leading-[38px] font-medium text-on-surface">
                                            Log in to Nexora
                                        </h1>
                                        <p className="font-body text-[14px] leading-5 text-on-surface-variant">
                                            Enter your email and password to open your workspace.
                                        </p>
                                    </div>

                                    <div className="flex flex-col gap-1.5 animate-fade-up stagger-1">
                                        <label
                                            htmlFor="login-email"
                                            className="font-label text-[12px] leading-4 tracking-[0.05em] uppercase text-on-surface-variant"
                                        >
                                            Email
                                        </label>
                                        <input
                                            id="login-email"
                                            type="email"
                                            autoComplete="email"
                                            value={loginEmail}
                                            onChange={(e) => setLoginEmail(e.target.value)}
                                            placeholder="you@company.com"
                                            className="w-full rounded-md border border-outline-variant bg-surface px-4 py-3 font-body text-[15px] leading-6 text-on-surface placeholder:text-on-surface-variant/60 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-ink focus:-translate-y-0.5"
                                        />
                                    </div>

                                    <div className="flex flex-col gap-1.5 animate-fade-up stagger-2">
                                        <label
                                            htmlFor="login-password"
                                            className="font-label text-[12px] leading-4 tracking-[0.05em] uppercase text-on-surface-variant"
                                        >
                                            Password
                                        </label>
                                        <input
                                            id="login-password"
                                            type="password"
                                            autoComplete="current-password"
                                            value={loginPassword}
                                            onChange={(e) => setLoginPassword(e.target.value)}
                                            placeholder="••••••••"
                                            className="w-full rounded-md border border-outline-variant bg-surface px-4 py-3 font-body text-[15px] leading-6 text-on-surface placeholder:text-on-surface-variant/60 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-ink focus:-translate-y-0.5"
                                        />
                                    </div>

                                    {error && (
                                        <p
                                            role="alert"
                                            className="animate-fade-up font-body text-[14px] leading-5 bg-soft-peach text-on-soft-peach border border-outline-variant rounded-md px-4 py-2.5"
                                        >
                                            {error}
                                        </p>
                                    )}

                                    <button
                                        type="submit"
                                        className="group mt-1 inline-flex w-full items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-body text-[14px] leading-5 font-semibold border border-primary transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                                    >
                                        <span>Log in</span>
                                        <ArrowForwardIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                                    </button>

                                    <p className="font-body text-[14px] leading-5 text-on-surface-variant text-center pt-1">
                                        Don&apos;t have an account yet?{" "}
                                        <button
                                            type="button"
                                            onClick={() => switchMode("signup")}
                                            className="text-on-surface font-medium underline"
                                        >
                                            Create one
                                        </button>
                                    </p>
                                </form>
                            ) : (
                                /* MULTI-STEP SIGN UP FORM */
                                <form
                                    key="signup-form"
                                    onSubmit={handleSignupSubmit}
                                    className="flex flex-col gap-6"
                                    noValidate
                                >
                                    {/* Smooth Progress Bar */}
                                    <div
                                        className="h-1.5 w-full rounded-full bg-surface-container overflow-hidden"
                                        aria-hidden="true"
                                    >
                                        <div
                                            className="h-full rounded-full bg-primary transition-all duration-500 ease-out"
                                            style={{ width: `${(step / 3) * 100}%` }}
                                        />
                                    </div>

                                    {step === 1 && (
                                        <div key="step-1" className="flex flex-col gap-5 animate-fade-up">
                                            <div className="flex flex-col gap-1.5">
                        <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
                          01 / Your Details
                        </span>
                                                <h1 className="font-display text-[32px] leading-[38px] font-medium text-on-surface">
                                                    Start with your name and email.
                                                </h1>
                                                <p className="font-body text-[14px] leading-5 text-on-surface-variant">
                                                    Takes less than a minute—just three quick steps.
                                                </p>
                                            </div>

                                            <div className="flex flex-col gap-4">
                                                <div className="flex flex-col gap-1.5 animate-fade-up stagger-1">
                                                    <label
                                                        htmlFor="signup-name"
                                                        className="font-label text-[12px] leading-4 tracking-[0.05em] uppercase text-on-surface-variant"
                                                    >
                                                        Your Name
                                                    </label>
                                                    <input
                                                        id="signup-name"
                                                        type="text"
                                                        autoComplete="name"
                                                        value={fullName}
                                                        onChange={(e) => setFullName(e.target.value)}
                                                        placeholder="Aarav Sharma"
                                                        className="w-full rounded-md border border-outline-variant bg-surface px-4 py-3 font-body text-[15px] leading-6 text-on-surface placeholder:text-on-surface-variant/60 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-ink focus:-translate-y-0.5"
                                                    />
                                                </div>

                                                <div className="flex flex-col gap-1.5 animate-fade-up stagger-2">
                                                    <label
                                                        htmlFor="signup-email"
                                                        className="font-label text-[12px] leading-4 tracking-[0.05em] uppercase text-on-surface-variant"
                                                    >
                                                        Email Address
                                                    </label>
                                                    <input
                                                        id="signup-email"
                                                        type="email"
                                                        autoComplete="email"
                                                        value={signupEmail}
                                                        onChange={(e) => setSignupEmail(e.target.value)}
                                                        placeholder="you@company.com"
                                                        className="w-full rounded-md border border-outline-variant bg-surface px-4 py-3 font-body text-[15px] leading-6 text-on-surface placeholder:text-on-surface-variant/60 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-ink focus:-translate-y-0.5"
                                                    />
                                                </div>

                                                <div className="flex flex-col gap-1.5 animate-fade-up stagger-3">
                                                    <label
                                                        htmlFor="signup-password"
                                                        className="font-label text-[12px] leading-4 tracking-[0.05em] uppercase text-on-surface-variant"
                                                    >
                                                        Create Password
                                                    </label>
                                                    <input
                                                        id="signup-password"
                                                        type="password"
                                                        autoComplete="new-password"
                                                        value={signupPassword}
                                                        onChange={(e) => setSignupPassword(e.target.value)}
                                                        placeholder="At least 6 characters"
                                                        className="w-full rounded-md border border-outline-variant bg-surface px-4 py-3 font-body text-[15px] leading-6 text-on-surface placeholder:text-on-surface-variant/60 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-ink focus:-translate-y-0.5"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {step === 2 && (
                                        <div key="step-2" className="flex flex-col gap-5 animate-fade-up">
                                            <div className="flex flex-col gap-1.5">
                        <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
                          02 / Your Role
                        </span>
                                                <h1 className="font-display text-[30px] leading-[36px] font-medium text-on-surface">
                                                    What describes your role best?
                                                </h1>
                                                <p className="font-body text-[14px] leading-5 text-on-surface-variant">
                                                    Pick the closest fit so we know how you work.
                                                </p>
                                            </div>

                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                {ROLE_OPTIONS.map((item, idx) => {
                                                    const selected = role === item.id;
                                                    return (
                                                        <button
                                                            key={item.id}
                                                            type="button"
                                                            onClick={() => {
                                                                setRole(item.id);
                                                                setError(null);
                                                            }}
                                                            className={`animate-fade-up stagger-${
                                                                (idx % 4) + 1
                                                            } text-left rounded-lg border p-4 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink ${
                                                                selected
                                                                    ? `border-ink scale-[1.01] ${item.tint}`
                                                                    : "border-outline-variant bg-surface text-on-surface hover:bg-surface-container"
                                                            }`}
                                                        >
                              <span className="block font-title text-[15px] leading-5 font-semibold">
                                {item.title}
                              </span>
                                                            <span
                                                                className={`block font-body text-[13px] leading-5 mt-1 ${
                                                                    selected ? "opacity-85" : "text-on-surface-variant"
                                                                }`}
                                                            >
                                {item.detail}
                              </span>
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    )}

                                    {step === 3 && (
                                        <div key="step-3" className="flex flex-col gap-5 animate-fade-up">
                                            <div className="flex flex-col gap-1.5">
                        <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
                          03 / Your Field
                        </span>
                                                <h1 className="font-display text-[30px] leading-[36px] font-medium text-on-surface">
                                                    Which field are you in?
                                                </h1>
                                                <p className="font-body text-[14px] leading-5 text-on-surface-variant">
                                                    Choose your industry and optionally share what you&apos;re planning.
                                                </p>
                                            </div>

                                            <div className="flex flex-wrap gap-2 animate-fade-up stagger-1">
                                                {FIELD_OPTIONS.map((item) => {
                                                    const selected = field === item;
                                                    return (
                                                        <button
                                                            key={item}
                                                            type="button"
                                                            onClick={() => {
                                                                setField(item);
                                                                setError(null);
                                                            }}
                                                            className={`px-4 py-2 rounded-full border font-body text-[14px] leading-5 transition-all duration-200 hover:-translate-y-0.5 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink ${
                                                                selected
                                                                    ? "border-ink bg-primary text-on-primary font-medium"
                                                                    : "border-outline-variant bg-surface text-on-surface hover:bg-surface-container"
                                                            }`}
                                                        >
                                                            {item}
                                                        </button>
                                                    );
                                                })}
                                            </div>

                                            <div className="flex flex-col gap-1.5 animate-fade-up stagger-2">
                                                <label
                                                    htmlFor="signup-goal"
                                                    className="font-label text-[12px] leading-4 tracking-[0.05em] uppercase text-on-surface-variant"
                                                >
                                                    What are you looking to build? (Optional)
                                                </label>
                                                <textarea
                                                    id="signup-goal"
                                                    rows={3}
                                                    value={goalNote}
                                                    onChange={(e) => setGoalNote(e.target.value)}
                                                    placeholder="A company website, client portal, redesign..."
                                                    className="w-full rounded-md border border-outline-variant bg-surface px-4 py-3 font-body text-[15px] leading-6 text-on-surface placeholder:text-on-surface-variant/60 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-ink"
                                                />
                                            </div>
                                        </div>
                                    )}

                                    {error && (
                                        <p
                                            role="alert"
                                            className="animate-fade-up font-body text-[14px] leading-5 bg-soft-peach text-on-soft-peach border border-outline-variant rounded-md px-4 py-2.5"
                                        >
                                            {error}
                                        </p>
                                    )}

                                    {/* Step Actions */}
                                    <div className="flex items-center justify-between gap-3 pt-1">
                                        {step > 1 ? (
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setError(null);
                                                    setStep((prev) => (prev === 3 ? 2 : 1));
                                                }}
                                                className="px-5 py-2.5 rounded-full bg-surface border border-outline-variant font-body text-[14px] leading-5 text-on-surface transition-all duration-200 hover:bg-surface-container active:scale-[0.98]"
                                            >
                                                Back
                                            </button>
                                        ) : (
                                            <span />
                                        )}

                                        {step < 3 ? (
                                            <button
                                                type="button"
                                                onClick={handleNextStep}
                                                className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-body text-[14px] leading-5 font-semibold border border-primary transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                                            >
                                                <span>Continue</span>
                                                <ArrowForwardIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                                            </button>
                                        ) : (
                                            <button
                                                type="submit"
                                                className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-body text-[14px] leading-5 font-semibold border border-primary transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                                            >
                                                <span>Create account</span>
                                                <ArrowForwardIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                                            </button>
                                        )}
                                    </div>

                                    <p className="font-body text-[14px] leading-5 text-on-surface-variant text-center pt-1">
                                        Already have an account?{" "}
                                        <button
                                            type="button"
                                            onClick={() => switchMode("login")}
                                            className="text-on-surface font-medium underline"
                                        >
                                            Log in
                                        </button>
                                    </p>
                                </form>
                            )}
                        </div>
                    </div>
                </section>
            </main>

            <SiteFooter />
        </div>
    );
}