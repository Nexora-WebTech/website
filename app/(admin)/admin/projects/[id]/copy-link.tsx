"use client";

import { useState } from "react";

export function CopyLink({ path }: { path: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-2">
      <a href={path} target="_blank" rel="noreferrer" className="break-all font-mono text-[12px] text-on-surface underline">
        {path.slice(0, 20)}…
      </a>
      <button
        type="button"
        onClick={async () => {
          await navigator.clipboard.writeText(new URL(path, window.location.origin).toString());
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        }}
        className="inline-flex items-center rounded-full border border-outline-variant px-3 py-1 font-body text-[12px] hover:bg-surface-container"
      >
        {copied ? "Copied" : "Copy link"}
      </button>
    </div>
  );
}
