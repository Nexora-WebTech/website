"use client";

import Script from "next/script";
import { useEffect } from "react";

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

export function ChatWidget() {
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

  return (
    <Script
      id="chatwoot-sdk"
      src={`${CHATWOOT_URL}/packs/js/sdk.js`}
      strategy="lazyOnload"
      onLoad={() => {
        window.chatwootSettings = { position: "right", type: "standard", launcherTitle: "", darkMode: siteScheme() };
        window.chatwootSDK?.run({ websiteToken: WEBSITE_TOKEN, baseUrl: CHATWOOT_URL });
      }}
    />
  );
}
