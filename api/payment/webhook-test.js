// TEMPORARY: PhonePe webhook-test proxy disabled.
// Full implementation: api/payment.preserved/webhook-test.js

export default function handler(req, res) {
  res.status(503).json({
    success: false,
    code: 'PHONEPE_DISABLED',
    error:
      'Online PhonePe payments are temporarily disabled. Webhook tests are not accepted.',
  });
}
