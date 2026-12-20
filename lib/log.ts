type SafeError = {
  name: string;
  code?: string;
  constraint?: string;
  table?: string;
  message: string;
  cause?: string;
  stack?: string;
};

type Fields = Record<string, unknown>;

const EMAIL = /[^\s<>"'(),;:@]+@[^\s<>"'(),;:@]+\.[^\s<>"'(),;:@]+/g;

function clean(message: string, isPg: boolean) {
  const base = message.split(/\nparams:/, 1)[0].replace(EMAIL, "<email>");
  return (isPg ? base.replace(/"[^"]*"/g, '"…"') : base).slice(0, 500);
}

const str = (value: unknown) => (typeof value === "string" && value ? value : undefined);
const isPgError = (value: unknown): value is Fields =>
  typeof value === "object" && value !== null && typeof (value as Fields).code === "string" && typeof (value as Fields).severity === "string";

export function isDatabaseError(error: unknown): boolean {
  if (!(error instanceof Error)) return false;
  const source = error as unknown as Fields;
  return ("query" in source && "params" in source) || isPgError(error) || isPgError(source.cause);
}

export function pgCode(error: unknown): string | undefined {
  if (isPgError(error)) return str(error.code);
  const cause = (error as { cause?: unknown } | null)?.cause;
  return isPgError(cause) ? str(cause.code) : undefined;
}

export function safeError(error: unknown): SafeError {
  if (!(error instanceof Error)) return { name: typeof error, message: "non-Error value thrown" };
  const source = error as unknown as Fields;
  const pg = isPgError(source.cause) ? source.cause : isPgError(source) ? source : undefined;
  const cause = source.cause instanceof Error ? source.cause : undefined;
  const pgIsCause = pg !== undefined && pg === source.cause;
  return {
    name: error.name === "Error" && error.constructor.name ? error.constructor.name : error.name,
    code: str(pg?.code),
    constraint: str(pg?.constraint),
    table: str(pg?.table),
    message: clean(error.message, pg !== undefined && !pgIsCause),
    cause: cause ? clean(cause.message, pgIsCause) : undefined,
    stack: error.stack?.split("\n").filter((line) => line.trimStart().startsWith("at ")).slice(0, 8).join("\n") || undefined,
  };
}

export function logError(label: string, error: unknown) {
  console.error(label, safeError(error));
}

export function redactDatabaseErrorsInConsole() {
  const original = console.error;
  console.error = (...args: unknown[]) => original(...args.map((arg) => (isDatabaseError(arg) ? safeError(arg) : arg)));
}
