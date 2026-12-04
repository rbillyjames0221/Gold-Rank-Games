# Deployment and Production Activation

> Source code is not the same as a live account service. Do not advertise account registration until infrastructure is verified.

## Hosting

Use the GitHub repository `rbillyjames0221/Gold-Rank-Games`. Vercel framework: Next.js, Node 24.x, server location preferably SIN1. Set the production branch only after preview checks.

## Required environment

| Variable | Purpose | Required |
| --- | --- | --- |
| `DATABASE_URL` | PostgreSQL connection (Neon suggested) | CMS + accounts |
| `PAYLOAD_SECRET` | Strong random secret (32+ bytes) | CMS + accounts |
| `NEXT_PUBLIC_SITE_URL` | Exact site origin, e.g. `https://yourdomain.tld` | Links, CSRF, OAuth future |
| `BLOB_READ_WRITE_TOKEN` | Persistent media uploads | CMS production |
| `RESEND_API_KEY` | Verification and reset email | Live registration |
| `EMAIL_FROM` | Verified sender domain | Live registration |

**Never commit secrets.** Store separately for Development, Preview and Production as appropriate. Provide canonical public URL in `NEXT_PUBLIC_SITE_URL`; avoid using the suggested domain until owned and connected.

## Production steps

1. Provision a **dedicated** Neon/PostgreSQL database (do not reuse the databases of unrelated user projects).
2. Configure `DATABASE_URL` and `PAYLOAD_SECRET` in Vercel for the intended environment.
3. Run reviewed database migrations.
4. Connect Vercel Blob; verify the `media` upload collection persists in Blob across deploys.
5. Bootstrap the first CMS administrator using temporary one-time credentials.
6. Configure Resend with a sender domain that is verified and actually owned by Gold Rank Games.
7. Finalize Privacy Policy, Terms, account deletion/export rights, incident handling, and abuse controls.
8. Set email sender details and publish the account registration UI.
9. Test the full email flow, login, logout, password recovery and CMS permission boundaries.
10. Smoke test mobile/desktop pages, SEO, accessibility and build logs.
11. Set monitoring and backups, deploy tested version to production.

## Safety

- Signup API intentionally returns 503 if database, secret or verified sender configuration is missing.
- Never expose a public path to staff administration account creation.
- A first admin can only be bootstrapped when no other admin exists.
- Do not publish draft content.
- Media without persistent object storage is unsuitable for production.
- Test auth cookies and CSRF handling on the actual deployment domain.
- Implement platform rate-limiting and bot protection before broad public launch.

## Vercel project

Project slug: `gold-rank-games`. Preview and production domains are assigned by Vercel. There is no need to enter credentials into the Git repository.

## QA scripts

```bash
npm install
npm run check
npm run lint
npm run build
npm run test
npm run test:e2e
```
