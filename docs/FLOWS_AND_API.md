# User flows and backend API

The frontend and backend are separate Vercel projects. Browser requests use `VITE_API_BACKEND_URL` as the backend origin; the backend routes below are mounted by its `src/index.ts`. A request is subject to the backend's CORS, geolocation, size, and rate-limit middleware before reaching a route.

## Patient appointment and payment

```mermaid
sequenceDiagram
  participant Browser as Frontend browser
  participant Backend as Express backend
  participant DB as Firestore
  participant Pay as PhonePe
  Browser->>Backend: GET /api/appointment/available-slots?date=...
  Backend->>DB: Read appointment_bookings for date
  DB-->>Backend: Existing bookings
  Backend-->>Browser: availableSlots
  Browser->>Backend: POST /api/payment/create-order
  Backend->>DB: Validate closure and remaining slots
  Backend->>Pay: Create payment order
  Backend->>DB: Save pending booking
  Backend-->>Browser: redirectUrl
  Browser->>Pay: Navigate to checkout
  Pay-->>Browser: Return to /appointment?payment=callback&transaction_id=...
  Browser->>Backend: GET webhook-status; status-by-transaction if needed
  Backend->>Pay: Check status if needed
  Backend->>DB: Confirm booking if paid and clinic remains open
  Backend-->>Browser: Booking data or failure
```

The date is first checked by [`clinicSchedule.ts`](../src/constants/clinicSchedule.ts), then the page reads the slot count through [`appointmentService.ts`](../src/services/appointmentService.ts). The form also validates patient fields.

**TEMPORARY (active):** `POST /api/appointment/book-pay-at-clinic` sends date, name, gender, age, phone, and a fixed amount of ₹500. The backend repeats schedule, amount, phone, clinic-closure, and slot checks, then writes `appointment_bookings` immediately with `paymentStatus: pay_at_clinic`. The frontend shows the confirmation receipt (payment collected at the clinic). No PhonePe redirect.

**PRESERVED PhonePe path (inactive UI, code kept):** `create-order` creates a PhonePe order and pending booking; the frontend navigates to checkout. On return to `/appointment`, the frontend reads the transaction ID, checks webhook status, and falls back to `status-by-transaction`. PhonePe webhooks remain via `api/payment/webhook.js` → backend `POST /payment/webhook`.

## Appointment lookup and admin operations

Patients can search by phone number and date through [`appointmentSearchApi.ts`](../src/services/appointmentSearchApi.ts). The backend reads `appointment_bookings` and returns either one booking for a receipt or several bookings for a selection table. The frontend maps a selected table row to receipt data in [`bookingMappers.ts`](../src/utils/bookingMappers.ts).

Admins pass a Cloudflare Turnstile check, then sign in with the Firebase Google popup. [`googleLoginHelper.ts`](../src/services/googleLoginHelper.ts) sends the fresh ID token to `POST /api/auth/session`; the backend verifies it, checks `ADMIN_EMAIL1/2`, and sets an httpOnly, SameSite=Strict session cookie (8 hours) plus a CSRF cookie. The Firebase client session is then signed out, so no token stays in the browser. [`adminSession.ts`](../src/services/adminSession.ts) sends the cookie and an `X-CSRF-Token` header on every protected request; a 401 signs the admin out of the UI. [`AuthWrapper.tsx`](../src/AuthWrapper.tsx) restores the session after a reload with `GET /api/auth/me`, and logout calls `POST /api/auth/logout`. The frontend email check alone does not grant API access.

The booking form also needs a Turnstile token, sent as the `X-Turnstile-Token` header. Tokens work once, so the widget is remounted after each submit.

The admin download modal retrieves bookings for a chosen date. The admin control modal reads protected clinic status, posts a closure range, or turns bookings on for today. The public clinic status endpoint feeds the navbar and appointment page; protected clinic endpoints drive admin controls. A manual closure is separate from the regular weekly schedule.

## API map

All paths in this table are on the **backend origin**, except the final two proxy paths. JSON responses use `success` for application-level status; callers also handle fetch/parse failures.

