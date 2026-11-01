// TEMPORARY: PhonePe webhook proxy disabled (SDK uninstalled on backend).
// Full implementation: api/payment.preserved/webhook.js

export default function handler(req, res) {
  res.status(503).json({
    success: false,
    code: 'PHONEPE_DISABLED',
    error:
      'Online PhonePe payments are temporarily disabled. Webhooks are not accepted.',
  });
}
