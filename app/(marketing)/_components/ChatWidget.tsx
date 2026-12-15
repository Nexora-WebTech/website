"use client";

import Script from "next/script";

// Customer-support chat, served by the team's Chatwoot (set up by Nguyen).
// The website token is public by design: it only identifies the inbox.
const CHATWOOT_URL = process.env.NEXT_PUBLIC_CHATWOOT_URL ?? "https://nguyen-ngo-sve14a27cxh.tail81d4dd.ts.net:8443";
const WEBSITE_TOKEN = process.env.NEXT_PUBLIC_CHATWOOT_WEBSITE_TOKEN ?? "goh2vwcsxuaiqFr1ciZw5mYr";

declare global {
  interface Window {
    chatwootSettings?: Record<string, unknown>;
    chatwootSDK?: { run: (options: { websiteToken: string; baseUrl: string }) => void };
    $chatwoot?: { hasLoaded?: boolean; toggle: (state?: "open" | "close") => void };
  }
}

export function ChatWidget() {
  return (
    <Script
      id="chatwoot-sdk"
      src={`${CHATWOOT_URL}/packs/js/sdk.js`}
      strategy="lazyOnload"
      onLoad={() => {
        window.chatwootSettings = { position: "right", type: "standard", launcherTitle: "" };
        window.chatwootSDK?.run({ websiteToken: WEBSITE_TOKEN, baseUrl: CHATWOOT_URL });
      }}
    />
  );
}
