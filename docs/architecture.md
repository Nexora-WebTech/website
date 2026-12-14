# Nexora architecture

This document describes where code belongs and how information moves through
the application. It is intentionally small enough for a new contributor to
understand in one sitting.

## The system in one sentence

One Next.js application serves the public website and the private dashboard;
server-only modules validate requests and read or write a managed PostgreSQL
database.

```text
Browser
  |-- public pages --------> Server Components
  |-- enquiry submission --> Server Action
  `-- /admin -------------> authenticated Server Components
                                  |
                                  v
                         server-only data access
                                  |
                                  v
                                PostgreSQL
```

There is no separate Express or NestJS service. Add one only if a future
workload genuinely needs an independent release cycle or runtime.

## Project boundaries

| Location | Responsibility |
| --- | --- |
| `app/(marketing)` | Public pages and the enquiry experience |
| `app/(admin)/admin` | Private business dashboard |
| `app/api` | External callbacks and webhooks only |
| `lib/auth` | Authentication and authorization checks |
| `lib/db` | PostgreSQL connection and versioned schema |
| `lib/data-access` | Future business queries and mutations |
| `drizzle` | Generated SQL migrations committed to Git |

Server Components should call the data-access layer directly. They should not
call this application's own Route Handlers over HTTP. Client Components never
import database, secrets, or authorization modules.

## Security rules

1. `/admin` is locked in three layers:
   - On every production domain, `/admin` has its own Orchard route that only
     signs in members of the Orchard project. Any new domain for the site
     needs the same `/admin` route with Orchard protection.
   - `requireAdmin()` returns 404 unless `ADMIN_ENABLED=true`, which is set on
     production only. PR previews never expose the dashboard.
   - `proxy.ts` refuses Server Action calls outside `/admin`.
   Nothing on the public site links to `/admin`.
2. Clients follow their project at `/track/<token>`, a private, unguessable
   link from the project page. It shows stage, progress and updates marked
   for the client, never money, contact details or internal notes.
3. Every Server Action and Route Handler performs its own authorization check.
   A protected page layout is not sufficient authorization for a mutation.
4. All untrusted input is validated with Zod before it reaches PostgreSQL.
5. Database access stays under `lib/db` and `lib/data-access`, both server-only.
6. Revenue is calculated from confirmed payment rows, never from an editable
   dashboard total.
7. Secrets belong in `.env.local` locally and the hosting platform's secret
   store in production. Only `.env.example` is committed.

## Initial business data

- `enquiries`: form submissions and their sales status
- `enquiry_notes`: internal notes about a lead
- `projects`: work created after an enquiry is accepted
- `payments`: provider-confirmed payments used for revenue reporting
- `audit_events`: a record of important staff actions

Better Auth will own its user, session, and account tables. Those tables should
be generated from the final auth configuration instead of being handwritten.

## Customer flow

```text
Visitor submits form
  -> validate on the server
  -> save an enquiry
  -> notify staff
  -> staff reviews it in /admin
  -> record contact and notes
  -> convert the enquiry to a project
  -> confirmed payments update revenue reports
```

## What is deliberately not configured yet

- A production PostgreSQL provider and credentials
- Better Auth routes and staff invitations
- Email, Chatwoot, and payment-provider integrations
- The enquiry form and admin dashboard UI

Those are feature decisions. This foundation creates safe places for them
without pretending unfinished authentication is functional.

## Migrations

`instrumentation-node.ts` applies pending migrations from `drizzle/` when the
server starts, so deploys never need a manual `db:migrate`. Generate new ones
with `pnpm db:generate` and commit them.
