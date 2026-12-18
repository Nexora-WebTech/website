import {
  boolean,
  char,
  date,
  index,
  integer,
  numeric,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  varchar,
} from "drizzle-orm/pg-core";

export const enquiryStatus = pgEnum("enquiry_status", [
  "new",
  "contacted",
  "qualified",
  "won",
  "lost",
]);

export const projectStatus = pgEnum("project_status", [
  "planned",
  "active",
  "paused",
  "completed",
  "cancelled",
]);

export const paymentStatus = pgEnum("payment_status", [
  "pending",
  "paid",
  "failed",
  "refunded",
]);

export const enquiries = pgTable(
  "enquiries",
  {
    id: varchar("id", { length: 36 })
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    status: enquiryStatus("status")
      .default("new")
      .notNull(),
    name: varchar("name", { length: 160 }).notNull(),
    email: varchar("email", { length: 320 }).notNull(),
    phone: varchar("phone", { length: 40 }),
    company: varchar("company", { length: 160 }),
    serviceInterest: varchar("service_interest", { length: 120 }),
    budget: varchar("budget", { length: 80 }),
    // When the client wants it done, as they typed it ("within a month").
    timeline: varchar("timeline", { length: 80 }),
    message: text("message").notNull(),
    marketingConsent: boolean("marketing_consent").default(false).notNull(),
    // Where the enquiry came from (e.g. "chatwoot") and its id there, so a
    // conversation is recorded once however many webhooks arrive for it.
    source: varchar("source", { length: 40 }),
    externalRef: varchar("external_ref", { length: 120 }),
    assignedToId: varchar("assigned_to_id", { length: 36 }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull()
      .$onUpdate(() => new Date()),
  },
  (table) => [
    index("enquiries_status_idx").on(table.status),
    index("enquiries_created_at_idx").on(table.createdAt),
    index("enquiries_assigned_to_idx").on(table.assignedToId),
    uniqueIndex("enquiries_source_ref_uidx").on(table.source, table.externalRef),
  ],
);

export const enquiryNotes = pgTable(
  "enquiry_notes",
  {
    id: varchar("id", { length: 36 })
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    enquiryId: varchar("enquiry_id", { length: 36 })
      .notNull()
      .references(() => enquiries.id, { onDelete: "cascade" }),
    authorId: varchar("author_id", { length: 36 }).notNull(),
    body: text("body").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("enquiry_notes_enquiry_idx").on(table.enquiryId)],
);

export const clients = pgTable(
  "clients",
  {
    id: varchar("id", { length: 36 })
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    name: varchar("name", { length: 160 }).notNull(),
    email: varchar("email", { length: 320 }),
    phone: varchar("phone", { length: 40 }),
    company: varchar("company", { length: 160 }),
    notes: text("notes"),
    // Set when staff give the client portal access: their Clerk user.
    clerkUserId: varchar("clerk_user_id", { length: 64 }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("clients_created_at_idx").on(table.createdAt),
    uniqueIndex("clients_clerk_user_uidx").on(table.clerkUserId),
  ],
);

// The pipeline every project moves through, edited in /admin/stages.
export const projectStages = pgTable(
  "project_stages",
  {
    id: varchar("id", { length: 36 })
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    name: varchar("name", { length: 80 }).notNull(),
    description: text("description"),
    position: integer("position").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("project_stages_position_idx").on(table.position)],
);

export const projects = pgTable(
  "projects",
  {
    id: varchar("id", { length: 36 })
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    enquiryId: varchar("enquiry_id", { length: 36 }).references(
      () => enquiries.id,
      { onDelete: "set null" },
    ),
    clientId: varchar("client_id", { length: 36 }).references(
      () => clients.id,
      { onDelete: "set null" },
    ),
    name: varchar("name", { length: 200 }).notNull(),
    status: projectStatus("status")
      .default("planned")
      .notNull(),
    stageId: varchar("stage_id", { length: 36 }).references(() => projectStages.id, { onDelete: "restrict" }),
    progress: integer("progress").default(0).notNull(),
    // Unguessable id for the client's read-only tracking page (/track/<token>).
    trackingToken: varchar("tracking_token", { length: 64 })
      .notNull()
      .$defaultFn(() => Buffer.from(crypto.getRandomValues(new Uint8Array(32))).toString("base64url")),
    startedAt: date("started_at"),
    dueAt: date("due_at"),
    quotedAmount: numeric("quoted_amount", { precision: 12, scale: 2 }),
    currency: char("currency", { length: 3 }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull()
      .$onUpdate(() => new Date()),
  },
  (table) => [
    index("projects_status_idx").on(table.status),
    index("projects_enquiry_idx").on(table.enquiryId),
    index("projects_client_idx").on(table.clientId),
    uniqueIndex("projects_tracking_token_uidx").on(table.trackingToken),
  ],
);

export const projectUpdates = pgTable(
  "project_updates",
  {
    id: varchar("id", { length: 36 })
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    projectId: varchar("project_id", { length: 36 })
      .notNull()
      .references(() => projects.id, { onDelete: "cascade" }),
    title: varchar("title", { length: 200 }).notNull(),
    body: text("body"),
    stageId: varchar("stage_id", { length: 36 }).references(() => projectStages.id, { onDelete: "set null" }),
    // Internal notes stay off the client's tracking page.
    visibleToClient: boolean("visible_to_client").default(true).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("project_updates_project_idx").on(table.projectId, table.createdAt)],
);

// Checklist items per project and stage, shown in the client portal.
export const projectTasks = pgTable(
  "project_tasks",
  {
    id: varchar("id", { length: 36 })
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    projectId: varchar("project_id", { length: 36 })
      .notNull()
      .references(() => projects.id, { onDelete: "cascade" }),
    stageId: varchar("stage_id", { length: 36 })
      .notNull()
      .references(() => projectStages.id, { onDelete: "cascade" }),
    label: varchar("label", { length: 200 }).notNull(),
    done: boolean("done").default(false).notNull(),
    position: integer("position").default(0).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("project_tasks_project_idx").on(table.projectId, table.stageId)],
);

// Approved designs and delivered files shared with the client (links).
export const projectFiles = pgTable(
  "project_files",
  {
    id: varchar("id", { length: 36 })
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    projectId: varchar("project_id", { length: 36 })
      .notNull()
      .references(() => projects.id, { onDelete: "cascade" }),
    kind: varchar("kind", { length: 60 }).notNull(),
    title: varchar("title", { length: 200 }).notNull(),
    url: varchar("url", { length: 2000 }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("project_files_project_idx").on(table.projectId)],
);

// Feedback thread between the client (portal) and the team (admin).
export const portalMessages = pgTable(
  "portal_messages",
  {
    id: varchar("id", { length: 36 })
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    projectId: varchar("project_id", { length: 36 })
      .notNull()
      .references(() => projects.id, { onDelete: "cascade" }),
    fromClient: boolean("from_client").notNull(),
    body: text("body").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("portal_messages_project_idx").on(table.projectId, table.createdAt)],
);

export const expenses = pgTable(
  "expenses",
  {
    id: varchar("id", { length: 36 })
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    description: varchar("description", { length: 200 }).notNull(),
    category: varchar("category", { length: 60 }),
    amount: numeric("amount", { precision: 12, scale: 2 }).notNull(),
    currency: char("currency", { length: 3 }).notNull(),
    projectId: varchar("project_id", { length: 36 }).references(
      () => projects.id,
      { onDelete: "set null" },
    ),
    incurredOn: date("incurred_on").defaultNow().notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("expenses_incurred_on_idx").on(table.incurredOn)],
);

export const payments = pgTable(
  "payments",
  {
    id: varchar("id", { length: 36 })
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    projectId: varchar("project_id", { length: 36 })
      .notNull()
      .references(() => projects.id, { onDelete: "restrict" }),
    provider: varchar("provider", { length: 40 }).notNull(),
    providerReference: varchar("provider_reference", { length: 190 }),
    status: paymentStatus("status")
      .default("pending")
      .notNull(),
    amount: numeric("amount", { precision: 12, scale: 2 }).notNull(),
    currency: char("currency", { length: 3 }).notNull(),
    paidAt: timestamp("paid_at", { withTimezone: true }),
    description: varchar("description", { length: 200 }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("payments_project_idx").on(table.projectId),
    index("payments_status_idx").on(table.status),
    uniqueIndex("payments_provider_reference_uidx").on(
      table.provider,
      table.providerReference,
    ),
  ],
);

export const auditEvents = pgTable(
  "audit_events",
  {
    id: varchar("id", { length: 36 })
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    actorId: varchar("actor_id", { length: 36 }),
    action: varchar("action", { length: 120 }).notNull(),
    subjectType: varchar("subject_type", { length: 80 }).notNull(),
    subjectId: varchar("subject_id", { length: 36 }).notNull(),
    details: text("details"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("audit_events_subject_idx").on(
      table.subjectType,
      table.subjectId,
    ),
    index("audit_events_actor_idx").on(table.actorId),
  ],
);
