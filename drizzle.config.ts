import { defineConfig } from "drizzle-kit";

// Only `db:migrate` and `db:studio` connect to the database; `db:generate`
// works from the schema alone, so don't demand a URL for it.
const databaseUrl = process.env.DATABASE_URL;

export default defineConfig({
  dialect: "postgresql",
  schema: "./lib/db/schema.ts",
  out: "./drizzle",
  ...(databaseUrl ? { dbCredentials: { url: databaseUrl } } : {}),
  strict: true,
  verbose: true,
});