| Method and path                                         | Frontend caller                                  | Main response/use                                                  |
| ------------------------------------------------------- | ------------------------------------------------ | ------------------------------------------------------------------ |
| `GET /api/appointment/available-slots?date=YYYY-MM-DD`  | `appointmentService.checkAvailableSlots`         | `availableSlots`; 30-second browser cache                          |
| `GET /api/appointment/clinic-status`                    | `appStore/clinicSlice`                           | Public manual-closure status and banner message                    |
| `POST /api/appointment/search`                          | `appointmentSearchApi.searchAppointments`        | `booking` or `bookings` for receipt lookup                         |
| `POST /api/appointment/book-pay-at-clinic`              | `appointmentService.createPayAtClinicBooking`    | Confirmed booking; payment at clinic; Turnstile token required     |
| `POST /api/auth/session`                                | `adminSession.createAdminSession`                | Admin session cookies from a Google ID token; Turnstile required   |
| `GET /api/auth/me`                                      | `adminSession.restoreAdminSession`               | Current admin email and CSRF token after a reload                  |
| `POST /api/auth/logout`                                 | `adminSession.endAdminSession`                   | Revokes the session and clears both cookies                        |
| `POST /api/payment/create-order`                        | `appointmentService.initiatePayment` (preserved) | `redirectUrl` for PhonePe checkout (inactive UI)                   |
| `GET /api/payment/webhook-status/:transactionId`        | `appointmentService.resolvePaymentCallback`      | Whether a webhook has processed the transaction                    |
| `GET /api/payment/status-by-transaction/:transactionId` | `appointmentService.resolvePaymentCallback`      | Payment status and booking details                                 |
| `GET /api/protected/bookings/:date`                     | `adminBookingsApi.fetchAdminBookings`            | Date's bookings; admin session and CSRF header required            |
| `GET /api/protected/clinic-status`                      | `adminClinicApi.fetchProtectedClinicStatus`      | Admin clinic-control state; admin session required                 |
| `POST /api/protected/control-clinic`                    | `adminClinicApi.controlClinicClosure`            | Set `closedFrom` and optional `closedTill`; admin session required |
| `POST /api/protected/turn-on-clinic`                    | `adminClinicApi.turnOnClinicBookings`            | Turn bookings on for today; admin session required                 |
| `POST /api/payment/webhook`                             | PhonePe to frontend Vercel proxy                 | Forwarded to backend `POST /payment/webhook`                       |
| `GET/POST /api/payment/webhook-test`                    | Proxy connectivity checks                        | Forwarded to backend `/payment/webhook-test`                       |

The backend implementation is in the sibling `dr_amlan-s_ent_clinic_backend` repository: `src/routes/appointmentRoutes.ts`, `paymentRoutes.ts`, `protected.ts`, and `webhookRoutes.ts`. Its `src/services/bookingService.ts` and `phonePeService.ts` own final booking and payment work.

## Configuration across deployments

| Location                  | Variables or setting                                | Purpose                                                                 |
| ------------------------- | --------------------------------------------------- | ----------------------------------------------------------------------- |
| Frontend Vite build       | `VITE_API_BACKEND_URL`                              | Backend base URL embedded in browser JavaScript                         |
| Frontend Vite build       | `VITE_FIREBASE_*`                                   | Firebase web-app configuration and client admin UI allowlist            |
| Frontend Vite build       | `VITE_TURNSTILE_SITE_KEY`                           | Public Turnstile site key for the booking form and admin login          |
| Frontend Vercel functions | `BACKEND_URL`, optional `WEBHOOK_ENDPOINT_PATH`     | Server-to-server webhook forwarding; proxy code has a fallback URL      |
| Backend Vercel project    | `FRONTEND_DNS`, optional other `FRONTEND_*` origins | PhonePe return URL and backend CORS allowlist                           |
| Backend Vercel project    | Firebase Admin, PhonePe, and admin-email variables  | Token verification, Firestore access, payment, and server authorization |
| Backend Vercel project    | `TURNSTILE_SECRET_KEY`                              | Server-side Turnstile token checks                                      |

`VITE_*` values are compiled into the public browser bundle. Keep Firebase Admin credentials, PhonePe credentials, and webhook passwords in the backend's server environment. Keep the backend origin (`https://api.dr-major-amlan-ent.in`) in the frontend's CSP `connect-src` list and the frontend origin in the backend CORS allowlist. For local development, use [`.env.example`](../.env.example) for frontend variable names and the backend repository's `.env.example` for server variables.

## Integration checks after changes

`bun run verify` exercises local unit and component tests; `bun run build` checks the production bundle. For a release that changes either side of the API boundary, also check a Vercel preview in a browser: public clinic status, valid and invalid dates, slot display, receipt lookup, admin sign-in and protected calls, and a PhonePe test payment through return and webhook handling. Check both Vercel projects' environment variables and deployment logs when a browser request fails.
