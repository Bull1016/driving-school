# syntax=docker/dockerfile:1
# =============================================================================
# Drivega — Next.js (standalone output), deployed on Render via Docker.
# Three stages: deps (npm ci) → builder (next build) → runner (node server.js).
# =============================================================================

FROM node:22-alpine AS base
ENV NEXT_TELEMETRY_DISABLED=1

# --- Dependencies -------------------------------------------------------------
FROM base AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

# --- Build ----------------------------------------------------------------------
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# The pages are prerendered, so the public URL must be known at build time
# (metadata, hreflang, sitemap). Render passes its environment variables as
# build args; RENDER_EXTERNAL_URL is the fallback when SITE_URL is unset.
ARG SITE_URL
ARG RENDER_EXTERNAL_URL
RUN npm run build

# --- Runtime ----------------------------------------------------------------------
FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production \
    HOSTNAME=0.0.0.0 \
    PORT=3000

# server.js only needs the standalone output plus the static assets.
COPY --from=builder --chown=node:node /app/public ./public
COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static

# Unprivileged user shipped with the node image.
USER node

# Render injects PORT at runtime (10000 by default); server.js reads it.
EXPOSE 3000
CMD ["node", "server.js"]
