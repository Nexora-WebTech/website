# Nexora Webtech

Next.js application for Nexora's public website and private business dashboard.

## Local setup

1. Install packages with `pnpm install`.
2. Copy `.env.example` to `.env.local`, add a real PostgreSQL connection URL,
   and add the publishable and secret keys from your Clerk application.
3. Run `pnpm dev` and open <http://localhost:3000>.

The client portal at `/portal` requires a signed-in Clerk user. The admin route
remains intentionally unavailable until its separate staff authorization is connected.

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
