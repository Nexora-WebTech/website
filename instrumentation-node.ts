// Node.js only: applies any pending migrations from ./drizzle so a fresh
// deploy never serves pages against an old schema.
import path from "node:path";

import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { Pool } from "pg";

import { logError, redactDatabaseErrorsInConsole } from "./lib/log";

async function runMigrations() {
  if (!process.env.DATABASE_URL) return;
  const pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 1 });
  try {
    await migrate(drizzle(pool), { migrationsFolder: path.join(process.cwd(), "drizzle") });
    console.log("Database migrations are up to date.");
  } catch (error) {
    // Keep the public site up; admin pages will show the database error.
    logError("Database migration failed:", error);
  } finally {
    await pool.end();
  }
}

redactDatabaseErrorsInConsole();
await runMigrations();
