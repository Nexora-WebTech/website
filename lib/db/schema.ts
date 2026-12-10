import {
  boolean,
  char,
  decimal,
  index,
  mysqlEnum,
  mysqlTable,
  text,
  timestamp,
  uniqueIndex,
  varchar,
} from "drizzle-orm/mysql-core";

export const enquiries = mysqlTable(
  "enquiries",
  {
    id: varchar("id", { length: 36 }).primaryKey(),
    status: mysqlEnum("status", [
      "new",
      "contacted",
      "qualified",
      "won",
      "lost",
    ])
      .default("new")
      .notNull(),
    name: varchar("name", { length: 160 }).notNull(),
    email: varchar("email", { length: 320 }).notNull(),
    phone: varchar("phone", { length: 40 }),
    company: varchar("company", { length: 160 }),
    serviceInterest: varchar("service_interest", { length: 120 }),
    budget: varchar("budget", { length: 80 }),
    message: text("message").notNull(),
    marketingConsent: boolean("marketing_consent").default(false).notNull(),
    assignedToId: varchar("assigned_to_id", { length: 36 }),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [
    index("enquiries_status_idx").on(table.status),
    index("enquiries_created_at_idx").on(table.createdAt),
    index("enquiries_assigned_to_idx").on(table.assignedToId),
  ],
);

export const enquiryNotes = mysqlTable(
  "enquiry_notes",
  {
    id: varchar("id", { length: 36 }).primaryKey(),
    enquiryId: varchar("enquiry_id", { length: 36 })
      .notNull()
      .references(() => enquiries.id, { onDelete: "cascade" }),
    authorId: varchar("author_id", { length: 36 }).notNull(),
    body: text("body").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [index("enquiry_notes_enquiry_idx").on(table.enquiryId)],
);

export const projects = mysqlTable(
  "projects",
  {
    id: varchar("id", { length: 36 }).primaryKey(),
    enquiryId: varchar("enquiry_id", { length: 36 }).references(
      () => enquiries.id,
      { onDelete: "set null" },
    ),
    name: varchar("name", { length: 200 }).notNull(),
    status: mysqlEnum("status", [
      "planned",
      "active",
      "paused",
      "completed",
      "cancelled",
    ])
      .default("planned")
      .notNull(),
    quotedAmount: decimal("quoted_amount", { precision: 12, scale: 2 }),
    currency: char("currency", { length: 3 }).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [
    index("projects_status_idx").on(table.status),
    index("projects_enquiry_idx").on(table.enquiryId),
  ],
);

export const payments = mysqlTable(
  "payments",
  {
    id: varchar("id", { length: 36 }).primaryKey(),
    projectId: varchar("project_id", { length: 36 })
      .notNull()
      .references(() => projects.id, { onDelete: "restrict" }),
    provider: varchar("provider", { length: 40 }).notNull(),
    providerReference: varchar("provider_reference", { length: 190 }),
    status: mysqlEnum("status", [
      "pending",
      "paid",
      "failed",
      "refunded",
    ])
      .default("pending")
      .notNull(),
    amount: decimal("amount", { precision: 12, scale: 2 }).notNull(),
    currency: char("currency", { length: 3 }).notNull(),
    paidAt: timestamp("paid_at"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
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

export const auditEvents = mysqlTable(
  "audit_events",
  {
    id: varchar("id", { length: 36 }).primaryKey(),
    actorId: varchar("actor_id", { length: 36 }),
    action: varchar("action", { length: 120 }).notNull(),
    subjectType: varchar("subject_type", { length: 80 }).notNull(),
    subjectId: varchar("subject_id", { length: 36 }).notNull(),
    details: text("details"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    index("audit_events_subject_idx").on(
      table.subjectType,
      table.subjectId,
    ),
    index("audit_events_actor_idx").on(table.actorId),
  ],
);
