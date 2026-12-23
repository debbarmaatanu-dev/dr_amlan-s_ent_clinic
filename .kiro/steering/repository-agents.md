---
inclusion: always
---

# Repository agent instructions

These rules apply only to [dr_amlan-s_ent_clinic](https://github.com/debbarmaatanu-dev/dr_amlan-s_ent_clinic). Follow `AGENTS.md` in this repository. A parent directory is not this repository.

- Only do what the user explicitly asked. Ask before expanding scope or touching the sibling backend repo.
- Never write absolute filesystem paths in links, comments, or docs. Links are relative to the current file.
- Never read, edit, or commit real `.env` files. Never run `vercel env`, `vercel deploy`, or `vercel --prod` unless asked.
- Never change dependencies, `bun.lock`, `overrides`, or allow-scripts config without explicit approval of that exact change.
- Before editing, summarize live-site breakage risk (see the danger zones in `AGENTS.md`) and wait until the user names the acceptable risks.
- Never `git add` or `git commit` unless the user asks and approves the exact message. Never `git push` unless asked. Push only `origin main`; work happens directly on `main`.
- If a push is rejected, the remote tip moved, histories diverged, or new merge/rebase conflicts appear, stop and ask. See `.agents/rules/push-remote-divergence.md`.
- Commit workflow: `.agents/skills/commit-proposer/SKILL.md`. Messages follow `docs/COMMIT_CONVENTION.md`.
- Full gate: `bun verify`. Fast checks during work: `bun run tsc:app` and `bun run lint:app`.
- Kiro spec mode is optional. Outside it, questions and research stay read-only.
