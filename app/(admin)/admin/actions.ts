"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { requireAdmin } from "@/lib/auth/require-admin";
import { getDatabase } from "@/lib/db/client";
import { auditEvents, clients, enquiries, expenses, payments, projectUpdates, projects } from "@/lib/db/schema";

// Every action re-checks access: a protected page doesn't protect the
// actions it renders (see docs/architecture.md, Security rules).

const text = (max: number) => z.string().trim().max(max);
const optional = (max: number) =>
  z.string().trim().max(max).transform((v) => (v === "" ? null : v)).nullable().optional();
const id = z.string().uuid();
const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).or(z.literal("")).transform((v) => (v === "" ? null : v)).optional();
const money = z.string().trim().regex(/^\d{1,10}(\.\d{1,2})?$/, "Use a number like 15000 or 15000.50");
const currency = z.string().trim().toUpperCase().regex(/^[A-Z]{3}$/).default("USD");
const stage = z.enum(["discovery", "design", "development", "review", "launch", "support"]);
const status = z.enum(["planned", "active", "paused", "completed", "cancelled"]);

function fields(form: FormData) {
  return Object.fromEntries([...form.entries()].map(([k, v]) => [k, typeof v === "string" ? v : ""]));
}

async function audit(action: string, subjectType: string, subjectId: string, details?: string) {
  await getDatabase().insert(auditEvents).values({ action, subjectType, subjectId, details: details ?? null });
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
        quotedAmount: input.quotedAmount ?? null,
        currency: input.currency,
        startedAt: input.startedAt ?? null,
        dueAt: input.dueAt ?? null,
      })
      .returning({ id: projects.id });
    await tx.insert(projectUpdates).values({ projectId: project.id, title: "Project started", stage: "discovery" });
    return project.id;
  });
  await audit("project.created", "project", projectId, input.name);
  revalidatePath("/admin");
  redirect(`/admin/projects/${projectId}`);
}

export async function updateProgress(form: FormData) {
  await requireAdmin();
  const input = z
    .object({ projectId: id, stage, status, progress: z.coerce.number().int().min(0).max(100), dueAt: day })
    .parse(fields(form));
  const db = getDatabase();
  const [before] = await db.select({ stage: projects.stage }).from(projects).where(eq(projects.id, input.projectId));
  if (!before) throw new Error("Project not found");
  await db
    .update(projects)
    .set({ stage: input.stage, status: input.status, progress: input.progress, dueAt: input.dueAt ?? null })
    .where(eq(projects.id, input.projectId));
  if (before.stage !== input.stage) {
    await db.insert(projectUpdates).values({
      projectId: input.projectId,
      title: `Moved to ${input.stage[0].toUpperCase()}${input.stage.slice(1)}`,
      stage: input.stage,
    });
  }
  await audit("project.progress", "project", input.projectId, `${input.status}/${input.stage}/${input.progress}%`);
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
  const [project] = await db.select({ stage: projects.stage }).from(projects).where(eq(projects.id, input.projectId));
  if (!project) throw new Error("Project not found");
  await db.insert(projectUpdates).values({
    projectId: input.projectId,
    title: input.title,
    body: input.body ?? null,
    stage: project.stage,
    visibleToClient: input.visibleToClient,
  });
  revalidatePath(`/admin/projects/${input.projectId}`);
  revalidatePath("/admin");
}

export async function recordPayment(form: FormData) {
  await requireAdmin();
  const input = z
    .object({ projectId: id, amount: money, currency, provider: text(40).min(1).default("manual"), reference: optional(190), paidAt: day })
    .parse(fields(form));
  const paidAt = input.paidAt ? new Date(`${input.paidAt}T12:00:00Z`) : new Date();
  const [row] = await getDatabase()
    .insert(payments)
    .values({
      projectId: input.projectId,
      amount: input.amount,
      currency: input.currency,
      provider: input.provider,
      providerReference: input.reference ?? null,
      status: "paid",
      paidAt,
    })
    .returning({ id: payments.id });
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
  const [row] = await getDatabase()
    .insert(expenses)
    .values({
      description: input.description,
      category: input.category ?? null,
      amount: input.amount,
      currency: input.currency,
      projectId: input.projectId ?? null,
      ...(input.incurredOn ? { incurredOn: input.incurredOn } : {}),
    })
    .returning({ id: expenses.id });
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
