import "server-only";

import { and, asc, count, desc, eq, gte, lt, sql } from "drizzle-orm";

import { getDatabase } from "@/lib/db/client";
import { clients, enquiries, expenses, payments, projectUpdates, projects } from "@/lib/db/schema";

export const DEFAULT_CURRENCY = "USD";

/** First day of the month containing `ref`, and of the next month, as YYYY-MM-DD. */
export function monthBounds(month?: string) {
  const ref = month && /^\d{4}-(0[1-9]|1[0-2])$/.test(month) ? new Date(`${month}-01T00:00:00Z`) : new Date();
  const start = new Date(Date.UTC(ref.getUTCFullYear(), ref.getUTCMonth(), 1));
  const end = new Date(Date.UTC(ref.getUTCFullYear(), ref.getUTCMonth() + 1, 1));
  const iso = (d: Date) => d.toISOString().slice(0, 10);
  return { start, end, startDay: iso(start), endDay: iso(end), key: iso(start).slice(0, 7) };
}

export async function getOverview(month?: string) {
  const db = getDatabase();
  const { start, end, startDay, endDay, key } = monthBounds(month);

  const [[clientCount], [activeCount], [newEnquiries], revenueRows, expenseRows, projectRows, recentUpdates] =
    await Promise.all([
      db.select({ n: count() }).from(clients),
      db.select({ n: count() }).from(projects).where(eq(projects.status, "active")),
      db.select({ n: count() }).from(enquiries).where(eq(enquiries.status, "new")),
      // Revenue only counts confirmed payments, never quoted amounts.
      db
        .select({ currency: payments.currency, total: sql<string>`coalesce(sum(${payments.amount}), 0)` })
        .from(payments)
        .where(and(eq(payments.status, "paid"), gte(payments.paidAt, start), lt(payments.paidAt, end)))
        .groupBy(payments.currency),
      db
        .select({ currency: expenses.currency, total: sql<string>`coalesce(sum(${expenses.amount}), 0)` })
        .from(expenses)
        .where(and(gte(expenses.incurredOn, startDay), lt(expenses.incurredOn, endDay)))
        .groupBy(expenses.currency),
      db
        .select({
          id: projects.id,
          name: projects.name,
          status: projects.status,
          stage: projects.stage,
          progress: projects.progress,
          dueAt: projects.dueAt,
          quotedAmount: projects.quotedAmount,
          currency: projects.currency,
          clientName: clients.name,
          updatedAt: projects.updatedAt,
        })
        .from(projects)
        .leftJoin(clients, eq(projects.clientId, clients.id))
        .orderBy(desc(projects.updatedAt)),
      db
        .select({
          id: projectUpdates.id,
          title: projectUpdates.title,
          createdAt: projectUpdates.createdAt,
          projectId: projectUpdates.projectId,
          projectName: projects.name,
        })
        .from(projectUpdates)
        .innerJoin(projects, eq(projectUpdates.projectId, projects.id))
        .orderBy(desc(projectUpdates.createdAt))
        .limit(6),
    ]);

  // Profit per currency for the month: paid revenue minus expenses.
  const currencies = new Set([...revenueRows.map((r) => r.currency), ...expenseRows.map((r) => r.currency)]);
  if (currencies.size === 0) currencies.add(DEFAULT_CURRENCY);
  const money = [...currencies].map((currency) => {
    const revenue = Number(revenueRows.find((r) => r.currency === currency)?.total ?? 0);
    const spent = Number(expenseRows.find((r) => r.currency === currency)?.total ?? 0);
    return { currency, revenue, expenses: spent, profit: revenue - spent };
  });

  return {
    month: key,
    clientCount: clientCount.n,
    activeCount: activeCount.n,
    newEnquiries: newEnquiries.n,
    money,
    projects: projectRows,
    recentUpdates,
  };
}

export async function listClients() {
  const db = getDatabase();
  return db
    .select({
      id: clients.id,
      name: clients.name,
      company: clients.company,
      email: clients.email,
      phone: clients.phone,
      projectCount: sql<number>`count(${projects.id})::int`,
    })
    .from(clients)
    .leftJoin(projects, eq(projects.clientId, clients.id))
    .groupBy(clients.id)
    .orderBy(asc(clients.name));
}

export async function getProject(id: string) {
  const db = getDatabase();
  const [project] = await db
    .select({ project: projects, client: clients })
    .from(projects)
    .leftJoin(clients, eq(projects.clientId, clients.id))
    .where(eq(projects.id, id))
    .limit(1);
  if (!project) return null;
  const [updates, projectPayments, projectExpenses] = await Promise.all([
    db.select().from(projectUpdates).where(eq(projectUpdates.projectId, id)).orderBy(desc(projectUpdates.createdAt)),
    db.select().from(payments).where(eq(payments.projectId, id)).orderBy(desc(payments.createdAt)),
    db.select().from(expenses).where(eq(expenses.projectId, id)).orderBy(desc(expenses.incurredOn)),
  ]);
  return { ...project, updates, payments: projectPayments, expenses: projectExpenses };
}

export async function listExpenses(month?: string) {
  const db = getDatabase();
  const { startDay, endDay } = monthBounds(month);
  return db
    .select({
      id: expenses.id,
      description: expenses.description,
      category: expenses.category,
      amount: expenses.amount,
      currency: expenses.currency,
      incurredOn: expenses.incurredOn,
      projectName: projects.name,
    })
    .from(expenses)
    .leftJoin(projects, eq(expenses.projectId, projects.id))
    .where(and(gte(expenses.incurredOn, startDay), lt(expenses.incurredOn, endDay)))
    .orderBy(desc(expenses.incurredOn));
}

export async function listProjectOptions() {
  const db = getDatabase();
  return db.select({ id: projects.id, name: projects.name }).from(projects).orderBy(asc(projects.name));
}

/** The client's read-only view. Only client-visible updates, no money. */
export async function getTrackingView(token: string) {
  if (!/^[A-Za-z0-9_-]{32,64}$/.test(token)) return null;
  const db = getDatabase();
  const [row] = await db
    .select({
      id: projects.id,
      name: projects.name,
      status: projects.status,
      stage: projects.stage,
      progress: projects.progress,
      startedAt: projects.startedAt,
      dueAt: projects.dueAt,
      clientName: clients.name,
    })
    .from(projects)
    .leftJoin(clients, eq(projects.clientId, clients.id))
    .where(eq(projects.trackingToken, token))
    .limit(1);
  if (!row) return null;
  const updates = await db
    .select({ id: projectUpdates.id, title: projectUpdates.title, body: projectUpdates.body, stage: projectUpdates.stage, createdAt: projectUpdates.createdAt })
    .from(projectUpdates)
    .where(and(eq(projectUpdates.projectId, row.id), eq(projectUpdates.visibleToClient, true)))
    .orderBy(desc(projectUpdates.createdAt));
  const { id: _id, ...publicRow } = row;
  void _id;
  return { ...publicRow, updates };
}

export async function listEnquiries() {
  const db = getDatabase();
  return db
    .select({
      id: enquiries.id,
      status: enquiries.status,
      name: enquiries.name,
      email: enquiries.email,
      phone: enquiries.phone,
      message: enquiries.message,
      source: enquiries.source,
      createdAt: enquiries.createdAt,
    })
    .from(enquiries)
    .orderBy(desc(enquiries.createdAt))
    .limit(200);
}
