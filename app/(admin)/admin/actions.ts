"use server";

import { and, asc, eq, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { adminActor, requireAdmin } from "@/lib/auth/require-admin";
import { getDatabase } from "@/lib/db/client";
import { auditEvents, clients, enquiries, expenses, payments, portalMessages, projectFiles, projectStages, projectTasks, projectUpdates, projects } from "@/lib/db/schema";
import { clerkConfigured } from "@/lib/auth/portal";
import { createPortalUser, deletePortalUser } from "@/lib/integrations/clerk";
import { pgCode } from "@/lib/log";

// Every action re-checks access: a protected page doesn't protect the
// actions it renders (see docs/architecture.md, Security rules).

const text = (max: number) => z.string().trim().max(max);
const optional = (max: number) =>
  z.string().trim().max(max).transform((v) => (v === "" ? null : v)).nullable().optional();
const id = z.string().uuid();
const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).or(z.literal("")).transform((v) => (v === "" ? null : v)).optional();
const money = z.string().trim().regex(/^\d{1,10}(\.\d{1,2})?$/, "Use a number like 15000 or 15000.50");
const currency = z.string().trim().toUpperCase().regex(/^[A-Z]{3}$/).default("USD");
const status = z.enum(["planned", "active", "paused", "completed", "cancelled"]);

function fields(form: FormData) {
  return Object.fromEntries([...form.entries()].map(([k, v]) => [k, typeof v === "string" ? v : ""]));
}

async function explainConstraintErrors<T>(run: () => Promise<T>, messages: { "23503"?: string; "23505"?: string }): Promise<T> {
  try {
    return await run();
  } catch (error) {
    const code = pgCode(error);
    const message = code === "23503" || code === "23505" ? messages[code] : undefined;
    if (message) throw new Error(message);
    throw error;
  }
}

async function projectExists(projectId: string) {
  const [row] = await getDatabase().select({ id: projects.id }).from(projects).where(eq(projects.id, projectId));
  return Boolean(row);
}

async function audit(action: string, subjectType: string, subjectId: string, details?: string) {
  await getDatabase().insert(auditEvents).values({ actorId: await adminActor(), action, subjectType, subjectId, details: details ?? null });
}

export async function createProject(form: FormData) {
  await requireAdmin();
  const input = z
    .object({
      name: text(200).min(1, "Project name is required"),
      clientName: text(160).min(1, "Client name is required"),
      clientCompany: optional(160),
      clientEmail: z.string().trim().email().or(z.literal("")).transform((v) => v || null).optional(),
      clientPhone: optional(40),
      quotedAmount: money.or(z.literal("")).transform((v) => v || null).optional(),
      currency,
      startedAt: day,
      dueAt: day,
    })
    .parse(fields(form));

  const db = getDatabase();
  const [firstStage] = await db.select({ id: projectStages.id }).from(projectStages).orderBy(asc(projectStages.position)).limit(1);
  const projectId = await db.transaction(async (tx) => {
    const [client] = await tx
      .insert(clients)
      .values({ name: input.clientName, company: input.clientCompany ?? null, email: input.clientEmail ?? null, phone: input.clientPhone ?? null })
      .returning({ id: clients.id });
    const [project] = await tx
      .insert(projects)
      .values({
        name: input.name,
        clientId: client.id,
        status: "active",
        stageId: firstStage?.id ?? null,
        quotedAmount: input.quotedAmount ?? null,
        currency: input.currency,
        startedAt: input.startedAt ?? null,
        dueAt: input.dueAt ?? null,
      })
      .returning({ id: projects.id });
    await tx.insert(projectUpdates).values({ projectId: project.id, title: "Project started", stageId: firstStage?.id ?? null });
    return project.id;
  });
  await audit("project.created", "project", projectId, input.name);
  revalidatePath("/admin");
  redirect(`/admin/projects/${projectId}`);
}

