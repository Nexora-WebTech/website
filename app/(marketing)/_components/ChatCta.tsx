"use client";

import type { ReactNode } from "react";
import { openChat } from "./ChatWidget";

// Opens the Chatwoot chat when the widget has loaded; otherwise the link
// falls back to email, so the button always does something.
export function ChatCta({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <a
      href="mailto:nexorawebtechsupport@gmail.com"
      className={className}
      onClick={(event) => {
        event.preventDefault();
        openChat().catch(() => {
          window.location.href = "mailto:nexorawebtechsupport@gmail.com";
        });
      }}
    >
      {children}
    </a>
  );
}
