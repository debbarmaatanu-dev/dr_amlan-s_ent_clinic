import type {
  CachedSlots,
  DateValidationResult,
  BookingAvailabilityResult,
  PaymentInitiationResponse,
  PaymentBookingData,
} from '../types/types';
import {validateBookingDate} from '../constants/clinicSchedule';
import {logger} from '../utils/logger';
/* PRESERVED PhonePe redirect helper (used by initiatePayment):
import {redirectTo} from '../utils/redirect';
*/

// Re-export types for backward compatibility
export type {PaymentBookingData, BookingData} from '../types/types';

// Client-side cache for slot availability (30 second TTL)
const slotsCache = new Map<string, CachedSlots>();
const CACHE_TTL = 30000; // 30 seconds in milliseconds

/**
 * Clear expired cache entries
 */
const clearExpiredCache = (): void => {
  const now = Date.now();
  const keysToDelete: string[] = [];

  slotsCache.forEach((value, key) => {
    if (now - value.timestamp > CACHE_TTL) {
      keysToDelete.push(key);
    }
  });

  keysToDelete.forEach(key => slotsCache.delete(key));
};

/**
 * Clear cache for a specific date (used after booking)
 */
export const clearSlotCache = (dateString: string): void => {
  slotsCache.delete(dateString);
};

/**
 * Clear all cache entries
 */
export const clearAllSlotCache = (): void => {
  slotsCache.clear();
};

/**
 * Format date string from YYYY-MM-DD to DD-MM-YYYY for Firestore document ID
 */
export const formatDateToDocId = (dateString: string): string => {
  const [year, month, day] = dateString.split('-');
  return `${day}-${month}-${year}`;
};

/**
 * Check available online slots for a specific date (with caching)
 */
export const checkAvailableSlots = async (
  dateString: string,
  forceRefresh = false,
): Promise<number> => {
  try {
    // Clear expired cache entries periodically
    clearExpiredCache();

    // Check cache first (unless force refresh)
    if (!forceRefresh) {
      const cached = slotsCache.get(dateString);
      const now = Date.now();

      if (cached && now - cached.timestamp < CACHE_TTL) {
        // Cache hit - return cached value
        logger.log(`[Cache HIT] Using cached slots for ${dateString}`);
        return cached.slots;
      }
    }

    // Cache miss or expired - fetch via backend (Admin SDK; Firestore client reads disabled)
    logger.log(`[Cache MISS] Fetching slots from API for ${dateString}`);
    const response = await fetch(
      `${import.meta.env.VITE_API_BACKEND_URL}/api/appointment/available-slots?date=${encodeURIComponent(dateString)}`,
      {method: 'GET', headers: {'Content-Type': 'application/json'}},
    );
    const data = (await response.json()) as {
      success?: boolean;
      availableSlots?: number;
      error?: string;
    };

    if (
      !response.ok ||
      !data.success ||
      typeof data.availableSlots !== 'number'
    ) {
      throw new Error(data.error || `Slot check failed (${response.status})`);
    }

    const availableSlots = data.availableSlots;

    // Update cache
    slotsCache.set(dateString, {
      slots: availableSlots,
      timestamp: Date.now(),
    });

    return availableSlots;
  } catch (error) {
    logger.error('Error checking slots:', error);
    throw error;
  }
};

/**
 * Validate date constraints (schedule, advance window, same-day cutoffs)
 */
export const validateDateConstraints = (
  dateString: string,
): DateValidationResult => {
  return validateBookingDate(dateString);
};

/**
 * Validate if booking is possible before attempting
 * This provides an early check but transaction is still needed for final validation
 */
export const validateBookingAvailability = async (
  dateString: string,
): Promise<BookingAvailabilityResult> => {
  try {
    // First validate date constraints
    const dateValidation = validateDateConstraints(dateString);
    if (!dateValidation.isValid) {
      return {
        isAvailable: false,
        availableSlots: 0,
        error: dateValidation.error,
      };
    }

    const availableSlots = await checkAvailableSlots(dateString);

    // TEMPORARY: daily online slot cap disabled (restore when 10-slot limit returns)
    /* PRESERVED slot-limit gate:
    if (availableSlots <= 0) {
      return {
        isAvailable: false,
        availableSlots: 0,
        error: 'No slots available for this date.',
      };
    }
    */

    return {
      isAvailable: true,
      availableSlots,
    };
  } catch (error) {
    logger.error('Error validating booking:', error);
    return {
      isAvailable: false,
      availableSlots: 0,
      error: 'Unable to validate availability. Please try again.',
    };
  }
};

/**
 * TEMPORARY: Book online with payment at the clinic (no PhonePe redirect).
 */
export const createPayAtClinicBooking = async (
  date: string,
  name: string,
  gender: string,
  age: number,
  phone: string,
  turnstileToken: string,
): Promise<
  {success: true; booking: PaymentBookingData} | {success: false; error: string}
> => {
  try {
    const response = await fetch(
      `${import.meta.env.VITE_API_BACKEND_URL}/api/appointment/book-pay-at-clinic`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Turnstile-Token': turnstileToken,
        },
        body: JSON.stringify({date, name, gender, age, phone, amount: 500}),
      },
    );

    const data = await response.json();
    logger.log('Pay-at-clinic booking response:', data);

    if (!data.success) {
      if (data.code === 'GEO_RESTRICTED') {
        return {
          success: false,
          error:
            'This service is only available in India. Please contact us if you believe this is an error.',
        };
      }

      if (data.code === 'CLINIC_CLOSED') {
        return {
          success: false,
          error: data.error || 'Bookings are temporarily closed.',
        };
      }

      return {
        success: false,
        error: data.error || 'Failed to book appointment',
      };
    }

    return {
      success: true,
      booking: {
        slotNumber: data.booking.slotNumber,
        date: data.booking.date,
        name: data.booking.name,
        gender: data.booking.gender,
        age: data.booking.age,
        phone: data.booking.phone,
        amount: data.booking.amount,
        paymentId: data.booking.paymentId,
        orderId: data.booking.orderId,
        paymentMethod: data.booking.paymentMethod,
        paymentStatus: data.booking.paymentStatus,
      },
    };
  } catch (error) {
    logger.error('Pay-at-clinic booking error:', error);
    return {success: false, error: 'Failed to book appointment'};
  }
};

/**
 * TEMPORARY: PhonePe client helpers disabled (backend SDK uninstalled).
 * Full implementations: `src/preserved/phonepe/appointmentPayment.preserved.ts`
 */
export const initiatePayment = async (
  _date: string,
  _name: string,
  _gender: string,
  _age: number,
  _phone: string,
): Promise<PaymentInitiationResponse> => {
  logger.warn('initiatePayment blocked: PhonePe temporarily disabled');
  return {
    success: false,
    error:
      'Online PhonePe payments are temporarily disabled. Book online and pay during your visit.',
  };
};

export type PaymentCallbackResult =
  | {ok: true; booking: PaymentBookingData}
  | {ok: false; title: string; message: string};

export const resolvePaymentCallback = async (
  _transactionId: string,
): Promise<PaymentCallbackResult> => {
  logger.warn('resolvePaymentCallback blocked: PhonePe temporarily disabled');
  return {
    ok: false,
    title: 'Online payments unavailable',
    message:
      'Online PhonePe payments are temporarily disabled. Book online and pay during your visit.',
  };
};
