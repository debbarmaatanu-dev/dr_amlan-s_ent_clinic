import React, {useState, useEffect, useCallback, Suspense, lazy} from 'react';
import {
  checkAvailableSlots,
  validateBookingAvailability,
  validateDateConstraints,
  createPayAtClinicBooking,
  // PRESERVED PhonePe path: initiatePayment,
} from '@/services/appointmentService';
import type {PaymentBookingData} from '@/types/types';
import {AlertModal} from '@/components/AlertModal';
import {SuccessModal} from '@/components/SuccessModal';
import {useSEO} from '@/hooks/useSEO';
import {useTheme} from '@/hooks/useTheme';
import {useClinicStatus} from '@/hooks/useClinicStatus';
import {
  getLocalISODaysFromToday,
  getTodayLocalISO,
} from '@/utils/calendarDates';

import {AppointmentHeader} from '@/components/appointmentComponents/AppointmentHeader';
import {SlotAvailability} from '@/components/appointmentComponents/SlotAvailability';
import {AppointmentForm} from '@/components/appointmentComponents/AppointmentForm';
import {logger} from '@/utils/logger';
import {PaymentNote} from '@/components/appointmentComponents/PaymentNote';
import {useAppStore} from '@/appStore/appStore';
import {PrivacyPolicyLink} from '@/components/appointmentComponents/PrivacyPolicyLink';
import {ImportantNotices} from '@/components/appointmentComponents/ImportantNotices';
import {clearPaymentCallbackSearchParams} from '@/utils/paymentCallbackSession';
/* PRESERVED PhonePe return-URL helpers:
import {
  readPaymentCallbackIdFromUrl,
  resolvePaymentCallbackOnce,
} from '@/utils/paymentCallbackSession';
*/
/* PRESERVED kill-switch imports (removed):
import {
  PAYMENTS_OUTAGE_USER_MESSAGE,
  PAYMENTS_TEMPORARILY_DISABLED,
} from '@/constants/paymentGateway';
*/
// Lazy load heavy components (only loaded when needed)
const SearchAppointmentModal = lazy(() =>
  import('@/components/SearchAppointmentModal').then(module => ({
    default: module.SearchAppointmentModal,
  })),
);
const AdminDownloadModal = lazy(() =>
  import('@/components/AdminDownloadModal').then(module => ({
    default: module.AdminDownloadModal,
  })),
);
const AdminControlModal = lazy(() =>
  import('@/components/AdminControlModal').then(module => ({
    default: module.AdminControlModal,
  })),
);
export const Appointment = (): React.JSX.Element => {
  // Read-only capture — no history mutation here (Strict Mode may re-run this).
  /* PRESERVED PhonePe return-URL capture (inactive while SDK removed):
  const [paymentCallbackId] = useState<string | null>(() =>
    readPaymentCallbackIdFromUrl(),
  );
  */

  const [selectedDate, setSelectedDate] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [gender, setGender] = useState<string>('');
  const [age, setAge] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  // PRESERVED: () => paymentCallbackId !== null && !PAYMENTS_TEMPORARILY_DISABLED
  const [loading, setLoading] = useState<boolean>(false);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  // Turnstile tokens work once; a new key remounts the widget for a new one.
  const [turnstileKey, setTurnstileKey] = useState(0);
  const [availableOnlineSlots, setAvailableOnlineSlots] = useState<number>(10);
  const [message, setMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);
  const setMobileNavOpen = useAppStore(state => state.setMobileNavOpen);
  const [modalContent, setModalContent] = useState<{
    title: string;
    message: string;
    type: 'error' | 'success' | 'warning';
  }>({title: '', message: '', type: 'error'});
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);
  const [bookingData, setBookingData] = useState<PaymentBookingData | null>(
    null,
  );
  const [showSearchModal, setShowSearchModal] = useState<boolean>(false);
  const [showAdminModal, setShowAdminModal] = useState<boolean>(false);
  const [showControlModal, setShowControlModal] = useState<boolean>(false);

  // SEO optimization for appointment page
  useSEO();

  // Get user from store for admin check
  const user = useAppStore(state => state.user);

  // Get clinic status (fetched by Navbar - always mounted)
  const {isClinicClosed} = useClinicStatus();

  const [today] = useState(() => getTodayLocalISO());
  const [maxDateString] = useState(() => getLocalISODaysFromToday(10));

  const fetchAvailableSlots = useCallback(
    async (dateString: string, forceRefresh = false) => {
      try {
        const availableSlots = await checkAvailableSlots(
          dateString,
          forceRefresh,
        );
        setAvailableOnlineSlots(availableSlots);
      } catch (error) {
        logger.error('Error checking slots:', error);
        setAvailableOnlineSlots(10);
      }
    },
    [],
  );

  // TEMPORARY: PhonePe return-URL handling disabled (SDK uninstalled).
  /* PRESERVED PhonePe callback effect:
  useEffect(() => {
    if (!paymentCallbackId) return;
    clearPaymentCallbackSearchParams();
    let active = true;
    void resolvePaymentCallbackOnce(paymentCallbackId).then(async result => {
      ...
    });
    return () => {
      active = false;
    };
  }, [paymentCallbackId, fetchAvailableSlots]);
  */
  useEffect(() => {
    clearPaymentCallbackSearchParams();
  }, []);

  const handleDateChange = (date: string) => {
    if (!date) {
      setSelectedDate('');
      return;
    }

    const dateValidation = validateDateConstraints(date);
    if (!dateValidation.isValid) {
      setModalContent({
        title: 'Invalid Date',
        message: dateValidation.error || 'Please select a valid date.',
        type: 'error',
      });
      setShowModal(true);
      setSelectedDate('');
      return;
    }

    setSelectedDate(date);
    void fetchAvailableSlots(date);
  };

  useEffect(() => {
    if (showModal || showSuccessModal) {
      setMobileNavOpen(true);
    } else {
      setMobileNavOpen(false);
    }
  }, [showModal, showSuccessModal, setMobileNavOpen]);

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Check if clinic is manually closed first
    if (isClinicClosed) {
      // Form component will show clinic closed message below button
      return;
    }

    // Basic validation (form component handles detailed validation)
    if (!selectedDate || !name.trim() || !gender || !age || !phone.trim()) {
      // Form component will show field-level errors
      return;
    }

    const ageNum = parseInt(age);
    if (isNaN(ageNum) || ageNum < 1 || ageNum > 120) {
      // Form component will show field-level errors
      return;
    }

    // Validate phone number (Indian format: 10 digits)
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(phone)) {
      // Form component will show field-level errors
      return;
    }

    // Validate date constraints (sanity check)
    const dateValidation = validateDateConstraints(selectedDate);
    if (!dateValidation.isValid) {
      const errorMessage =
        dateValidation.error || 'Invalid date selected. Please try again.';

      setModalContent({
        title: 'Invalid Date',
        message: errorMessage,
        type: 'error',
      });
      setShowModal(true);

      setMessage({
        type: 'error',
        text: errorMessage,
      });
      return;
    }

    // TEMPORARY: daily online slot cap disabled (restore when 10-slot limit returns)
    /* PRESERVED slot-limit gate:
    if (availableOnlineSlots <= 0) {
      // Form component will show no slots message below button
      return;
    }
    */

    /* PRESERVED kill-switch block:
    if (PAYMENTS_TEMPORARILY_DISABLED) {
      setModalContent({
        title: 'Payments Temporarily Unavailable',
        message: PAYMENTS_OUTAGE_USER_MESSAGE,
        type: 'warning',
      });
      setShowModal(true);
      setMessage({
        type: 'error',
        text: PAYMENTS_OUTAGE_USER_MESSAGE,
      });
      return;
    }
    */

    if (!turnstileToken) {
      const errorMessage =
        'Please wait for the security check below to finish, then try again.';
      setModalContent({
        title: 'Security Check',
        message: errorMessage,
        type: 'warning',
      });
      setShowModal(true);
      setMessage({type: 'error', text: errorMessage});
      return;
    }
    const bookingTurnstileToken = turnstileToken;
    setTurnstileToken(null);
    setTurnstileKey(key => key + 1);

    setLoading(true);
    setMessage(null);

    try {
      // Step 1: Pre-validate availability (early check)
      const validation = await validateBookingAvailability(selectedDate);

      if (!validation.isAvailable) {
        const errorMessage =
          validation.error || 'No slots available. Please select another date.';

        // Show modal
        setModalContent({
          title: 'Booking Failed',
          message: errorMessage,
          type: 'error',
        });
        setShowModal(true);

        // Also set text message
        setMessage({
          type: 'error',
          text: errorMessage,
        });
        setLoading(false);
        return;
      }

      /* PRESERVED PhonePe path (restore when gateway returns):
      const result = await initiatePayment(
        selectedDate,
        name,
        gender,
        ageNum,
        phone,
      );

      if (!result.success) {
        const errorMessage =
          result.error || 'Failed to initiate payment. Please try again.';

        setModalContent({
          title: 'Payment Failed',
          message: errorMessage,
          type: 'error',
        });
        setShowModal(true);

        setMessage({
          type: 'error',
          text: errorMessage,
        });
      }
      */

      // TEMPORARY: book without PhonePe; payment collected at the clinic
      const result = await createPayAtClinicBooking(
        selectedDate,
        name,
        gender,
        ageNum,
        phone,
        bookingTurnstileToken,
      );

      if (!result.success) {
        const errorMessage =
          result.error || 'Failed to book appointment. Please try again.';

        setModalContent({
          title: 'Booking Failed',
          message: errorMessage,
          type: 'error',
        });
        setShowModal(true);

        setMessage({
          type: 'error',
          text: errorMessage,
        });
      } else {
        setBookingData(result.booking);
        setShowSuccessModal(true);
        setName('');
        setGender('');
        setAge('');
        setPhone('');
        await fetchAvailableSlots(result.booking.date, true);
      }
    } catch (error) {
      logger.error('Error booking appointment:', error);
      const errorMessage = 'Failed to book appointment. Please try again.';

      // Show modal
      setModalContent({
        title: 'Booking Error',
        message: errorMessage,
        type: 'error',
      });
      setShowModal(true);

      // Also set text message
      setMessage({
        type: 'error',
        text: errorMessage,
      });
    } finally {
      setLoading(false);
    }
  };

  const {actualTheme} = useTheme();

  const bgColor = actualTheme === 'light' ? 'bg-white' : 'bg-gray-800';

  return (
    <div className="flex min-h-screen flex-col">
      <main
        className="flex grow items-center justify-center px-4 py-6 md:py-12 lg:px-8"
        role="main">
        <section className="w-full max-w-7xl">
          <AppointmentHeader />

          {/* Search Appointment Button */}
          <div className="mb-6 flex justify-center">
            <button
              onClick={() => setShowSearchModal(true)}
              className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white shadow-md transition-colors hover:bg-blue-700">
              <i className="fa-solid fa-search mr-2"></i>
              Search Appointment/Receipt
            </button>
          </div>

          <article
            className={`mx-auto w-full max-w-4xl overflow-hidden rounded-2xl ${bgColor} shadow-xl`}>
            <div className="p-8 md:p-12">
              {/* Error/Success Message */}
              {message && (
                <div
                  className={`mb-6 rounded-lg p-4 ${
                    message.type === 'success'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                  {message.text}
                </div>
              )}

              {/* Important Information Boxes - Above Form */}
              <ImportantNotices />

              {/* Slot Availability */}
              <SlotAvailability
                availableSlots={availableOnlineSlots}
                selectedDate={selectedDate}
              />

              {/* Appointment Form */}
              <AppointmentForm
                selectedDate={selectedDate}
                setSelectedDate={handleDateChange}
                name={name}
                setName={setName}
                gender={gender}
                setGender={setGender}
                age={age}
                setAge={setAge}
                phone={phone}
                setPhone={setPhone}
                loading={loading}
                availableSlots={availableOnlineSlots}
                onSubmit={handleSubmit}
                today={today}
                maxDate={maxDateString}
                turnstileKey={turnstileKey}
                onTurnstileToken={setTurnstileToken}
              />

              {/* Payment Note */}
              <PaymentNote />

              {/* Privacy Policy Link */}
              <PrivacyPolicyLink />

              {/* Admin Download Button */}
              {(() => {
                const allowedAdminEmails: string[] = [
                  import.meta.env.VITE_FIREBASE_ADMIN_EMAIL1,
                  import.meta.env.VITE_FIREBASE_ADMIN_EMAIL2,
                ];
                const isAdmin = allowedAdminEmails.includes(user?.email || '');

                if (isAdmin) {
                  return (
                    <div className="mt-6 flex items-center justify-center gap-2">
                      <button
                        onClick={() => setShowControlModal(true)}
                        className="cursor-pointer rounded-lg bg-blue-600 px-6 py-3 font-medium text-white shadow-md transition-colors hover:bg-blue-700">
                        <i className="fa-solid fa-pen mr-2"></i>
                        Control Appointments
                      </button>
                      <button
                        onClick={() => setShowAdminModal(true)}
                        className="cursor-pointer rounded-lg bg-green-600 px-6 py-3 font-medium text-white shadow-md transition-colors hover:bg-green-700">
                        <i className="fa-solid fa-download mr-2"></i>
                        Download Bookings
                      </button>
                    </div>
                  );
                }
                return null;
              })()}
            </div>
          </article>
        </section>
      </main>

      {/* Alert Modal */}
      <AlertModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={modalContent.title}
        message={modalContent.message}
        type={modalContent.type}
      />

      {/* Success Modal with Receipt */}
      {showSuccessModal && bookingData && (
        <SuccessModal
          isOpen={showSuccessModal}
          onClose={() => {
            setShowSuccessModal(false);
            setBookingData(null);
          }}
          bookingData={bookingData}
        />
      )}

      {/* Search Appointment Modal */}
      {showSearchModal && (
        <Suspense
          fallback={
            <div className="bg-opacity-50 fixed inset-0 z-50 flex items-center justify-center bg-black">
              <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-white"></div>
            </div>
          }>
          <SearchAppointmentModal
            isOpen={showSearchModal}
            onClose={() => setShowSearchModal(false)}
          />
        </Suspense>
      )}

      {/* Admin Download Modal */}
      {showAdminModal && (
        <Suspense
          fallback={
            <div className="bg-opacity-50 fixed inset-0 z-50 flex items-center justify-center bg-black">
              <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-white"></div>
            </div>
          }>
          <AdminDownloadModal
            isOpen={showAdminModal}
            onClose={() => setShowAdminModal(false)}
          />
        </Suspense>
      )}

      {/* Admin Control Modal */}
      {showControlModal && (
        <Suspense
          fallback={
            <div className="bg-opacity-50 fixed inset-0 z-50 flex items-center justify-center bg-black">
              <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-white"></div>
            </div>
          }>
          <AdminControlModal
            isOpen={showControlModal}
            onClose={() => setShowControlModal(false)}
          />
        </Suspense>
      )}
    </div>
  );
};
