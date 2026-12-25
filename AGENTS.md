# Repository agent instructions

These instructions apply only to [dr_amlan-s_ent_clinic](https://github.com/debbarmaatanu-dev/dr_amlan-s_ent_clinic), the frontend for Major Amlan's ENT & Allergy Care. They do not apply to a parent directory or a sibling checkout. Codex reads this file directly. Claude Code (`CLAUDE.md`), Cursor (`.cursor/rules/`), and Kiro (`.kiro/steering/`) load it through their entry points.

This site is live in production on Vercel. Patients book appointments through it. Treat every change as a production change.

## Stack

React 19, Vite 8, TypeScript 7, Tailwind CSS 4, Zustand (`src/appStore/`), React Router 7, Firebase web SDK (auth + Firestore), jsPDF. Package manager: **bun**. Lint/format: oxlint + oxfmt. Tests: Jest + Testing Library. Dead code: fallow. Import alias: `@/*` → `src/*`.

The backend is a separate repo and Vercel project, reached through `VITE_API_BACKEND_URL`.

## Read on demand (not every session)

- `docs/ARCHITECTURE.md`: system boundary, startup and routing, folder map, state ownership, SEO and build. Read before structural changes.
- `docs/FLOWS_AND_API.md`: booking and payment flows, admin operations, backend API map, integration checks. Read before touching services, booking, or admin code.
- `README.md`: clinic rules, routes, env vars, project layout.

## Scope

- Only execute what the user explicitly asked for.
- Do not implement unrequested features, modify extra files, or expand scope.
- If you want to do anything beyond the request, ask first and wait. If the user does not approve, do not proceed.

## Before writing code

Plan and spec modes have different names per IDE (Claude Code plan, Codex plan, Cursor Plan, Kiro spec). Not being in that mode does not mean start editing.

- When the user is asking, researching, or has not said to change code, research and ask questions. Do not write or apply code.
- Before the first code change, summarize the risk of breaking existing live behavior. Ask which risks are intentional and acceptable, then wait. If the same request already says to proceed and names those risks, stay inside them.

## Live-runtime danger zones

Changes here can break the live site even when every check passes. Name them in the risk summary and get explicit approval:

- `vercel.json`: Content-Security-Policy, security headers, the apex → www redirect, and the SPA rewrite. A missing CSP host silently breaks Firebase, Google sign-in, maps, or ads.
- `api/`: Vercel serverless functions. `api/payment/*` are live endpoints (currently PhonePe-disabled stubs).
- `src/preserved/**` and `api/payment.preserved/**`: inactive PhonePe code kept for restore. Do not edit or delete.
- Auth and access: `src/services/firebase.ts`, `src/services/auth*.ts`, `src/AuthWrapper.tsx`, `src/appComponents/ProtectedRoute.tsx`.
- Booking: `src/services/appointmentService.ts`, `src/constants/clinicSchedule.ts`, and booking mappers. These must stay in sync with the backend schedule rules.
- `VITE_*` env vars: they ship to the browser. Never put secrets in them.
- `index.html`, `public/` (sitemap, robots, SEO), and `vite.config.ts`.

## Dependencies

Never add, remove, upgrade, downgrade, pin, or replace a dependency unless the user explicitly approves that exact change. Permission to change code is not permission to change `package.json`, `bun.lock`, `overrides`, `trustedDependencies`, or the `lavamoat` allow-scripts list. Follow `.agents/skills/dependency-upgrade/SKILL.md`.

## Verification

- During work: `bun run tsc:app` and `bun run lint:app` (app code only, fast).
- Full gate: `bun verify` (lint + format check, both tsc runs, all tests, fallow dead-code, fallow architecture). CI runs it on every push to `main`. Ask before running it unless the user requested it.
- Tests alone: `bun run test`.
- Formatting: `bun run format` rewrites files. Run it only on files you changed, or when asked.

## Secrets

Never read, print, edit, or commit `.env`, `.env.local`, or any real env file. `.env.example` is fine. Never run `vercel env`, `vercel deploy`, or `vercel --prod` unless the user explicitly asks.

## Paths

Never write absolute filesystem paths in markdown links, code comments, or documentation (`file:///`, drive letters, `/Users/`, `/home/`). Links resolve relative to the current file. In prose, use repo-relative paths such as `docs/ARCHITECTURE.md`. See `.agents/rules/path-convention.md`.

## Commits and pushes

The developer works alone, directly on `main`. No feature branches unless asked.

- Never run `git add` or `git commit` unless the user explicitly asks and approves the exact message. Finishing a task is not permission to commit.
- Never `git push` unless the user explicitly asks. A commit request is not a push request. Push only `origin main`.
- Use `.agents/skills/commit-proposer/SKILL.md`. Messages follow `docs/COMMIT_CONVENTION.md`: lowercase header of 50 characters or fewer, an emoji and one space after the colon, body lines of 72 characters or fewer, and no trailing full stops.
- Pushes use the umbrella GitHub auth order when the umbrella workspace is present: HTTPS + `gh`, then SSH BatchMode, then HTTPS `manager`.
- If a push is rejected, the remote tip moved, histories diverged, or new merge/rebase conflicts appear, stop and ask. Follow `.agents/rules/push-remote-divergence.md`.

## Workflow skills

Canonical skills live in `.agents/skills/` (Codex reads them directly). `.claude/skills/` holds thin Claude Code adapters that load them.

- `implement-change`: scoped implementation with the pre-edit risk gate
- `verify-handoff`: run authorized checks and report exact results
- `pr-review`: read-only review of a diff, commit range, or branch
- `dependency-upgrade`: package changes with supply-chain checks
- `commit-proposer`: propose a commit message, commit after approval, push only when asked
