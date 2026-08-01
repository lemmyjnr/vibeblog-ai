# Deployment Guide

## Overview

The app has two deployable pieces:

1. **Web app** (Next.js) — deploy to Vercel.
2. **Worker** (`src/workers/index.ts`) — deploy to a platform that supports long-running Node processes (Railway, Render, Fly.io, or an ECS/Fargate task). Vercel functions are not suitable for the worker — pipeline runs (transcription + two LLM calls) can take longer than serverless execution limits allow.

Both connect to the same PostgreSQL and Redis instances.

## 1. Provision infrastructure

- **PostgreSQL** — Neon, Supabase, RDS, or Railway Postgres all work. Copy the connection string into `DATABASE_URL`.
- **Redis** — Upstash (serverless-friendly, works well with Vercel) or Railway Redis. Copy into `REDIS_URL`.
- **Cloudinary** — create an account, grab `CLOUDINARY_CLOUD_NAME` / `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET` from the dashboard.
- **OpenAI** — create an API key with access to Whisper and GPT-4o.
- **Stripe** — create a product with Pro and Enterprise prices; note the price IDs and your webhook signing secret.

## 2. Environment variables

Copy `.env.example` to `.env` and fill in every value. In Vercel, add the same variables under Project Settings → Environment Variables (for Production, Preview, and Development as appropriate). Add them to your worker host the same way.

`AUTH_SECRET` should be generated with:

```bash
openssl rand -base64 32
```

## 3. Database migration

Run once against your production database (from a machine with `DATABASE_URL` set, or via a CI step):

```bash
npx prisma migrate deploy
```

Do **not** use `prisma db push` in production — use versioned migrations (`migrate dev` locally to generate them, `migrate deploy` in CI/CD).

## 4. Deploy the web app (Vercel)

```bash
vercel link
vercel env pull .env.local   # sanity-check env vars resolved correctly
vercel --prod
```

Vercel auto-detects Next.js. Build command: `next build` (already the default via `package.json`). No custom output directory needed.

## 5. Deploy the worker

Example using Railway:

```bash
railway init
railway up
railway run npm run worker   # or set the service's start command to `npm run worker`
```

Set the worker service's start command to:

```
npm run worker
```

Make sure the worker has network access to Postgres, Redis, OpenAI, and Cloudinary — same env vars as the web app.

## 6. Stripe webhook

Point a webhook endpoint at `https://<your-domain>/api/webhooks/stripe`, subscribed to at least:

- `checkout.session.completed`
- `customer.subscription.deleted`
- `invoice.payment_failed`

Copy the signing secret into `STRIPE_WEBHOOK_SECRET` on the web app's environment (this route runs on the web app, not the worker).

## 7. Post-deploy checklist

- [ ] `npx prisma migrate deploy` ran successfully against production DB
- [ ] `/sitemap.xml` and `/robots.txt` resolve
- [ ] Test login (credentials + Google OAuth callback URL matches your production domain)
- [ ] Trigger a test video import end-to-end and confirm the worker picks up the job (check Redis queue depth, worker logs)
- [ ] Stripe test-mode checkout completes and `Subscription.status` updates via webhook
- [ ] Set up log/error monitoring (Sentry or similar) on both web and worker processes

## Deploying to Netlify instead of Vercel

The app works on Netlify's Next.js Runtime too, with three things to get right:

1. **Set every env var from `.env.example` in Netlify's dashboard first** (Site configuration → Environment variables), *especially* `DATABASE_URL`. Several routes (like `/sitemap.xml`) query the database at build time to prerender — without a reachable `DATABASE_URL`, the build fails. (`sitemap.ts` now catches this and falls back to static routes only, but a real `DATABASE_URL` is still required for the rest of the app to function.)
2. **`prisma generate` must run after `npm install`.** This repo's `package.json` includes `"postinstall": "prisma generate"` so Netlify's build picks it up automatically — don't remove it.
3. **The worker does not run on Netlify.** `src/workers/index.ts` is a long-running BullMQ process and Netlify only runs short-lived serverless functions. Deploy the worker separately (Railway/Render/Fly — see above) pointed at the same `DATABASE_URL`/`REDIS_URL`. Without it running somewhere, videos will get stuck in `PENDING`/`IMPORTING` since nothing ever processes the queue.

4. **Don't set a manual `publish` directory in `netlify.toml`.** The `@netlify/plugin-nextjs` runtime manages the publish directory itself; setting it explicitly causes a "publish directory is pointing to the base directory of your site" build failure. If Netlify's deploy log flags the plugin as outdated, go to **Site configuration → Build & deploy → Netlify plugins**, remove `@netlify/plugin-nextjs`, and let Netlify re-detect/re-install the latest version (it auto-attaches once it sees a Next.js project).

If a build still fails after this, expand the failed step in Netlify's deploy log (or run `netlify build` locally with the Netlify CLI) to get the real error — "Failed" alone doesn't say what broke.

## Local development

```bash
docker compose up --build
```

This starts the web app, worker, Postgres, and Redis together — useful for testing the full pipeline locally before deploying.
