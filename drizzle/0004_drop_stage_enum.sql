ALTER TABLE "project_updates" DROP COLUMN "stage";--> statement-breakpoint
ALTER TABLE "projects" DROP COLUMN "stage";--> statement-breakpoint
DROP TYPE "public"."project_stage";