# Architecture

## System overview

```
                         ┌──────────────────────┐
                         │   Next.js (Vercel)   │
                         │  App Router, RSC,    │
                         │  API routes, ISR      │
                         └──────┬───────┬───────┘
                                │       │
                    reads/writes│       │enqueues jobs
                                ▼       ▼
                    ┌────────────┐   ┌────────────┐
                    │ PostgreSQL │   │   Redis     │
                    │ (Prisma)   │   │ cache + BullMQ queue
                    └────────────┘   └─────┬──────┘
                                            │ dequeues
                                            ▼
                                 ┌───────────────────┐
                                 │  Worker process     │
                                 │  (Railway/Fly/ECS)  │
                                 │  src/workers/index.ts│
                                 └─────┬───────┬───────┘
                                       │       │
                             ┌─────────┘       └─────────┐
                             ▼                             ▼
                     ┌───────────────┐            ┌───────────────┐
                     │  OpenAI API    │            │  Cloudinary    │
                     │  Whisper +     │            │  video store + │
                     │  GPT-4o        │            │  transcode     │
                     └───────────────┘            └───────────────┘
```

**Why a separate worker process instead of doing everything in a Vercel function:** transcription + multi-step LLM calls for a long video can run past serverless function time limits, and FFmpeg-based processing needs a persistent filesystem. The web app only ever *enqueues* work (`enqueueVideoProcessing`) and reads status; the worker (deployed anywhere that supports long-running Node processes) does the actual pipeline work in `src/lib/ai/pipeline.ts`.

## Data flow: video → published page

1. **Import** — `POST /api/videos` creates a `Video` row (`status: PENDING`), then enqueues a BullMQ job with the source URL.
2. **Transcribe** — `transcribeVideo()` calls Whisper, stores a `Transcript` (full text + timestamped segments).
3. **Analyze** — `analyzeVideo()` calls GPT-4o with a strict JSON schema (validated via Zod) to produce summary, topics, entities, sentiment, chapters. Chapters are written to their own table so the video player can jump to them.
4. **Generate article** — `generateArticle()` calls GPT-4o again with the transcript + analysis to produce a full SEO article: title, meta description, Markdown body, FAQ, keywords, and a computed SEO score. JSON-LD, OpenGraph, and Twitter Card data are generated alongside it.
5. **Publish** — `Video.status` moves to `READY`, `publishedAt` is set. The video and article each get a public page (`/video/[slug]`, `/article/[slug]`) with real `generateMetadata()` output, and both are included in `sitemap.ts` on the next request.

Every stage writes to the database *before* moving to the next status, so a crash mid-pipeline can be resumed from the last completed stage rather than reprocessing from scratch (see `Video.status` enum in `schema.prisma`).

## Multi-tenancy

Every content-bearing table (`Video`, `Article` via video, `UsageRecord`, `Webhook`) hangs off `Workspace`, not `User` directly — a `WorkspaceMember` join table gives users roles (`MEMBER` / `ADMIN` / `OWNER`) per workspace. This is what makes team seats and per-workspace billing/usage limits possible without restructuring later.

## AI credit accounting

`Workspace.aiCreditsUsed` / `aiCreditsLimit` gate the `/api/ai/generate` regenerate endpoint (`402 Payment Required` once exhausted). Every pipeline run writes a `UsageRecord` row, which is what the dashboard's "AI credits" stat and future usage-based billing reconcile against.

## What's implemented vs. stubbed

| Area | Status |
|---|---|
| Data model (full pipeline, billing, admin) | ✅ Complete |
| Landing, auth, dashboard, library, video, article, categories, search, pricing, settings, profile, analytics, admin, 404 pages | ✅ Built, using representative mock data where a live DB isn't seeded |
| AI pipeline (transcribe → analyze → write) | ✅ Real OpenAI calls, Zod-validated |
| Background worker (BullMQ) | ✅ Implemented |
| Auth (NextAuth: credentials + Google) | ✅ Implemented |
| Rate limiting, security headers, RBAC middleware | ✅ Implemented |
| Sitemap / robots.txt | ✅ Auto-generated from DB |
| Stripe checkout + webhook handling | ⚠️ Webhook handler implemented; checkout session creation route not yet built |
| Cloudinary direct upload from browser | ⚠️ Server helper exists (`uploadVideo`); signed browser upload widget not yet wired into the Library page |
| FFmpeg waveform/resolution/thumbnail extraction | ⚠️ Stubbed — Cloudinary's `eager` transforms cover thumbnails; waveform peaks generation not implemented |
| Video player (subtitles, PiP, speed control) | ⚠️ UI shell built; not wired to a real media element/HLS stream |
| Team workspace switcher UI | ⚠️ Data model supports it; no UI yet |
| Referral system | ❌ Not started |
| Unit/integration tests | ❌ Not started (Vitest configured, no tests written) |
| OpenAPI spec | ❌ Not started — see `docs/API.md` for a hand-written reference instead |

## Scaling notes (for "millions of videos" scale)

- Swap the `ILIKE`-based search in `/api/search` for Postgres full-text search (`tsvector` + GIN index) or an external index (Meilisearch/Algolia) once the `Video`/`Article` tables pass ~100k rows.
- `Video.slug` and `Article.slug` are indexed/unique for O(1) page lookups; add a composite `(workspaceId, status, createdAt)` index on `Video` for the dashboard/library queries once real traffic patterns are known.
- Cache dashboard aggregates (`db.video.count`, view sums) in Redis with a short TTL (`cached()` helper in `src/lib/redis.ts`) rather than querying live on every dashboard load.
- Use ISR (`revalidate`) on `/video/[slug]` and `/article/[slug]` rather than fully dynamic rendering — content changes infrequently after publish.
