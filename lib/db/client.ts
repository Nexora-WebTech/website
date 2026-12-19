import "server-only";

import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

import { getServerEnvironment } from "@/lib/env";
import { logError } from "@/lib/log";

import * as schema from "./schema";

type Database = NodePgDatabase<typeof schema>;

// Kept on globalThis so dev hot reloads reuse one pool instead of leaking a new
// one on every edit. In production the module is loaded once, but caching here
// too means every call shares the same pool rather than opening a new one.
const globalForDatabase = globalThis as typeof globalThis & {
  nexoraDatabase?: Database;
  nexoraPgPool?: Pool;
};

export function getDatabase(): Database {
  if (globalForDatabase.nexoraDatabase) {
    return globalForDatabase.nexoraDatabase;
  }

  const { DATABASE_URL } = getServerEnvironment();
  const pool = new Pool({
    connectionString: DATABASE_URL,
    max: 10,
    keepAlive: true,
  });

  // An idle client can lose its connection (database restart, network blip).
  // pg reports that as an "error" event on the pool; without a listener Node
  // treats it as unhandled and the whole server process exits.
  pool.on("error", (error) => {
    logError("PostgreSQL pool error on an idle client:", error);
  });

  const database = drizzle(pool, { schema });

  globalForDatabase.nexoraPgPool = pool;
  globalForDatabase.nexoraDatabase = database;

  return database;
}
