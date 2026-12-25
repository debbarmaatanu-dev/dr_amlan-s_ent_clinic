import React from 'react';
import {useTheme} from '@/hooks/useTheme';
import {useAppStore} from '@/appStore/appStore';
import {CLINIC_SCHEDULE_SUMMARY} from '@/constants/clinicSchedule';
import {
  PAY_AT_CLINIC_CONTACT_HINT,
  PAY_AT_CLINIC_TITLE,
  PAY_AT_CLINIC_USER_MESSAGE,
} from '@/constants/paymentGateway';
/* PRESERVED kill-switch imports:
import {
  PAYMENTS_OUTAGE_CONTACT_HINT,
  PAYMENTS_OUTAGE_TITLE,
  PAYMENTS_OUTAGE_USER_MESSAGE,
  PAYMENTS_TEMPORARILY_DISABLED,
} from '@/constants/paymentGateway';
*/

export const AppointmentHeader: React.FC = () => {
  const {actualTheme} = useTheme();
  const clinicStatus = useAppStore(state => state.clinicStatus);
  // Clinic status is fetched by Navbar (always mounted)

  const textColor = actualTheme === 'light' ? 'text-gray-800' : 'text-white';
  const textSecondary =
    actualTheme === 'light' ? 'text-gray-600' : 'text-gray-200';
  const textTertiary =
    actualTheme === 'light' ? 'text-gray-500' : 'text-gray-300';

  const noticeBg = actualTheme === 'light' ? 'bg-blue-50' : 'bg-blue-950/50';
  const noticeBorder =
    actualTheme === 'light' ? 'border-blue-300' : 'border-blue-700';
  const noticeTitle =
    actualTheme === 'light' ? 'text-blue-950' : 'text-blue-100';
  const noticeText =
    actualTheme === 'light' ? 'text-blue-900' : 'text-blue-100/90';
  const noticeHint =
    actualTheme === 'light' ? 'text-blue-800' : 'text-blue-200/80';

  return (
    <header className="flex flex-col items-center justify-center py-5">
      <h1
        className={`relative mb-6 inline-block text-4xl font-bold tracking-wide ${textColor}`}>
        Book Appointment
        <span className="absolute right-0 -bottom-1 h-1 w-1/2 rounded bg-yellow-400"></span>
      </h1>
      <p className={`mb-4 text-center text-lg ${textSecondary}`}>
        Schedule your visit with Dr. (Major) Amlan Debbarma
      </p>
      <p className={`text-center text-sm ${textTertiary}`}>
        {CLINIC_SCHEDULE_SUMMARY}
      </p>

      {/* TEMPORARY pay-at-clinic notice (replaces kill-switch outage banner) */}
      {/* PRESERVED: {PAYMENTS_TEMPORARILY_DISABLED && ( ... outage banner ... )} */}
      <div
        className={`mt-4 w-full max-w-2xl rounded-xl border ${noticeBorder} ${noticeBg} px-4 py-4`}
        role="status"
        aria-live="polite">
        <p className={`text-center text-base font-semibold ${noticeTitle}`}>
          <i
            className="fa-solid fa-hospital mr-2 text-blue-600"
            aria-hidden="true"></i>
          {PAY_AT_CLINIC_TITLE}
        </p>
        <p className={`mt-2 text-center text-sm ${noticeText}`}>
          {PAY_AT_CLINIC_USER_MESSAGE}
        </p>
        <p className={`mt-2 text-center text-xs ${noticeHint}`}>
          {PAY_AT_CLINIC_CONTACT_HINT}
        </p>
      </div>

      {/* Manual Clinic Status Override */}
      {clinicStatus?.isManuallyOverridden && clinicStatus.displayMessage && (
        <div className="mt-4 rounded-lg bg-red-500 px-4 py-3">
          <p className="text-center font-bold text-white">
            <i className="fa-solid fa-exclamation-triangle mr-2"></i>
            {clinicStatus.displayMessage}
          </p>
        </div>
      )}
    </header>
  );
};
