ALTER TABLE "enquiries" ADD COLUMN "source" varchar(40);--> statement-breakpoint
ALTER TABLE "enquiries" ADD COLUMN "external_ref" varchar(120);--> statement-breakpoint
CREATE UNIQUE INDEX "enquiries_source_ref_uidx" ON "enquiries" USING btree ("source","external_ref");