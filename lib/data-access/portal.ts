import "server-only";

import { and, asc, desc, eq, inArray } from "drizzle-orm";

import { getDatabase } from "@/lib/db/client";
import { clients, payments, portalMessages, projectFiles, projectTasks, projectUpdates, projects } from "@/lib/db/schema";

import { listStages } from "./admin";

/** The client record linked to a Clerk user, or null if staff haven't given that user access. */
export async function getPortalClient(clerkUserId: string) {
  const [client] = await getDatabase()
    .select({ id: clients.id, name: clients.name, company: clients.company })
    .from(clients)
    .where(eq(clients.clerkUserId, clerkUserId))
    .limit(1);
  return client ?? null;
}

/** True when the project belongs to the client. Every portal read and write checks this. */
export async function clientOwnsProject(clientId: string, projectId: string) {
  const [row] = await getDatabase()
    .select({ id: projects.id })
    .from(projects)
    .where(and(eq(projects.id, projectId), eq(projects.clientId, clientId)))
    .limit(1);
  return Boolean(row);
}

/**
 * Everything the portal shows for one client: their projects, and for the
 * selected one its stages, tasks, client-visible updates, files, invoices and
 * feedback thread. Internal notes and costs never leave this function.
 */
export async function getPortalView(clientId: string, projectId?: string) {
  const db = getDatabase();
  const clientProjects = await db
    .select({ id: projects.id, name: projects.name, status: projects.status, stageId: projects.stageId, progress: projects.progress, quotedAmount: projects.quotedAmount, currency: projects.currency, dueAt: projects.dueAt })
    .from(projects)
    .where(and(eq(projects.clientId, clientId), inArray(projects.status, ["planned", "active", "paused", "completed"])))
    .orderBy(desc(projects.updatedAt));
  if (clientProjects.length === 0) return { projects: clientProjects, project: null };

  const project =
    clientProjects.find((p) => p.id === projectId) ??
    clientProjects.find((p) => p.status === "active") ??
    clientProjects[0];

  const [stages, tasks, updates, files, invoices, messages] = await Promise.all([
    listStages(),
    db.select({ id: projectTasks.id, stageId: projectTasks.stageId, label: projectTasks.label, done: projectTasks.done })
      .from(projectTasks).where(eq(projectTasks.projectId, project.id)).orderBy(asc(projectTasks.position), asc(projectTasks.createdAt)),
    db.select({ id: projectUpdates.id, title: projectUpdates.title, body: projectUpdates.body, stageId: projectUpdates.stageId, createdAt: projectUpdates.createdAt })
      .from(projectUpdates)
      .where(and(eq(projectUpdates.projectId, project.id), eq(projectUpdates.visibleToClient, true)))
      .orderBy(desc(projectUpdates.createdAt)).limit(20),
    db.select({ id: projectFiles.id, kind: projectFiles.kind, title: projectFiles.title, url: projectFiles.url })
      .from(projectFiles).where(eq(projectFiles.projectId, project.id)).orderBy(desc(projectFiles.createdAt)),
    db.select({ id: payments.id, amount: payments.amount, currency: payments.currency, status: payments.status, description: payments.description, createdAt: payments.createdAt })
      .from(payments)
      .where(and(eq(payments.projectId, project.id), inArray(payments.status, ["paid", "pending"])))
      .orderBy(asc(payments.createdAt)),
    db.select({ id: portalMessages.id, fromClient: portalMessages.fromClient, body: portalMessages.body, createdAt: portalMessages.createdAt })
      .from(portalMessages).where(eq(portalMessages.projectId, project.id)).orderBy(asc(portalMessages.createdAt)).limit(100),
  ]);

  return {
    projects: clientProjects.map(({ id, name }) => ({ id, name })),
    project: { ...project, stages, tasks, updates, files, invoices, messages },
  };
}

export async function addClientMessage(projectId: string, body: string) {
  const [row] = await getDatabase()
    .insert(portalMessages)
    .values({ projectId, fromClient: true, body })
    .returning({ id: portalMessages.id, fromClient: portalMessages.fromClient, body: portalMessages.body, createdAt: portalMessages.createdAt });
  return row;
}