export async function deleteProject(form: FormData) {
  await requireAdmin();
  const input = z.object({ projectId: id, confirm: text(200) }).parse(fields(form));
  const db = getDatabase();
  const [project] = await db.select({ name: projects.name }).from(projects).where(eq(projects.id, input.projectId));
  if (!project) throw new Error("Project not found");
  // Typing the name guards against deleting the wrong project by a stray click.
  if (input.confirm !== project.name.trim()) throw new Error("Type the project's exact name to delete it.");
  const summary = await db.transaction(async (tx) => {
    const rows = await tx
      .select({ status: payments.status, amount: payments.amount, currency: payments.currency })
      .from(payments)
      .where(eq(payments.projectId, input.projectId))
      .for("update");
    if (rows.some((p) => p.status === "paid")) {
      throw new Error("This project has paid payments, so deleting it would remove revenue. Mark it completed or cancelled instead.");
    }
    // Payments block the delete (onDelete: restrict), so the unpaid ones go first. Updates, tasks,
    // files and portal messages cascade; linked expenses stay, unlinked (set null).
    await tx.delete(payments).where(eq(payments.projectId, input.projectId));
    await tx.delete(projects).where(eq(projects.id, input.projectId));
    const totals = new Map<string, { count: number; cents: number }>();
    for (const p of rows) {
      const key = `${p.status} ${p.currency}`;
      const t = totals.get(key) ?? { count: 0, cents: 0 };
      totals.set(key, { count: t.count + 1, cents: t.cents + Math.round(Number(p.amount) * 100) });
    }
    return [...totals].map(([key, t]) => `${key} ${(t.cents / 100).toFixed(2)} (${t.count})`).join(", ");
  });
  await audit("project.deleted", "project", input.projectId, `${project.name}; payments deleted: ${summary || "none"}`);
  revalidatePath("/admin", "layout");
  redirect("/admin");
}

export async function updateProgress(form: FormData) {
  await requireAdmin();
  const input = z
    .object({ projectId: id, stageId: id, status, progress: z.coerce.number().int().min(0).max(100), dueAt: day })
    .parse(fields(form));
  const db = getDatabase();
  const [before] = await db.select({ stageId: projects.stageId }).from(projects).where(eq(projects.id, input.projectId));
  if (!before) throw new Error("Project not found");
  const [stage] = await db.select({ name: projectStages.name }).from(projectStages).where(eq(projectStages.id, input.stageId));
  if (!stage) throw new Error("Stage not found");
  await db
    .update(projects)
    .set({ stageId: input.stageId, status: input.status, progress: input.progress, dueAt: input.dueAt ?? null })
    .where(eq(projects.id, input.projectId));
  if (before.stageId !== input.stageId) {
    await db.insert(projectUpdates).values({ projectId: input.projectId, title: `Moved to ${stage.name}`, stageId: input.stageId });
  }
  await audit("project.progress", "project", input.projectId, `${input.status}/${stage.name}/${input.progress}%`);
  revalidatePath(`/admin/projects/${input.projectId}`);
  revalidatePath("/admin");
}

export async function postUpdate(form: FormData) {
  await requireAdmin();
  const input = z
    .object({
      projectId: id,
      title: text(200).min(1, "Give the update a title"),
      body: optional(5000),
      visibleToClient: z.string().optional().transform((v) => v === "on"),
    })
    .parse(fields(form));
  const db = getDatabase();
  const [project] = await db.select({ stageId: projects.stageId }).from(projects).where(eq(projects.id, input.projectId));
  if (!project) throw new Error("Project not found");
  await db.insert(projectUpdates).values({
    projectId: input.projectId,
    title: input.title,
    body: input.body ?? null,
    stageId: project.stageId,
    visibleToClient: input.visibleToClient,
  });
  revalidatePath(`/admin/projects/${input.projectId}`);
  revalidatePath("/admin");
}

