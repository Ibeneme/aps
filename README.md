# ARIAD Psychological Services — website & admin

Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · MongoDB (Mongoose) · Supabase Storage (images only) · GSAP + Lenis · Tiptap v3

## Quick start

```bash
npm install                 # refreshes package-lock.json for the new dependency set
cp .env.example .env.local  # fill in MongoDB, JWT, SMTP and Supabase Storage keys
npm run dev                 # http://localhost:3000 → redirects to /en
```

Verify before deploying:

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # eslint .
npm run build       # next build
```

## Architecture

| Area | Where |
| --- | --- |
| Localized public site (`/en`, `/fr`, `/es`) | `app/[lang]/…` (root layout sets `<html lang>`) |
| Locale routing, lowercase + unprefixed redirects | `proxy.ts` (Next 16's replacement for `middleware.ts`) |
| Legacy URL redirects (`/home`, `/services/autism`, `/blog/:slug/edit`, …) | `next.config.ts → redirects()` |
| UI copy (en/fr/es) | `lib/i18n/dictionaries/*.ts` (typed; fr/es must match the `en` shape) |
| Service / location / FAQ content | `content/services.ts`, `content/locations.ts`, `content/faq.ts` |
| SEO: metadata, hreflang, OG/Twitter, robots | `lib/seo.ts → buildMetadata()` |
| JSON-LD (`@graph`) | `lib/schema.ts`, rendered with `components/seo/JsonLd.tsx` |
| Sitemap / robots / AI brief | `app/sitemap.ts`, `app/robots.ts`, `app/llms.txt/route.ts` |
| Theme (light / dark / system, no flash) | `components/theme/*` + inline script in each root layout |
| Motion (Lenis + GSAP ScrollTrigger) | `components/motion/MotionProvider.tsx` (opt-in via `data-reveal`, `data-reveal-group`, `data-scrub-text`, `data-parallax`) |
| Data layer (MongoDB) | `lib/mongodb.ts`, `lib/models/*`, `lib/data/articles.ts` |
| Image storage (Supabase) | `lib/supabase/storage.ts`, `app/api/uploads/image`, `lib/client/upload.ts` |
| Admin (noindex) | `app/admin/…`, `components/admin/*`, editor in `components/editor/WordEditor.tsx` |

### Design system

Semantic tokens live in `app/globals.css` (`--bg`, `--surface`, `--line`, `--fg`, `--accent`, …) and are exposed to
Tailwind as `bg-surface`, `text-muted`, `border-line`, `bg-accent`, etc. Elevation is expressed with borders and
surface contrast only — every Tailwind shadow utility is removed at the theme level. Typography is Bricolage
Grotesque (`next/font/google`, weights 400–800) with a fixed scale: `text-mega`, `text-display`, `text-h1`,
`text-h2`, `text-h3`, `text-statement`, `text-lead`, `text-eyebrow`.

### Motion & Core Web Vitals

* Hero headlines/images are visible in the server HTML; the intro is a CSS transform-only animation.
* GSAP only animates below-the-fold elements that opt in with data attributes, inside `gsap.context()` +
  `gsap.matchMedia()`, and everything is reverted on route change.
* `prefers-reduced-motion: reduce` disables Lenis, GSAP reveals, parallax and CSS intros.

## Admin

* Sign in at `/admin/login`. Tokens are verified server-side (`/api/auth/me`) — every private API route
  (`/api/articles*`, `/api/inquiries` GET/PATCH/DELETE, `/api/uploads/image`, `/api/revalidate`) requires
  `Authorization: Bearer <token>`.
* First admin: add the email to `ADMIN_EMAILS`, then use “Forgot password” to receive a code and set a password.
  Codes are hashed, expire after 10 minutes and allow 5 attempts.
* Posts are written in the Word-style editor (Home / Insert / Layout / View ribbon). HTML is sanitized on save and
  again on render; the Tiptap JSON is stored for lossless re-editing. Images upload directly from the browser to
  Supabase Storage through a short-lived signed URL (with a progress bar).

## MongoDB migration

All application data (articles, inquiries, admins, OTPs) lives in MongoDB. To copy any remaining posts from the old
Supabase `articles` table (idempotent, upserts by slug):

```bash
node --env-file=.env.local scripts/migrate-supabase-articles.mjs
```

## Supabase keep-alive (every 48 h)

`GET /api/cron/supabase-keepalive` pings Supabase Auth health and runs a 1-row Storage query.

* **Vercel:** `vercel.json` schedules it (`0 6 */2 * *`). Set `CRON_SECRET`; Vercel sends it automatically.
* **Any host:** `.github/workflows/supabase-keepalive.yml` calls it every 2 days. Add repository secrets
  `KEEPALIVE_URL` and `KEEPALIVE_SECRET` (must match the server's `KEEPALIVE_SECRET`).

## Supabase Storage setup

1. Create a bucket (default name `blog-images`). Public is recommended for blog images.
2. Set `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_STORAGE_BUCKET`, `SUPABASE_BUCKET_PUBLIC`.
3. Optionally set a 5 MB file-size limit and the allowed MIME types on the bucket (the API validates both too).
