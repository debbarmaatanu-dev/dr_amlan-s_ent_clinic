import {afterEach, beforeEach, describe, expect, it, jest} from '@jest/globals';
import {adminFetch} from './adminSession';
import {fetchAdminBookings} from './adminBookingsApi';

jest.mock('./adminSession', () => ({
  adminFetch: jest.fn(),
}));

const adminFetchMock = jest.mocked(adminFetch);

describe('fetchAdminBookings', () => {
  beforeEach(() => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    adminFetchMock.mockReset();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('requires an admin session', async () => {
    adminFetchMock.mockResolvedValue(null);
    await expect(fetchAdminBookings('2026-09-03')).resolves.toEqual({
      ok: false,
      error: 'Authentication required. Please log in again.',
    });

    adminFetchMock.mockResolvedValue({status: 401} as Response);
    await expect(fetchAdminBookings('2026-09-03')).resolves.toEqual({
      ok: false,
      error: 'Authentication required. Please log in again.',
    });
  });

  it('fetches bookings through the session', async () => {
    const bookings = [{slotNumber: 1, name: 'Pat', phone: '9876543210'}];
    adminFetchMock.mockResolvedValue({
      status: 200,
      json: async () => ({success: true, bookings}),
    } as Response);

    await expect(fetchAdminBookings('2026-09-03')).resolves.toEqual({
      ok: true,
      bookings,
    });
    expect(adminFetchMock).toHaveBeenCalledWith(
      '/api/protected/bookings/2026-09-03',
    );
  });

  it('maps backend and network failures', async () => {
    adminFetchMock.mockResolvedValueOnce({
      status: 200,
      json: async () => ({success: false, error: 'No bookings'}),
    } as Response);

    await expect(fetchAdminBookings('2026-09-03')).resolves.toEqual({
      ok: false,
      error: 'No bookings',
    });

    adminFetchMock.mockRejectedValueOnce(new Error('offline'));

    await expect(fetchAdminBookings('2026-09-03')).resolves.toEqual({
      ok: false,
      error: 'Failed to fetch bookings. Please try again.',
    });
  });
});
