import "server-only";

import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

import { getServerEnvironment } from "@/lib/env";

import * as schema from "./schema";

type Database = NodePgDatabase<typeof schema>;

const globalForDatabase = globalThis as typeof globalThis & {
  noxeraDatabase?: Database;
  noxeraPgPool?: Pool;
};

export function getDatabase(): Database {
  if (globalForDatabase.noxeraDatabase) {
    return globalForDatabase.noxeraDatabase;
  }

  const { DATABASE_URL } = getServerEnvironment();
  const pool = new Pool({
    connectionString: DATABASE_URL,
    max: 10,
    keepAlive: true,
  });
  const database = drizzle(pool, { schema });

  if (process.env.NODE_ENV !== "production") {
    globalForDatabase.noxeraPgPool = pool;
    globalForDatabase.noxeraDatabase = database;
  }

  return database;
}
