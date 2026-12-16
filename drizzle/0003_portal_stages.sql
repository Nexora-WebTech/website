CREATE TABLE "portal_messages" (
	"id" varchar(36) PRIMARY KEY NOT NULL,
	"project_id" varchar(36) NOT NULL,
	"from_client" boolean NOT NULL,
	"body" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "project_files" (
	"id" varchar(36) PRIMARY KEY NOT NULL,
	"project_id" varchar(36) NOT NULL,
	"kind" varchar(60) NOT NULL,
	"title" varchar(200) NOT NULL,
	"url" varchar(2000) NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "project_stages" (
	"id" varchar(36) PRIMARY KEY NOT NULL,
	"name" varchar(80) NOT NULL,
	"description" text,
	"position" integer NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "project_tasks" (
	"id" varchar(36) PRIMARY KEY NOT NULL,
	"project_id" varchar(36) NOT NULL,
	"stage_id" varchar(36) NOT NULL,
	"label" varchar(200) NOT NULL,
	"done" boolean DEFAULT false NOT NULL,
	"position" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "clients" ADD COLUMN "clerk_user_id" varchar(64);--> statement-breakpoint
ALTER TABLE "payments" ADD COLUMN "description" varchar(200);--> statement-breakpoint
ALTER TABLE "project_updates" ADD COLUMN "stage_id" varchar(36);--> statement-breakpoint
ALTER TABLE "projects" ADD COLUMN "stage_id" varchar(36);--> statement-breakpoint
ALTER TABLE "portal_messages" ADD CONSTRAINT "portal_messages_project_id_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "project_files" ADD CONSTRAINT "project_files_project_id_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "project_tasks" ADD CONSTRAINT "project_tasks_project_id_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "project_tasks" ADD CONSTRAINT "project_tasks_stage_id_project_stages_id_fk" FOREIGN KEY ("stage_id") REFERENCES "public"."project_stages"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "portal_messages_project_idx" ON "portal_messages" USING btree ("project_id","created_at");--> statement-breakpoint
CREATE INDEX "project_files_project_idx" ON "project_files" USING btree ("project_id");--> statement-breakpoint
CREATE INDEX "project_stages_position_idx" ON "project_stages" USING btree ("position");--> statement-breakpoint
CREATE INDEX "project_tasks_project_idx" ON "project_tasks" USING btree ("project_id","stage_id");--> statement-breakpoint
ALTER TABLE "project_updates" ADD CONSTRAINT "project_updates_stage_id_project_stages_id_fk" FOREIGN KEY ("stage_id") REFERENCES "public"."project_stages"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "projects" ADD CONSTRAINT "projects_stage_id_project_stages_id_fk" FOREIGN KEY ("stage_id") REFERENCES "public"."project_stages"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "clients_clerk_user_uidx" ON "clients" USING btree ("clerk_user_id");--> statement-breakpoint
-- Seed the editable pipeline with the stages that used to be hardcoded.
INSERT INTO "project_stages" ("id", "name", "description", "position") VALUES
	(gen_random_uuid()::text, 'Discovery', 'Goals, scope and timeline agreed.', 1),
	(gen_random_uuid()::text, 'Design', 'Layouts and visual direction designed and approved.', 2),
	(gen_random_uuid()::text, 'Development', 'The site is built and shared on a preview link.', 3),
	(gen_random_uuid()::text, 'Review', 'Testing and your feedback before launch.', 4),
	(gen_random_uuid()::text, 'Launch', 'Domain, SSL and go-live.', 5),
	(gen_random_uuid()::text, 'Support', 'Post-launch support and handover.', 6);--> statement-breakpoint
UPDATE "projects" p SET "stage_id" = s."id" FROM "project_stages" s WHERE lower(s."name") = p."stage"::text;--> statement-breakpoint
UPDATE "project_updates" u SET "stage_id" = s."id" FROM "project_stages" s WHERE u."stage" IS NOT NULL AND lower(s."name") = u."stage"::text;