export async function recordPayment(form: FormData) {
  await requireAdmin();
  const input = z
    .object({
      projectId: id,
      amount: money,
      currency,
      provider: text(40).min(1).default("manual"),
      reference: optional(190),
      description: optional(200),
      status: z.enum(["paid", "pending"]).default("paid"),
      paidAt: day,
    })
    .parse(fields(form));
  const paidAt = input.status === "paid" ? (input.paidAt ? new Date(`${input.paidAt}T12:00:00Z`) : new Date()) : null;
  if (!(await projectExists(input.projectId))) throw new Error("Project not found");
  const [row] = await explainConstraintErrors(() => getDatabase()
    .insert(payments)
    .values({
      projectId: input.projectId,
      amount: input.amount,
      currency: input.currency,
      provider: input.provider,
      providerReference: input.reference ?? null,
      description: input.description ?? null,
      status: input.status,
      paidAt,
    })
    .returning({ id: payments.id }), {
    "23503": "Project not found",
    "23505": "A payment with this provider and reference is already recorded.",
  });
  await audit("payment.recorded", "payment", row.id, `${input.currency} ${input.amount}`);
  revalidatePath(`/admin/projects/${input.projectId}`);
  revalidatePath("/admin");
}

export async function addExpense(form: FormData) {
  await requireAdmin();
  const input = z
    .object({
      description: text(200).min(1, "Describe the expense"),
      category: optional(60),
      amount: money,
      currency,
      projectId: id.or(z.literal("")).transform((v) => v || null).optional(),
      incurredOn: day,
    })
    .parse(fields(form));
  if (input.projectId && !(await projectExists(input.projectId))) throw new Error("Project not found");
  const [row] = await explainConstraintErrors(() => getDatabase()
    .insert(expenses)
    .values({
      description: input.description,
      category: input.category ?? null,
      amount: input.amount,
      currency: input.currency,
      projectId: input.projectId ?? null,
      ...(input.incurredOn ? { incurredOn: input.incurredOn } : {}),
    })
    .returning({ id: expenses.id }), { "23503": "Project not found" });
  await audit("expense.added", "expense", row.id, `${input.currency} ${input.amount}`);
  revalidatePath("/admin/expenses");
  revalidatePath("/admin");
  if (input.projectId) revalidatePath(`/admin/projects/${input.projectId}`);
}

export async function deleteExpense(form: FormData) {
  await requireAdmin();
  const { expenseId } = z.object({ expenseId: id }).parse(fields(form));
  await getDatabase().delete(expenses).where(eq(expenses.id, expenseId));
  await audit("expense.deleted", "expense", expenseId);
  revalidatePath("/admin/expenses");
  revalidatePath("/admin");
}

export async function setEnquiryStatus(form: FormData) {
  await requireAdmin();
  const input = z
    .object({ enquiryId: id, status: z.enum(["new", "contacted", "qualified", "won", "lost"]) })
    .parse(fields(form));
  await getDatabase().update(enquiries).set({ status: input.status }).where(eq(enquiries.id, input.enquiryId));
  await audit("enquiry.status", "enquiry", input.enquiryId, input.status);
  revalidatePath("/admin/enquiries");
  revalidatePath("/admin");
}

export async function deleteEnquiry(form: FormData) {
  await requireAdmin();
  const input = z.object({ enquiryId: id }).parse(fields(form));
  const db = getDatabase();
  const [row] = await db.select({ id: enquiries.id }).from(enquiries).where(eq(enquiries.id, input.enquiryId));
  if (!row) return;
  // Notes go with it (cascade); a project made from it keeps existing and
  // just loses the link (set null).
  await db.delete(enquiries).where(eq(enquiries.id, input.enquiryId));
  await audit("enquiry.deleted", "enquiry", input.enquiryId);
  revalidatePath("/admin/enquiries");
  revalidatePath("/admin");
}

export async function markPaymentPaid(form: FormData) {
  await requireAdmin();
  const input = z.object({ paymentId: id, projectId: id }).parse(fields(form));
  await getDatabase()
    .update(payments)
    .set({ status: "paid", paidAt: new Date() })
    .where(and(eq(payments.id, input.paymentId), eq(payments.projectId, input.projectId), eq(payments.status, "pending")));
  await audit("payment.paid", "payment", input.paymentId);
  revalidatePath(`/admin/projects/${input.projectId}`);
  revalidatePath("/admin");
}

