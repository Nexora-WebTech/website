"use client";

import { useEffect, useState } from "react";

// Customer-support chat, served by the team's Chatwoot (set up by Nguyen).
// The website token is public by design: it only identifies the inbox.
const CHATWOOT_URL = process.env.NEXT_PUBLIC_CHATWOOT_URL ?? "https://nguyen-ngo-sve14a27cxh.tail81d4dd.ts.net:8443";
const WEBSITE_TOKEN = process.env.NEXT_PUBLIC_CHATWOOT_WEBSITE_TOKEN ?? "goh2vwcsxuaiqFr1ciZw5mYr";

type ColorScheme = "light" | "dark";

// The site theme is the "dark" class on <html> (see components/ThemeToggle.tsx).
function siteScheme(): ColorScheme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

declare global {
  interface Window {
    chatwootSettings?: Record<string, unknown>;
    chatwootSDK?: { run: (options: { websiteToken: string; baseUrl: string }) => void };
    $chatwoot?: {
      hasLoaded?: boolean;
      darkMode?: ColorScheme;
      toggle: (state?: "open" | "close") => void;
      setColorScheme: (scheme: ColorScheme) => void;
    };
  }
}

let loading: Promise<void> | null = null;

export function loadChat(): Promise<void> {
  if (window.$chatwoot?.hasLoaded) return Promise.resolve();
  loading ??= new Promise<void>((resolve, reject) => {
    window.addEventListener("chatwoot:ready", () => resolve(), { once: true });
    const script = document.createElement("script");
    script.src = `${CHATWOOT_URL}/packs/js/sdk.js`;
    script.async = true;
    script.onload = () => {
      window.chatwootSettings = { position: "right", type: "standard", launcherTitle: "", darkMode: siteScheme() };
      window.chatwootSDK?.run({ websiteToken: WEBSITE_TOKEN, baseUrl: CHATWOOT_URL });
    };
    script.onerror = () => {
      script.remove();
      loading = null;
      reject(new Error("The chat could not be loaded"));
    };
    document.body.appendChild(script);
  });
  return loading;
}

export async function openChat() {
  await loadChat();
  window.$chatwoot?.toggle("open");
}

export function ChatWidget() {
  const [ready, setReady] = useState(() => typeof window !== "undefined" && Boolean(window.$chatwoot?.hasLoaded));
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    const onReady = () => setReady(true);
    window.addEventListener("chatwoot:ready", onReady);
    return () => window.removeEventListener("chatwoot:ready", onReady);
  }, []);

  // Keep the chat window in step with the site's theme toggle.
  useEffect(() => {
    const sync = () => {
      const chat = window.$chatwoot;
      if (!chat) return;
      const scheme = siteScheme();
      // Before the widget has loaded, it reads darkMode from here on load.
      chat.darkMode = scheme;
      if (chat.hasLoaded) chat.setColorScheme(scheme);
    };
    // The widget outlives this layout, so the theme may have changed while
    // another section of the site was open: sync once on mount too.
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  if (ready) return null;

  return (
    <button
      type="button"
      aria-label="Open chat"
      disabled={opening}
      onPointerEnter={() => void loadChat().catch(() => {})}
      onClick={() => {
        setOpening(true);
        openChat()
          .catch(() => {
            window.location.href = "mailto:nexorawebtechsupport@gmail.com";
          })
          .finally(() => setOpening(false));
      }}
      className="fixed bottom-5 right-5 z-50 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary text-on-primary shadow-lg transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-70"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.6A8 8 0 1 1 21 12Z" />
      </svg>
    </button>
  );
}
