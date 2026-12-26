import "server-only";

import { and, asc, count, desc, eq, gte, lt, sql } from "drizzle-orm";

import { requireAdmin } from "@/lib/auth/require-admin";
import { getDatabase } from "@/lib/db/client";
import { clients, enquiries, expenses, payments, portalMessages, projectFiles, projectStages, projectTasks, projectUpdates, projects } from "@/lib/db/schema";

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
  await requireAdmin();
  const db = getDatabase();
  const { start, end, startDay, endDay, key } = monthBounds(month);

  const [[clientCount], [activeCount], [newEnquiries], revenueRows, expenseRows, projectRows, recentUpdates, stages] =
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
          stageId: projects.stageId,
          stageName: projectStages.name,
          progress: projects.progress,
          dueAt: projects.dueAt,
          quotedAmount: projects.quotedAmount,
          currency: projects.currency,
          clientName: clients.name,
          updatedAt: projects.updatedAt,
        })
        .from(projects)
        .leftJoin(clients, eq(projects.clientId, clients.id))
        .leftJoin(projectStages, eq(projects.stageId, projectStages.id))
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
      listStages(),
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
    stages,
  };
}

export async function listClients() {
  await requireAdmin();
  const db = getDatabase();
  return db
    .select({
      id: clients.id,
      name: clients.name,
      company: clients.company,
      email: clients.email,
      phone: clients.phone,
      clerkUserId: clients.clerkUserId,
      projectCount: sql<number>`count(${projects.id})::int`,
    })
    .from(clients)
    .leftJoin(projects, eq(projects.clientId, clients.id))
    .groupBy(clients.id)
    .orderBy(asc(clients.name));
}

export async function getProject(id: string) {
  await requireAdmin();
  const db = getDatabase();
  const [project] = await db
    .select({ project: projects, client: clients })
    .from(projects)
    .leftJoin(clients, eq(projects.clientId, clients.id))
    .where(eq(projects.id, id))
    .limit(1);
  if (!project) return null;
  const [updates, projectPayments, projectExpenses, stages, tasks, files, messages] = await Promise.all([
    db.select().from(projectUpdates).where(eq(projectUpdates.projectId, id)).orderBy(desc(projectUpdates.createdAt)),
    db.select().from(payments).where(eq(payments.projectId, id)).orderBy(desc(payments.createdAt)),
    db.select().from(expenses).where(eq(expenses.projectId, id)).orderBy(desc(expenses.incurredOn)),
    listStages(),
    db.select().from(projectTasks).where(eq(projectTasks.projectId, id)).orderBy(asc(projectTasks.position), asc(projectTasks.createdAt)),
    db.select().from(projectFiles).where(eq(projectFiles.projectId, id)).orderBy(desc(projectFiles.createdAt)),
    db.select().from(portalMessages).where(eq(portalMessages.projectId, id)).orderBy(asc(portalMessages.createdAt)),
  ]);
  return { ...project, updates, payments: projectPayments, expenses: projectExpenses, stages, tasks, files, messages };
}

export async function listExpenses(month?: string) {
  await requireAdmin();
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
  await requireAdmin();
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
      stageId: projects.stageId,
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
    .select({ id: projectUpdates.id, title: projectUpdates.title, body: projectUpdates.body, stageId: projectUpdates.stageId, createdAt: projectUpdates.createdAt })
    .from(projectUpdates)
    .where(and(eq(projectUpdates.projectId, row.id), eq(projectUpdates.visibleToClient, true)))
    .orderBy(desc(projectUpdates.createdAt));
  const stages = await listStages();
  const { id: _id, ...publicRow } = row;
  void _id;
  return { ...publicRow, updates, stages };
}

export async function listEnquiries() {
  await requireAdmin();
  const db = getDatabase();
  return db
    .select({
      id: enquiries.id,
      status: enquiries.status,
      name: enquiries.name,
      email: enquiries.email,
      phone: enquiries.phone,
      company: enquiries.company,
      serviceInterest: enquiries.serviceInterest,
      budget: enquiries.budget,
      timeline: enquiries.timeline,
      message: enquiries.message,
      source: enquiries.source,
      externalRef: enquiries.externalRef,
      createdAt: enquiries.createdAt,
    })
    .from(enquiries)
    .orderBy(desc(enquiries.createdAt))
    .limit(200);
}

/** The editable pipeline, in order, with how many projects sit in each stage. */
export async function listStages() {
  await requireAdmin();
  const db = getDatabase();
  return db
    .select({
      id: projectStages.id,
      name: projectStages.name,
      description: projectStages.description,
      position: projectStages.position,
      projectCount: sql<number>`(select count(*)::int from ${projects} where ${projects.stageId} = ${projectStages.id})`,
      taskCount: sql<number>`(select count(*)::int from ${projectTasks} where ${projectTasks.stageId} = ${projectStages.id})`,
    })
    .from(projectStages)
    .orderBy(asc(projectStages.position), asc(projectStages.createdAt));
}

export async function getClient(id: string) {
  await requireAdmin();
  const db = getDatabase();
  const [client] = await db.select().from(clients).where(eq(clients.id, id)).limit(1);
  if (!client) return null;
  const clientProjects = await db
    .select({ id: projects.id, name: projects.name, status: projects.status, stageName: projectStages.name, progress: projects.progress })
    .from(projects)
    .leftJoin(projectStages, eq(projects.stageId, projectStages.id))
    .where(eq(projects.clientId, id))
    .orderBy(desc(projects.updatedAt));
  return { client, projects: clientProjects };
}
