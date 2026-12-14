# Nexora Webtech

Next.js application for Nexora's public website and private business dashboard.

## Local setup

1. Install packages with `pnpm install`.
2. Copy `.env.example` to `.env.local` and add a real PostgreSQL connection URL.
3. Run `pnpm dev` and open <http://localhost:3000>.

The admin route is intentionally unavailable until authentication is connected
to the chosen PostgreSQL environment.

## Commands

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm lint` | Run ESLint |
| `pnpm typecheck` | Check TypeScript |
| `pnpm build` | Create a production build |
| `pnpm db:generate` | Generate a migration from the schema (no database needed) |
| `pnpm db:migrate` | Apply pending migrations (needs `DATABASE_URL`) |
| `pnpm db:studio` | Open Drizzle Studio (needs `DATABASE_URL`) |

Read [the architecture guide](docs/architecture.md) before adding backend code
and [the contribution guide](CONTRIBUTING.md) before starting a feature branch.
