import {handleGeoRestrictionError} from '../utils/modalHelpers';
import {logger} from '../utils/logger';
import type {BookingTableData} from '../types/booking';
import {adminFetch} from './adminSession';

export type AdminBookingsResult =
  | {ok: true; bookings: BookingTableData[]}
  | {ok: false; error: string};

/**
 * Fetch all bookings for a date (admin session cookie).
 */
export async function fetchAdminBookings(
  date: string,
): Promise<AdminBookingsResult> {
  try {
    const response = await adminFetch(`/api/protected/bookings/${date}`);
    if (!response || response.status === 401) {
      return {
        ok: false,
        error: 'Authentication required. Please log in again.',
      };
    }

    const data = await response.json();

    if (data.success && data.bookings) {
      return {ok: true, bookings: data.bookings};
    }

    return {ok: false, error: handleGeoRestrictionError(data)};
  } catch (error) {
    logger.error('Error fetching bookings:', error);
    return {ok: false, error: 'Failed to fetch bookings. Please try again.'};
  }
}
