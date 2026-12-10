import "server-only";

import { z } from "zod";

const serverEnvironmentSchema = z.object({
  DATABASE_URL: z
    .string()
    .regex(/^mysql:\/\//, "DATABASE_URL must be a MySQL connection URL"),
});

let cachedEnvironment:
  | z.infer<typeof serverEnvironmentSchema>
  | undefined;

export function getServerEnvironment() {
  cachedEnvironment ??= serverEnvironmentSchema.parse(process.env);
  return cachedEnvironment;
}