// ---- Pipeline stages (/admin/stages) ----

export async function createStage(form: FormData) {
  await requireAdmin();
  const input = z.object({ name: text(80).min(1, "Name the stage"), description: optional(1000) }).parse(fields(form));
  const db = getDatabase();
  const [{ next }] = await db.select({ next: sql<number>`coalesce(max(${projectStages.position}), 0) + 1` }).from(projectStages);
  const [row] = await db.insert(projectStages).values({ name: input.name, description: input.description ?? null, position: next }).returning({ id: projectStages.id });
  await audit("stage.created", "stage", row.id, input.name);
  revalidatePath("/admin/stages");
}

export async function updateStage(form: FormData) {
  await requireAdmin();
  const input = z.object({ stageId: id, name: text(80).min(1), description: optional(1000) }).parse(fields(form));
  await getDatabase().update(projectStages).set({ name: input.name, description: input.description ?? null }).where(eq(projectStages.id, input.stageId));
  await audit("stage.updated", "stage", input.stageId, input.name);
  revalidatePath("/admin", "layout");
}

export async function moveStage(form: FormData) {
  await requireAdmin();
  const input = z.object({ stageId: id, direction: z.enum(["up", "down"]) }).parse(fields(form));
  const db = getDatabase();
  await db.transaction(async (tx) => {
    const stages = await tx.select({ id: projectStages.id }).from(projectStages).orderBy(asc(projectStages.position), asc(projectStages.createdAt));
    const i = stages.findIndex((s) => s.id === input.stageId);
    const j = input.direction === "up" ? i - 1 : i + 1;
    if (i < 0 || j < 0 || j >= stages.length) return;
    [stages[i], stages[j]] = [stages[j], stages[i]];
    // Renumber everything so positions stay 1..n with no ties.
    for (const [index, stage] of stages.entries()) {
      await tx.update(projectStages).set({ position: index + 1 }).where(eq(projectStages.id, stage.id));
    }
  });
  revalidatePath("/admin", "layout");
}

export async function deleteStage(form: FormData) {
  await requireAdmin();
  const { stageId } = z.object({ stageId: id }).parse(fields(form));
  const db = getDatabase();
  const [inUse] = await db.select({ id: projects.id }).from(projects).where(eq(projects.stageId, stageId)).limit(1);
  if (inUse) throw new Error("Move the projects in this stage to another stage first.");
  // Tasks cascade with their stage, so never delete a stage that still has checklist items.
  const [hasTasks] = await db.select({ id: projectTasks.id }).from(projectTasks).where(eq(projectTasks.stageId, stageId)).limit(1);
  if (hasTasks) throw new Error("Remove this stage's tasks from its projects first.");
  await db.delete(projectStages).where(eq(projectStages.id, stageId));
  await audit("stage.deleted", "stage", stageId);
  revalidatePath("/admin", "layout");
}

// ---- Per-project portal content ----

export async function addTask(form: FormData) {
  await requireAdmin();
  const input = z.object({ projectId: id, stageId: id, label: text(200).min(1, "Describe the task") }).parse(fields(form));
  const db = getDatabase();
  if (!(await projectExists(input.projectId))) throw new Error("Project not found");
  const [stage] = await db.select({ id: projectStages.id }).from(projectStages).where(eq(projectStages.id, input.stageId));
  if (!stage) throw new Error("Stage not found");
  const [{ next }] = await db
    .select({ next: sql<number>`coalesce(max(${projectTasks.position}), 0) + 1` })
    .from(projectTasks)
    .where(and(eq(projectTasks.projectId, input.projectId), eq(projectTasks.stageId, input.stageId)));
  await explainConstraintErrors(() => db.insert(projectTasks).values({ projectId: input.projectId, stageId: input.stageId, label: input.label, position: next }), {
    "23503": "That project or stage no longer exists.",
  });
  revalidatePath(`/admin/projects/${input.projectId}`);
}

