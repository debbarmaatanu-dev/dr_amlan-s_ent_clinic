# Preserved PhonePe gateway code (inactive)

Full implementations kept for restore when online payment returns:

- `phonePeService.ts`
- `paymentRoutes.ts`
- `webhookRoutes.ts`

These files are **excluded from TypeScript compile** (`tsconfig.json` → `src/preserved/**`).

Active stubs live at:

- `src/services/phonePeService.ts`
- `src/routes/paymentRoutes.ts`
- `src/routes/webhookRoutes.ts`

## Restore checklist

1. Reinstall `@phonepe-pg/pg-sdk-node` (and restore `class-transformer` override if required by the SDK).
2. Copy these files back over the stubs (or swap contents).
3. Re-enable frontend `initiatePayment` / payment-callback flow.
4. Re-run lint, `tsc`, tests, and a PhonePe sandbox payment.
