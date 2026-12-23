# 📝 Git Commit Convention

This document defines the commit message convention for the clinic frontend. It keeps the history consistent, clear, and easy to scan. Agent rules in `.agents/rules/commit-convention.md` point here.

## 🧩 Format

```text
type(scope): <emoji> message header

- body line 1
- body line 2

- footer line 1
```

## 🧠 Formatting rules

### Header

- **Lowercase letters** (uppercase only for filenames that are uppercase, e.g. `App.tsx`, `README.md`)
- **No full stop at the end**
- **Maximum 50 characters**
- **Emoji and one space after the colon**: required when an agent writes the message, recommended for humans

### Body and footer (optional)

- **Lowercase letters** (same filename exception)
- **One point per line**, starting with `- `
- **No trailing punctuation**
- **Maximum 72 characters per line**

## 🔖 Types

| Type       | Title                  | Description                                   | Emoji |
| ---------- | ---------------------- | --------------------------------------------- | :---: |
| `feat`     | Features               | A new feature                                 |  ✨   |
| `fix`      | Bug Fixes              | A bug fix                                     |  🐛   |
| `docs`     | Documentation          | Documentation-only changes                    |  📚   |
| `style`    | Styles                 | Formatting only, no meaning change            |  💎   |
| `refactor` | Code Refactoring       | Neither fixes a bug nor adds a feature        |  📦   |
| `perf`     | Performance            | Improves performance                          |  🚀   |
| `test`     | Tests                  | Adds or corrects tests                        |  🚨   |
| `build`    | Builds                 | Build system or external dependencies         |   🛠   |
| `ci`       | Continuous Integration | CI configuration and scripts                  |  ⚙️   |
| `chore`    | Chores                 | Other changes that do not modify src or tests |  ♻️   |
| `revert`   | Reverts                | Reverts a previous commit                     |   🗑   |

## 🎯 Scopes

Recommended scopes for this repository. Custom scopes are fine when a change belongs to a specific feature.

| Scope          | Covers                                        | Example                                           |
| -------------- | --------------------------------------------- | ------------------------------------------------- |
| `app`          | app shell, `App.tsx`, `main.tsx`, providers   | `feat(app): ✨ add global error boundary`         |
| `ui`           | styling, Tailwind classes, theme, layout      | `fix(ui): 🐛 fix navbar overlap on mobile`        |
| `pages`        | route pages in `src/pages/`                   | `feat(pages): ✨ add services page`               |
| `routing`      | React Router routes and guards                | `fix(routing): 🐛 redirect unknown paths to home` |
| `components`   | shared components and modals                  | `feat(components): ✨ add confirm dialog`         |
| `appointment`  | booking, lookup, and receipts                 | `fix(appointment): 🐛 block past dates`           |
| `admin`        | admin login, controls, and downloads          | `feat(admin): ✨ export bookings as pdf`          |
| `auth`         | Firebase auth and protected routes            | `fix(auth): 🐛 refresh token before admin calls`  |
| `store`        | Zustand slices in `src/appStore/`             | `refactor(store): 📦 split clinic slice`          |
| `services`     | backend API calls in `src/services/`          | `refactor(services): 📦 share auth header helper` |
| `hooks`        | custom hooks                                  | `feat(hooks): ✨ add useclinicstatus polling`     |
| `seo`          | meta tags, sitemap, robots, structured data   | `chore(seo): ♻️ update sitemap date`              |
| `csp`          | `vercel.json` security headers and CSP        | `fix(csp): 🐛 allow google maps frame host`       |
| `api`          | Vercel serverless functions in `api/`         | `fix(api): 🐛 return 503 for disabled webhook`    |
| `config`       | Vite, TypeScript, oxlint, oxfmt, env examples | `chore(config): ♻️ tighten tsconfig strictness`   |
| `dependencies` | package changes with bun                      | `chore(dependencies): ♻️ upgrade vite to v8`      |
| `agents`       | AI agent rules, skills, and IDE adapters      | `docs(agents): 📚 add review skill`               |

## 📝 Examples

Header only:

```text
fix(appointment): 🐛 block booking on closed days
```

With body and footer:

```text
feat(admin): ✨ add booking export

- add pdf export for the selected date range
- reuse the receipt layout for each booking

- closes #12
```
