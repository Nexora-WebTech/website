import "server-only";

import { logError } from "@/lib/log";

/**
 * Posts a short alert to Slack through Pulse (POST /notify). Quietly does
 * nothing when PULSE_NOTIFY_URL / PULSE_NOTIFY_TOKEN aren't set (local dev,
 * PR previews), and never throws: an alert failing must not lose the data
 * that triggered it.
 */
export async function notifyTeam(title: string, lines: string[]): Promise<void> {
  const url = process.env.PULSE_NOTIFY_URL;
  const token = process.env.PULSE_NOTIFY_TOKEN;
  if (!url || !token) return;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${token}` },
      body: JSON.stringify({ source: "Nexora site", title, lines }),
      signal: AbortSignal.timeout(8_000),
    });
    if (!res.ok) console.error(`notifyTeam: Pulse answered ${res.status}`);
  } catch (error) {
    logError("notifyTeam failed:", error);
  }
}
