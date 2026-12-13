import "server-only";

import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

import { getServerEnvironment } from "@/lib/env";

import * as schema from "./schema";

type Database = NodePgDatabase<typeof schema>;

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
  const database = drizzle(pool, { schema });

  if (process.env.NODE_ENV !== "production") {
    globalForDatabase.nexoraPgPool = pool;
    globalForDatabase.nexoraDatabase = database;
  }

  return database;
}
