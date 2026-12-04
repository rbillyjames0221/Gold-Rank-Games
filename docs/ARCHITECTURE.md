# Gold Rank Games Architecture

## Layers

```text
Visitor / Gold Rank ID / Studio Editor
        │
        ├── Public Next.js route group (site) ──► Server-rendered content queries
        │                                           │
        │                                           ▼
        ├── Account registration and contact APIs ─► Payload server API ─► Neon PostgreSQL
        │
        ├── Payload auth REST API /api/members/* ───► Member identity and sessions
        │
        └── /admin ─────────────────────────────────► Payload CMS authoring and media
                                                      │
                                                      ▼
                                             Vercel Blob media (if configured)
```

The `(site)` and `(payload)` route groups isolate public branding/layout from CMS authoring. Content is only read from published collections by public content functions.

## Security boundaries

| Identity | Permissions |
| --- | --- |
| Anonymous visitor | Read published games, articles, jobs, pages and public site settings; send validated contact request |
| Verified Gold Rank member | Sign in and view own profile; cannot enter CMS |
| Editor | Create/edit content and upload media in CMS, cannot manage admins |
| Administrator | Full CMS editorial and administrator access; bootstrap guarded |

`Members` and `Admins` are separate Payload authentication collections; never reuse member credentials as CMS staff permissions.

## Collections

- `admins`: named editors and administrators.
- `members`: first-party Gold Rank IDs, verified email, display name and audit timestamps.
- `games`: slugs, rich text, featured data, galleries, genre, platforms, links and publish state.
- `posts`: dated studio news with drafts and rich text.
- `pages`: CMS-managed informational and legal pages.
- `jobs`: openings and applications.
- `media`: uploaded assets and alt descriptions.
- `contact-messages`: private contact submissions.
- `site-settings`: global studio social/contact data.

## Flow

1. Staff publishes game or news through Payload.
2. Public query reads only `_status=published`.
3. Server renders the current collection.
4. Public URL resolves by unique slug and returns a custom 404 for missing or drafts.

Account registration:
1. Visitor sends POST `/api/account/register`.
2. Server checks origin, content type, payload size, honeypot and validated fields.
3. Server refuses registration if email provider/DB/secrets are not ready.
4. Payload creates a hashed-password member and sends its verification email.
5. User verifies email and signs in via Payload auth.
6. `/account` requests current member identity from Payload.

## Future integrations

Account IDs may later be shared with individual Gold Rank Games game services through explicitly designed OAuth/OIDC flows. Do **not** reuse website session cookies directly as game authentication, and do not assume game account parity already exists.

## Technical debt / production checks

- Verify CMS imports, generated types and schema migrations in configured environment.
- Rate-limit registration, login and contact flows at the platform/API edge; consider Cloudflare Turnstile.
- Finalize legal policies, retention policy, account deletion workflow and support processes before enabling new signups.
- Set up backups, intrusion monitoring, and audit logging.
