# Contributing

## Branch workflow

`master` should stay in a deployable state. Normal work happens in short-lived
branches and is merged after review.

1. Update `master`.
2. Create a branch named for one outcome, for example
   `feat/enquiry-form` or `feat/admin-leads`.
3. Keep unrelated changes out of that branch.
4. Run `pnpm lint`, `pnpm typecheck`, and `pnpm build`.
5. Open a pull request that explains what changed and how it was verified.
6. Merge after review, then delete the branch.

Use `feat/` for user-facing work, `fix/` for corrections, and `chore/` for
tooling or architecture. Large features should be split into reviewable slices
instead of living on one long-running branch.

## Database changes

Change `lib/db/schema.ts`, then generate a migration with `pnpm db:generate`.
Review the generated SQL and commit it with the schema change. Applying a
migration requires a real `DATABASE_URL` and should be done deliberately with
`pnpm db:migrate`.
