# syntax=docker/dockerfile:1.7
# Production image. Dependencies and Next's build cache live in BuildKit cache
# mounts, so a deploy only redoes what changed, and the runtime image holds
# just Next's standalone server (no dev dependencies, no source).

FROM node:24-slim AS base
ENV PNPM_HOME=/pnpm NEXT_TELEMETRY_DISABLED=1
WORKDIR /app
# Fetch pnpm (the version in package.json's packageManager) once, in a layer
# that's only rebuilt when package.json changes, not on every build.
COPY package.json ./
RUN corepack enable && corepack install

FROM base AS deps
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN --mount=type=cache,id=nexora-pnpm,target=/pnpm/store \
    pnpm config set store-dir /pnpm/store && pnpm install --frozen-lockfile

FROM base AS build
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN --mount=type=cache,id=nexora-next,target=/app/.next/cache pnpm build

FROM node:24-slim AS runner
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0
WORKDIR /app
RUN groupadd -r app && useradd -r -g app app
COPY --from=build --chown=app:app /app/.next/standalone ./
COPY --from=build --chown=app:app /app/.next/static ./.next/static
COPY --from=build --chown=app:app /app/public ./public
# Migrations, applied on start by instrumentation-node.ts.
COPY --from=build --chown=app:app /app/drizzle ./drizzle
USER app
EXPOSE 3000
CMD ["node", "server.js"]
