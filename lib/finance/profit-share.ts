// Monthly profit-sharing structure, from the team's
// "Nexora WebTech — Monthly Profit-Sharing Structure" canvas.
export const PROFIT_SHARE = [
  { role: "CEO & Founder", percent: 38 },
  { role: "Frontend Developer", percent: 12 },
  { role: "UI/UX Designer", percent: 13 },
  { role: "Client Relations Manager", percent: 14 },
  { role: "Customer Success Manager", percent: 8 },
  { role: "Marketing Manager", percent: 10 },
  { role: "Company Growth Fund", percent: 5 },
] as const;

/** Splits a month's profit by role. Nothing is paid out of a loss. */
export function splitProfit(profit: number) {
  const base = Math.max(0, profit);
  return PROFIT_SHARE.map((share) => ({
    ...share,
    amount: Math.round(base * share.percent) / 100,
  }));
}

export const STAGES = [
  { id: "discovery", label: "Discovery" },
  { id: "design", label: "Design" },
  { id: "development", label: "Development" },
  { id: "review", label: "Review" },
  { id: "launch", label: "Launch" },
  { id: "support", label: "Support" },
] as const;

export type StageId = (typeof STAGES)[number]["id"];

export const stageLabel = (id: string | null | undefined) =>
  STAGES.find((s) => s.id === id)?.label ?? "—";

export function formatMoney(amount: number | string | null | undefined, currency = "USD") {
  const value = Number(amount ?? 0);
  try {
    return new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 2 }).format(value);
  } catch {
    return `${currency} ${value.toFixed(2)}`;
  }
}