export async function toggleTask(form: FormData) {
  await requireAdmin();
  const input = z.object({ projectId: id, taskId: id }).parse(fields(form));
  await getDatabase()
    .update(projectTasks)
    .set({ done: sql`not ${projectTasks.done}` })
    .where(and(eq(projectTasks.id, input.taskId), eq(projectTasks.projectId, input.projectId)));
  revalidatePath(`/admin/projects/${input.projectId}`);
}

export async function deleteTask(form: FormData) {
  await requireAdmin();
  const input = z.object({ projectId: id, taskId: id }).parse(fields(form));
  await getDatabase().delete(projectTasks).where(and(eq(projectTasks.id, input.taskId), eq(projectTasks.projectId, input.projectId)));
  revalidatePath(`/admin/projects/${input.projectId}`);
}

export async function addFile(form: FormData) {
  await requireAdmin();
  const input = z
    .object({
      projectId: id,
      kind: text(60).min(1),
      title: text(200).min(1, "Name the file"),
      // Only https links: the portal renders these as clickable links.
      url: z.string().trim().max(2000).url().refine((u) => u.startsWith("https://"), "Use an https:// link"),
    })
    .parse(fields(form));
  await getDatabase().insert(projectFiles).values(input);
  revalidatePath(`/admin/projects/${input.projectId}`);
}

export async function deleteFile(form: FormData) {
  await requireAdmin();
  const input = z.object({ projectId: id, fileId: id }).parse(fields(form));
  await getDatabase().delete(projectFiles).where(and(eq(projectFiles.id, input.fileId), eq(projectFiles.projectId, input.projectId)));
  revalidatePath(`/admin/projects/${input.projectId}`);
}

export async function replyToClient(form: FormData) {
  await requireAdmin();
  const input = z.object({ projectId: id, body: text(4000).min(1, "Write a reply") }).parse(fields(form));
  await getDatabase().insert(portalMessages).values({ projectId: input.projectId, fromClient: false, body: input.body });
  revalidatePath(`/admin/projects/${input.projectId}`);
}

// ---- Client portal access (Clerk) ----

export async function grantPortalAccess(form: FormData) {
  await requireAdmin();
  if (!clerkConfigured()) throw new Error("Clerk isn't configured on this deployment.");
  const input = z.object({ clientId: id, email: z.string().trim().toLowerCase().email().max(320) }).parse(fields(form));
  const db = getDatabase();
  const [client] = await db.select().from(clients).where(eq(clients.id, input.clientId));
  if (!client) throw new Error("Client not found");
  if (client.clerkUserId) throw new Error("This client already has portal access.");
  const clerkUserId = await createPortalUser({ email: input.email, name: client.name, clientId: client.id });
  const [taken] = await db.select({ id: clients.id }).from(clients).where(eq(clients.clerkUserId, clerkUserId));
  if (taken) throw new Error("That Clerk user is already linked to another client.");
  await db.update(clients).set({ clerkUserId, email: client.email ?? input.email }).where(eq(clients.id, client.id));
  await audit("portal.granted", "client", client.id, clerkUserId);
  revalidatePath(`/admin/clients/${client.id}`);
  revalidatePath("/admin/clients");
}

export async function revokePortalAccess(form: FormData) {
  await requireAdmin();
  const { clientId } = z.object({ clientId: id }).parse(fields(form));
  const db = getDatabase();
  const [client] = await db.select({ clerkUserId: clients.clerkUserId }).from(clients).where(eq(clients.id, clientId));
  if (!client?.clerkUserId) return;
  // Unlink first: even if the Clerk call fails, the portal stops serving data.
  await db.update(clients).set({ clerkUserId: null }).where(eq(clients.id, clientId));
  if (clerkConfigured()) await deletePortalUser(client.clerkUserId);
  await audit("portal.revoked", "client", clientId);
  revalidatePath(`/admin/clients/${clientId}`);
  revalidatePath("/admin/clients");
}
