# System overview

The same file lives in both repositories. If you change one copy, change the other.

Major Amlan's ENT & Allergy Care runs as two separate GitHub repositories and two separate Vercel projects. It is not a monorepo: clone both to work on the whole system.

| Part                               | Repository                                                                                          | Vercel project | Public address                      |
| ---------------------------------- | --------------------------------------------------------------------------------------------------- | -------------- | ----------------------------------- |
| Frontend: React 19 + Vite SPA, bun | [dr_amlan-s_ent_clinic](https://github.com/debbarmaatanu-dev/dr_amlan-s_ent_clinic)                 | frontend       | `https://www.dr-major-amlan-ent.in` |
| Backend: Express 5 API, npm        | [dr_amlan-s_ent_clinic_backend](https://github.com/debbarmaatanu-dev/dr_amlan-s_ent_clinic_backend) | backend        | `https://api.dr-major-amlan-ent.in` |

Each repo has its own docs:

- Frontend: `README.md`, `docs/ARCHITECTURE.md`, `docs/FLOWS_AND_API.md`
- Backend: `README.md`, `docs/ARCHITECTURE.md`
- Both: `AGENTS.md` (rules for AI coding agents, also useful for people) and `docs/COMMIT_CONVENTION.md`

## How the pieces connect

```mermaid
flowchart LR
  Browser[Patient or admin browser] --> FE[www.dr-major-amlan-ent.in<br/>frontend Vercel project]
  Browser --> TS[Cloudflare Turnstile widget]
  Browser --> FA[Firebase Auth<br/>Google sign-in, admin only]
  Browser -->|fetch, cookies| BE[api.dr-major-amlan-ent.in<br/>backend Vercel project]
  BE --> TSV[Cloudflare siteverify]
  BE --> FS[Firestore via Admin SDK]
  BE --> FAA[Firebase Auth Admin<br/>token and session cookie checks]
  FE --> CDN[Cloudinary images]
```

- The browser talks to Firestore only through the backend. The frontend never reads or writes booking data directly.
- Firebase Auth in the browser is used only for the admin's Google sign-in. Right after sign-in the ID token is swapped for an httpOnly session cookie set by the API, and the browser signs out of Firebase.
- `www.` and `api.` are the same site for browsers, so the API's `SameSite=Strict` cookies work. The API must stay on a subdomain of `dr-major-amlan-ent.in`.
- PhonePe online payment is disabled. Its code is kept in `src/preserved/**` (both repos) and `api/payment.preserved/**` (frontend). Only pay-at-clinic booking is live.

## Domains and DNS

DNS is managed at Hostinger (registrar and nameservers).

| Record                          | Points to                 | Purpose                                                    |
| ------------------------------- | ------------------------- | ---------------------------------------------------------- |
| apex `dr-major-amlan-ent.in`    | Vercel (frontend project) | Redirects to `www.` in `vercel.json`                       |
| `www`                           | Vercel (frontend project) | The public site                                            |
| `api` (CNAME)                   | Vercel (backend project)  | The API                                                    |
| CAA `0 issue "letsencrypt.org"` |                           | Only Let's Encrypt (used by Vercel) may issue certificates |

- Hostinger account has 2-step verification and domain transfer lock on.
- DNSSEC is not enabled: Hostinger's nameservers don't sign this zone.
- The backend's old `*.vercel.app` address returns 404 in production (host lock in `src/middleware/security.ts`).
- Google Search Console property: the `dr-major-amlan-ent.in` domain property. The sitemap is `https://www.dr-major-amlan-ent.in/sitemap.xml`.

## Environment variables

Names only. Values live in `.env` (local, never committed) and the Vercel dashboard. Each repo's `.env.example` is the template.

**Frontend project** (all `VITE_*` values are built into the public bundle, so none are secrets):

| Name                                                                                                                                                                                                          | Production value or source                                                |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| `VITE_API_BACKEND_URL`                                                                                                                                                                                        | `https://api.dr-major-amlan-ent.in`                                       |
| `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_STORAGE_BUCKET`, `VITE_FIREBASE_MESSAGING_SENDER_ID`, `VITE_FIREBASE_APP_ID`, `VITE_FIREBASE_MEASUREMENT_ID` | Firebase console, web app config                                          |
| `VITE_FIREBASE_ADMIN_EMAIL1`, `VITE_FIREBASE_ADMIN_EMAIL2`                                                                                                                                                    | Admin emails, used to show admin UI only. The backend does the real check |
| `VITE_TURNSTILE_SITE_KEY`                                                                                                                                                                                     | Cloudflare Turnstile site key                                             |

**Backend project:**

| Name                                           | Production value or source                 | Mark Sensitive |
| ---------------------------------------------- | ------------------------------------------ | -------------- |
| `NODE_ENV`                                     | `production`                               |                |
| `FRONTEND_DNS`                                 | `https://www.dr-major-amlan-ent.in`        |                |
| `FRONTEND_ROOT`                                | `https://dr-major-amlan-ent.in`            |                |
| `FRONTEND_VERCEL`                              | optional frontend preview address          |                |
| `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL` | Firebase service account                   |                |
| `FIREBASE_PRIVATE_KEY`                         | Firebase service account, newlines as `\n` | yes            |
| `ADMIN_EMAIL1`, `ADMIN_EMAIL2`                 | Admin allowlist (the real check)           |                |
| `TURNSTILE_SECRET_KEY`                         | Cloudflare Turnstile secret key            | yes            |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`  | Cloudinary                                 |                |
| `CLOUDINARY_API_SECRET`                        | Cloudinary                                 | yes            |

`FRONTEND_LOCAL` and `PORT` are for local dev only. Local Turnstile uses Cloudflare's test keys (see each `.env.example`). `VITE_*` values are read at build time: after changing one, redeploy the frontend.

## Third-party services

| Service                                 | Used for                             | Settings to know                                                                                                                                                       |
| --------------------------------------- | ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Vercel (2 projects)                     | Hosting, headers, WAF                | Node version set in each project's settings                                                                                                                            |
| Firebase                                | Google sign-in, Firestore            | Authorized domains: the live domains and `localhost`. Only the two admin accounts can sign in. Firestore rules deny direct client access; the Admin SDK bypasses rules |
| Cloudflare Turnstile                    | Bot check on booking and admin login | One widget, hostnames `www.` and apex                                                                                                                                  |
| Cloudinary                              | Images and PDFs (static URLs)        |                                                                                                                                                                        |
| Google Business Profile, Search Console | Local listing, indexing              | Clinic name, doctor name, address, and phone must match `src/constants/clinicInfo.ts` in the frontend                                                                  |

## Security layers

1. **Vercel WAF, backend project** (free plan, 3 custom rules):
   - block common attack paths (`.php`, `.env`, `.git`, `wp-admin` and similar)
   - allow the PhonePe webhook paths
   - rate limit `/api/appointment/book-pay-at-clinic` and `/api/appointment/search` to 20 requests per 100 seconds per IP. Start it in Log mode and switch to Deny once the logs look right

   Bot protection is on for the backend. The frontend project keeps bot protection off so search crawlers are never challenged.

2. **Backend code:** host lock, CORS allowlist, India geo block, body size limits, per-instance rate limits, Turnstile, admin session cookie + CSRF header, admin allowlist, audit log. Details in the backend's `docs/ARCHITECTURE.md`.
3. **Frontend `vercel.json` headers:** strict CSP (no `unsafe-inline` or `unsafe-eval` in `script-src`), `frame-ancestors 'none'`, HSTS, and other security headers. Any new third-party script, frame, or API host must be added to the CSP.

## Changes that touch both repos

API routes, request or response shapes, headers, CORS origins, CSP hosts, env var names, and clinic schedule rules (`clinicSchedule.ts` exists in both repos) must change in both repos together.

Deploy order:

1. Make the backend accept both the old and the new contract when you can, deploy it, then deploy the frontend.
2. When that isn't possible, push both repos back to back at a quiet hour and expect a few minutes of errors.
3. After deploy, test on the live site: book an appointment, search it, sign in as admin, view bookings, then delete the test booking in Firestore.

## Local development

1. Backend: `npm install`, copy `.env.example` to `.env`, fill it, `npm run dev` (port 3000).
2. Frontend: `bun install`, copy `.env.example` to `.env`, set `VITE_API_BACKEND_URL=http://localhost:3000`, `bun run dev`.
3. Set the backend's `FRONTEND_LOCAL` to the frontend dev address so CORS allows it.
4. Checks before a push:
   - frontend: `bun run verify`
   - backend: `npm run lint && npx tsc --noEmit && npm test`

Local dev uses the live Firestore, so bookings you create locally are real. Delete them afterwards.
