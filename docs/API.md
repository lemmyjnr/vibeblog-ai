# API Reference

Base URL: `https://<your-domain>/api`

All routes except `GET /api/videos/[id]` (public video detail) and `GET /api/search` (public search) require an authenticated session (NextAuth cookie) or, for programmatic access, an API key created in **Settings → API keys** passed as `Authorization: Bearer <key>`.

> Full OpenAPI/Swagger spec is not yet generated — this is a hand-written reference for the routes currently implemented in `src/app/api/`.

## Videos

### `GET /api/videos?workspaceId=<id>`
List the 50 most recent videos in a workspace.

**Response `200`**
```json
{ "videos": [ { "id": "...", "title": "...", "status": "READY", "article": { "slug": "...", "seoScore": 94 } } ] }
```

### `POST /api/videos`
Create a video record and (if `sourceUrl` is provided) enqueue the AI pipeline.

**Body**
```json
{
  "title": "Scaling a Next.js App to 1M Users",
  "sourceType": "UPLOAD",
  "sourceUrl": "https://res.cloudinary.com/.../raw_interview.mp4",
  "workspaceId": "cksz..."
}
```
`sourceType` is one of `UPLOAD | YOUTUBE_AUTHORIZED | VIMEO_AUTHORIZED | URL_IMPORT`.

**Response `201`** → `{ "video": { ... } }`
Rate limited to 10 requests/min per user.

### `GET /api/videos/[id]`
Full video detail including transcript, analysis, article, and chapters.

### `DELETE /api/videos/[id]`
Deletes a video (cascades to transcript/analysis/article/chapters). Writes an `AuditLog` entry.

## AI pipeline

### `POST /api/ai/generate`
Manually (re)runs the full pipeline for a video — used by the admin panel's "Regenerate AI" action.

**Body**
```json
{ "videoId": "cksz...", "audioUrl": "https://..." }
```

**Response `200`** → `{ "article": { ... } }`
**`402`** if the workspace has exhausted its AI credit limit.
**`429`** if rate limited (5 requests/min per user).

## Articles

### `GET /api/articles/[id]`
Returns an article with its parent video's title/slug/thumbnail.

## Search

### `GET /api/search?q=<query>&category=<slug>&sort=newest|oldest|popular|trending`
Public search across published videos. Returns up to 30 results.

## Webhooks (incoming)

### `POST /api/webhooks/stripe`
Stripe webhook receiver. Verifies the `stripe-signature` header against `STRIPE_WEBHOOK_SECRET`. Handles `checkout.session.completed`, `customer.subscription.deleted`, `invoice.payment_failed`.

## Webhooks (outgoing)

Workspaces can register outgoing webhooks (`Webhook` model) that fire on events such as `video.ready` and `article.published`. Delivery worker is not yet implemented — the model and settings-page UI exist; firing the actual HTTP callbacks on pipeline completion is a follow-up.

## Auth

### `GET|POST /api/auth/[...nextauth]`
Standard NextAuth.js route handling credentials and Google OAuth sign-in, session, and callback flows.

## Error format

All error responses follow:
```json
{ "error": "message or Zod flatten() output" }
```

| Status | Meaning |
|---|---|
| 400 | Missing required parameter |
| 401 | Not authenticated |
| 402 | AI credit limit reached |
| 404 | Resource not found |
| 422 | Validation failed (Zod) |
| 429 | Rate limited |
