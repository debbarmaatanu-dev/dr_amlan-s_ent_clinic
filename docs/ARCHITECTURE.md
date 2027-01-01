# Frontend architecture

This document describes the frontend as it is implemented in this repository. [Flows and backend API](./FLOWS_AND_API.md) covers requests that cross into the separate backend repository. [System overview](./SYSTEM_OVERVIEW.md) covers both repositories, DNS, env vars, and third-party services.

## System boundary

```mermaid
flowchart LR
  Visitor[Patient or admin browser] --> Site[Frontend Vercel project]
  Site --> SPA[React SPA]
  Site --> Proxy[PhonePe webhook proxy in api/]
  SPA --> Auth[Firebase Authentication]
  SPA --> API[Separate Express backend on Vercel]
  Proxy --> API
  API --> DB[Firestore via Firebase Admin SDK]
  API --> PhonePe[PhonePe payment service]
```

The frontend owns pages, form state, display rules, and client-side validation. It does not directly read or write appointment documents in Firestore. The backend is authoritative for slot counts, booking creation, payment status, clinic controls, and admin authorization. The frontend's Firebase SDK is used only for the admin's Google sign-in; the ID token is exchanged for a backend session cookie right away.

## Startup and routing

1. `index.html` supplies the app root, initial metadata, favicons, and resource hints.
2. [`src/main.tsx`](../src/main.tsx) loads the Font Awesome subset and mounts `App` in React Strict Mode.
3. [`src/App.tsx`](../src/App.tsx) wraps the router in `AuthWrapper`.
4. [`src/AuthWrapper.tsx`](../src/AuthWrapper.tsx) restores the theme from a cookie and, only when this browser signed in as admin before, restores the admin session from the backend (`GET /api/auth/me`) into Zustand. Firebase loads only on the admin login page. It does not block the first render while auth initializes.
5. [`src/Routing.tsx`](../src/Routing.tsx) owns the browser router, lazy page imports, shared navbar/footer, and floating controls.

| Route                                           | Page and purpose                                                                 |
| ----------------------------------------------- | -------------------------------------------------------------------------------- |
| `/`, `/home`                                    | Home and clinic information                                                      |
| `/about`, `/contact`, `/faq`, `/privacy-policy` | Informational pages                                                              |
| `/appointment`                                  | Appointment form, receipt lookup, payment return, and admin tools                |
| `/admin-login`                                  | Google sign-in; `ProtectedRoute` redirects an already signed-in admin to `/home` |

Page modules are loaded on demand with `React.lazy` and `Suspense`, except `Home`, which ships in the main bundle so the landing hero does not wait for an extra request. The three appointment modals are also lazy-loaded. The shared navbar fetches public clinic status on initial load and refreshes it every five minutes.

## Folder map

| Path                                      | Responsibility                                                            |
| ----------------------------------------- | ------------------------------------------------------------------------- |
| `src/pages/`                              | Route-level screens and page composition                                  |
| `src/components/`                         | Appointment form, receipts, admin/search modals, and page sections        |
| `src/appComponents/`                      | Shared layout, navigation, route guard, loading UI, and floating controls |
| `src/appStore/`                           | Zustand store with Immer-backed admin, clinic, theme, and UI slices       |
| `src/services/`                           | Firebase Auth setup and calls to backend appointment/admin/payment APIs   |
| `src/hooks/`                              | Reusable theme, clinic-status, modal, and SEO behavior                    |
| `src/constants/`                          | Clinic schedule rules, clinic identity, service pages, and image URLs     |
| `src/seo/`                                | Per-route SEO data and JSON-LD shared by `useSEO` and the build step      |
| `src/types/`                              | Booking and UI data shapes                                                |
| `src/utils/`                              | Receipt mapping, PDF generation, icons, logging, and small helpers        |
| `src/index.css`, `tailwind.config.ts`     | Tailwind styling and theme configuration                                  |
| `api/payment/`                            | Vercel functions forwarding PhonePe webhook requests to the backend       |
| `public/`                                 | Static assets, `robots.txt`, sitemap, `llms.txt`, and web manifest        |
| `tests/__mocks__/`, `src/**/*.test.ts(x)` | Jest asset mocks and colocated tests                                      |
| `.github/workflows/`, `scripts/`          | CI checks, the install-script checker, and the per-route HTML build step  |

