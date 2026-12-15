import { connection } from "next/server";
import { Suspense } from "react";

import { listExpenses, listProjectOptions, monthBounds } from "@/lib/data-access/admin";
import { formatMoney } from "@/lib/finance/profit-share";

import { addExpense, deleteExpense } from "../actions";
import { Card, Empty, Loading, buttonClass, formatDate, ghostButtonClass, inputClass, labelClass } from "../_components/ui";

export default function ExpensesPage({ searchParams }: PageProps<"/admin/expenses">) {
  return (
    <>
      <h1 className="font-display text-[40px] leading-[48px] text-on-surface">Expenses</h1>
      <Suspense fallback={<Loading />}>
        <Expenses searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function Expenses({ searchParams }: { searchParams: PageProps<"/admin/expenses">["searchParams"] }) {
  await connection();
  const { month } = await searchParams;
  const m = typeof month === "string" ? month : undefined;
  const [rows, options] = await Promise.all([listExpenses(m), listProjectOptions()]);
  const key = monthBounds(m).key;
  const totals = new Map<string, number>();
  for (const r of rows) totals.set(r.currency, (totals.get(r.currency) ?? 0) + Number(r.amount));

  return (
    <>
      <Card title="Add an expense">
        <form action={addExpense} className="grid gap-3 sm:grid-cols-3">
          <label className={`${labelClass} sm:col-span-2`}>Description<input name="description" required maxLength={200} className={inputClass} placeholder="Figma subscription" /></label>
          <label className={labelClass}>Category<input name="category" maxLength={60} className={inputClass} placeholder="Tools" /></label>
          <label className={labelClass}>Amount<input name="amount" required inputMode="decimal" className={inputClass} /></label>
          <label className={labelClass}>Currency<input name="currency" defaultValue="USD" maxLength={3} className={inputClass} /></label>
          <label className={labelClass}>Date<input name="incurredOn" type="date" className={inputClass} /></label>
          <label className={`${labelClass} sm:col-span-2`}>Project (optional)
            <select name="projectId" defaultValue="" className={inputClass}>
              <option value="">Company-wide</option>
              {options.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
            </select>
          </label>
          <div className="flex items-end"><button className={buttonClass}>Add expense</button></div>
        </form>
      </Card>

      <Card
        title="This month"
        action={
          <form className="flex items-center gap-2">
            <input type="month" name="month" defaultValue={key} aria-label="Month" className={`${inputClass} w-auto`} />
            <button className={ghostButtonClass}>Show</button>
          </form>
        }
      >
        {rows.length === 0 ? <Empty>No expenses this month.</Empty> : (
          <>
            <ul className="divide-y divide-outline-variant font-body text-[14px]">
              {rows.map((e) => (
                <li key={e.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
                  <span>
                    {formatDate(e.incurredOn)} · <span className="font-medium">{e.description}</span>
                    {e.category && <span className="text-on-surface-variant"> · {e.category}</span>}
                    {e.projectName && <span className="text-on-surface-variant"> · {e.projectName}</span>}
                  </span>
                  <span className="flex items-center gap-3">
                    <span className="font-medium">{formatMoney(e.amount, e.currency)}</span>
                    <form action={deleteExpense}>
                      <input type="hidden" name="expenseId" value={e.id} />
                      <button className="font-body text-[12px] text-on-surface-variant underline hover:text-error">Delete</button>
                    </form>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-3 font-body text-[14px]">
              Total: {[...totals].map(([c, t]) => formatMoney(t, c)).join(" + ")}
            </p>
          </>
        )}
      </Card>
    </>
  );
}
