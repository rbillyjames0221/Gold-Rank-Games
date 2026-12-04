# Gold Rank Games — Official Studio Website

The official web platform for **Gold Rank Games**: an editorial game studio website, first-party Gold Rank account registration, and a protected content management system.

> **Status:** The development branch contains the initial implementation. CMS, media uploads, and live account registration require production infrastructure before launch.

## Stack

- **Next.js 16 + React 19 + TypeScript** — server-rendered website.
- **Tailwind CSS 4 + Motion + shadcn-ready UI primitives** — responsive design and accessible animation.
- **Payload CMS 3** — protected game/news/pages/careers/media editing and editor roles.
- **PostgreSQL (Neon recommended)** — content, accounts, and messages.
- **Vercel Blob** — persistent uploaded images and videos.
- **Resend** — account verification and password recovery.
- **Vercel** — deployments from the connected GitHub repository.

## Product routes

| Public | CMS / accounts |
| --- | --- |
| `/` — studio landing | `/admin` — Payload CMS (staff only) |
| `/games`, `/games/[slug]` | `/account/register` — new Gold Rank ID |
| `/news`, `/news/[slug]` | `/account/login` — sign-in |
| `/about`, `/careers`, `/community` | `/account` — member dashboard |
| `/press`, `/contact` | `/account/forgot-password`, `/account/reset-password` |
| `/privacy`, `/terms` | `/api/members/*` — Payload auth endpoints |

The site intentionally publishes **no invented game releases, staff members, statistics or testimonials**. CMS editors add approved content.

## Local setup

Prerequisites: Node.js **24.x**, npm and a PostgreSQL database.

```bash
npm install
cp .env.example .env.local
# Fill required keys; see docs/DEPLOYMENT.md.
npm run cms:importmap
npm run cms:migrate
npm run dev
```

Open `http://localhost:3000`.

**Bootstrap the first administrator:** after migrating the database, set `ADMIN_BOOTSTRAP_EMAIL` and a strong `ADMIN_BOOTSTRAP_PASSWORD` (16+ characters) in your environment, then run `npm run cms:bootstrap`. It is single-use: once an admin exists, it stops. Clear those credentials afterward.

To preserve security, public registration is not activated until **database, Payload secret, Resend API key, and verified sender address** are all configured. Draft legal pages require review before public signups are announced.

## Commands

```bash
npm run dev               # local development
npm run build             # production build
npm run check             # TypeScript
npm run lint              # ESLint
npm run test              # Vitest unit tests
npm run test:e2e          # Playwright browser tests
npm run cms:types         # regenerate Payload types
npm run cms:importmap     # regenerate Payload admin import map
npm run cms:migrate       # apply reviewed CMS migrations
```

## Content ownership and design

The first provided logo is the standalone studio emblem; the second is the full studio wordmark. Optimized original-on-black assets live in `public/branding`. The site is white-led with careful gold details and dark game spotlight sections.

Read `docs/ARCHITECTURE.md`, `docs/CMS_GUIDE.md`, `docs/DEPLOYMENT.md`, and `docs/DESIGN_SYSTEM.md` before substantial changes.

## Security principles

- Separate `admins` and `members` collections; public members cannot access CMS.
- Public registration uses a dedicated server endpoint rather than exposing unrestricted CMS account creation.
- Passwords are handled by Payload auth. Email verification is required.
- Real secrets belong in Vercel environment variables, never Git.
- New pages and games publish only when explicitly set to **published**.
- Production launch requires anti-abuse review, verified email, approved legal copy, monitoring, and functional smoke tests.

Copyright © Gold Rank Games.