`@/` resolves to `src/` in both [`vite.config.ts`](../vite.config.ts) and [`tsconfig.app.json`](../tsconfig.app.json). `dist/` is generated by the production build and is not source code.

## State and data ownership

- **Local component state** holds form values, selected dates, modal visibility, loading states, and receipt data. The appointment form validates fields before invoking the page's payment handler.
- **Zustand `adminSlice`** holds the signed-in admin (`{email}`, restored from the backend session) and auth initialization state. Client-side email checks control UI visibility only; the backend checks tokens and its own admin email list.
- **Zustand `clinicSlice`** fetches the public clinic status endpoint and stores the manual-closure status and display message. `useClinicStatus` combines this with today's date for the booking UI.
- **Zustand `themeSlice`** applies the `dark` class and persists the choice in a cookie.
- **`appointmentService` slot cache** keeps backend slot counts in memory for 30 seconds. A forced refresh bypasses it after a successful payment return. This cache is a UI optimization, not a reservation or final availability check.

The clinic schedule in [`src/constants/clinicSchedule.ts`](../src/constants/clinicSchedule.ts) drives client-side date validation, visible hours, and the navbar's scheduled open/closed state. The backend has its own schedule validation in `src/utils/clinicSchedule.ts`; changes to booking policy must be coordinated across both repositories.

## SEO, assets, and build

[`src/constants/clinicInfo.ts`](../src/constants/clinicInfo.ts) holds the clinic name, doctor name, address, phone, and map pin. They must match the Google Business Profile exactly. Always use the full doctor name "Dr. (Major) Amlan Debbarma": a different doctor with a similar name practises nearby.

[`src/seo/seoData.ts`](../src/seo/seoData.ts) is the single source for each indexable route's title, description, keywords, static summary, and JSON-LD (clinic, doctor, website, and page nodes on every route). It has no browser code or path aliases because two consumers read it:

- [`src/hooks/useSEO.ts`](../src/hooks/useSEO.ts) updates the head on client navigation and marks unknown routes `noindex`. The FAQPage node for `/faq` is built in `seoData.ts`, so `faq.html` also carries the questions and answers as static text.
- [`scripts/prerenderRoutes.ts`](../scripts/prerenderRoutes.ts), a Vite plugin registered in [`vite.config.ts`](../vite.config.ts), writes one HTML file per route during `vite build` (`about.html`, `services/<slug>.html`, and so on). Each file has its own head tags and a short static summary inside `#root`, so crawlers that do not run JavaScript (AI search bots, link previews) see real content. The home file also includes the hero photo with the same URL and box size as `Landing.tsx`, so it paints before the app starts (LCP); keep the two, and the `index.html` preload, in sync. React replaces that summary when the app starts. The static text must only repeat facts the page already shows.

There is no catch-all rewrite. Any path without a rewrite gets the generated `404.html` with a real 404 status; it still starts the app, which shows the "Page not found" screen. To add an indexable route: add it to `seoData.ts`, add a `/<route>` → `/<route>.html` rewrite in `vercel.json`, and add it to `public/sitemap.xml`. A non-indexed app route (like `/admin-login`) needs a rewrite to `/index.html`. `src/seo/seoData.test.ts` fails if a route in `Routing.tsx` has no rewrite, or a sitemap entry is missing. Service page content lives in [`src/constants/services.ts`](../src/constants/services.ts) and should be reviewed by the doctor before changes go live.

`index.html` keeps the home route's SEO block between `seo:start` and `seo:end` comments and the hero preload between `home-preload` comments; the build step relies on those markers and fails the build if they are missing. [`public/robots.txt`](../public/robots.txt) uses one group for every crawler, AI crawlers included.

Vite builds the React app with the React Compiler enabled and Oxc minification. Tailwind generates the CSS. [`vercel.json`](../vercel.json) contains the apex-to-www redirect, `/home` → `/` and `/review` (Google Maps listing) redirects, per-route rewrites (no catch-all), and response headers. The frontend `api/` functions are separate from the SPA bundle.

Run `bun run verify` for lint, formatting, type checks, tests, and dead-code analysis; run `bun run build` to produce the deployable `dist/`. These checks do not exercise live Firebase, PhonePe, browser navigation, or search-engine rendering. See [Flows and backend API](./FLOWS_AND_API.md) for the relevant integration paths.
