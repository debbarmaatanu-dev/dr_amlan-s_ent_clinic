import React from 'react';
import {useTheme} from '@/hooks/useTheme';
import {
  PAY_AT_CLINIC_CONTACT_HINT,
  PAY_AT_CLINIC_TITLE,
  PAY_AT_CLINIC_USER_MESSAGE,
} from '@/constants/paymentGateway';
/* PRESERVED kill-switch + PhonePe note imports:
import {
  PAYMENTS_OUTAGE_CONTACT_HINT,
  PAYMENTS_OUTAGE_TITLE,
  PAYMENTS_OUTAGE_USER_MESSAGE,
  PAYMENTS_TEMPORARILY_DISABLED,
} from '@/constants/paymentGateway';
*/

export const PaymentNote: React.FC = () => {
  const {actualTheme} = useTheme();

  /* PRESERVED kill-switch outage UI + PhonePe note (restore with gateway):
  if (PAYMENTS_TEMPORARILY_DISABLED) { ... outage aside ... }

  return (
    <aside ...>
      <strong>Secure Online Payment:</strong> ₹500 consultation fee via PhonePe
      Accepted methods: UPI, Debit/Credit Card, NetBanking, Digital Wallet
    </aside>
  );
  */

  const bgColor = actualTheme === 'light' ? 'bg-blue-50' : 'bg-blue-900';
  const borderColor =
    actualTheme === 'light' ? 'border-blue-200' : 'border-blue-700';
  const textColor = actualTheme === 'light' ? 'text-gray-700' : 'text-gray-200';
  const hintColor = actualTheme === 'light' ? 'text-gray-600' : 'text-gray-300';

  return (
    <aside
      className={`mt-6 rounded-lg border ${borderColor} ${bgColor} p-4`}
      role="note"
      aria-labelledby="payment-info-heading">
      <h3
        id="payment-info-heading"
        className={`mb-1 text-sm font-semibold ${textColor}`}>
        <i
          className="fa-solid fa-hospital mr-2 text-blue-600"
          aria-hidden="true"></i>
        {PAY_AT_CLINIC_TITLE}
      </h3>
      <p className={`text-sm ${textColor}`}>{PAY_AT_CLINIC_USER_MESSAGE}</p>
      <p className={`mt-2 text-xs ${hintColor}`}>
        <i className="fa-solid fa-phone mr-1" aria-hidden="true"></i>
        {PAY_AT_CLINIC_CONTACT_HINT}
      </p>
    </aside>
  );
};
