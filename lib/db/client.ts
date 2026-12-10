import "server-only";

import { drizzle, type MySql2Database } from "drizzle-orm/mysql2";
import { createPool, type Pool } from "mysql2/promise";

import { getServerEnvironment } from "@/lib/env";

import * as schema from "./schema";

type Database = MySql2Database<typeof schema>;

const globalForDatabase = globalThis as typeof globalThis & {
  noxeraDatabase?: Database;
  noxeraMysqlPool?: Pool;
};

export function getDatabase(): Database {
  if (globalForDatabase.noxeraDatabase) {
    return globalForDatabase.noxeraDatabase;
  }

  const { DATABASE_URL } = getServerEnvironment();
  const pool = createPool({
    uri: DATABASE_URL,
    connectionLimit: 10,
    enableKeepAlive: true,
  });
  const database = drizzle(pool, { mode: "default", schema });

  if (process.env.NODE_ENV !== "production") {
    globalForDatabase.noxeraMysqlPool = pool;
    globalForDatabase.noxeraDatabase = database;
  }

  return database;
}
