# VibeBlog AI

Turn authorized video into a transcript, a full SEO article, and a published, indexable page — automatically.

> **Scope note:** this repo is a production-grade *foundation*, not a finished, deployed SaaS. Core architecture, data model, AI pipeline, key pages, and infra are real and wired together. Some breadth items from the original spec (full test suite, OpenAPI spec, referral system, team-workspace UI, FFmpeg waveform extraction) are stubbed — see [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) for what's implemented vs. planned.

## Stack

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS · Prisma + PostgreSQL · Redis + BullMQ · Cloudinary · OpenAI (Whisper + GPT-4o) · Stripe · NextAuth · Docker

## Quickstart

```bash
git clone <your-fork>
cd vibeblog-ai
cp .env.example .env   # fill in DATABASE_URL, OPENAI_API_KEY, etc.
npm install

npx prisma migrate dev --name init
npm run db:seed

npm run dev            # http://localhost:3000
npm run worker         # separate terminal — processes the video/AI queue
```

Or via Docker:

```bash
docker compose up --build
```

Demo login after seeding: `ada@acmemedia.com` / `password123`.

## Project structure

```
src/
  app/
    (marketing)/        Landing page, shared marketing layout + nav
    (auth)/login|register
    (dashboard)/         Dashboard, Library, Settings, Admin, Analytics, Profile
    video/[slug]          Public video page (player, transcript, chapters)
    article/[slug]        Public article page (SEO meta, JSON-LD, FAQ)
    categories/ search/ pricing/
    api/                  REST routes (videos, articles, ai/generate, search, webhooks, auth)
    sitemap.ts robots.ts  Auto-generated SEO infra
    middleware.ts         Auth guarding + security headers
  components/
    ui/                   Design-system primitives (Button, Card, Badge, Input...)
    layout/                Navs, sidebar, topbar
    dashboard/              Stat cards, performance chart
  lib/
    ai/pipeline.ts          Whisper transcription -> GPT-4o analysis -> article generation
    db.ts redis.ts cloudinary.ts stripe.ts auth.ts rate-limit.ts
  workers/index.ts          BullMQ worker — long-running video/AI jobs, run out-of-band from web
prisma/
  schema.prisma            Full data model
  seed.ts                  Demo data
docs/
  ARCHITECTURE.md DEPLOYMENT.md API.md
```

## The pipeline

```
Import (upload / authorized channel connect)
   -> Transcribe (OpenAI Whisper)
   -> Analyze (GPT-4o: topics, entities, sentiment, chapters)
   -> Generate article (GPT-4o: SEO title, meta, 1000-2000 word body, FAQ, JSON-LD)
   -> Publish (dedicated /video and /article pages, sitemap regenerated)
```

Each stage persists its result and updates `Video.status`, so a failed job resumes from its last completed stage rather than restarting from scratch. See `src/lib/ai/pipeline.ts`.

## Design system

One recurring visual motif ties the product together: a gradient "signal" (indigo → violet → cyan) rendered as an animated waveform wherever the product is actively "listening" or "thinking" — the hero, the player, loading states. Everything else stays restrained: near-black/near-white surfaces, glass panels used sparingly, no gradient-on-everything. Tokens live in `tailwind.config.ts` and `src/app/globals.css`.

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Next.js dev server |
| `npm run worker` | Start the BullMQ background worker |
| `npm run db:migrate` | Run Prisma migrations |
| `npm run db:seed` | Seed demo workspace/video/article |
| `npm run db:studio` | Open Prisma Studio |
| `npm run lint` / `npm run format` | Lint / format |
| `npm run test` | Run unit tests (Vitest) |

## Docs

- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — system design, data flow, what's built vs. stubbed
- [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) — Vercel + worker deployment, environment variables
- [`docs/API.md`](docs/API.md) — REST API reference

## License

Proprietary — for use only with video content you are authorized to publish.
