import {afterEach, beforeEach, describe, expect, it, jest} from '@jest/globals';
import {adminFetch} from './adminSession';
import {
  controlClinicClosure,
  fetchProtectedClinicStatus,
  turnOnClinicBookings,
} from './adminClinicApi';

jest.mock('./adminSession', () => ({
  adminFetch: jest.fn(),
}));

const adminFetchMock = jest.mocked(adminFetch);

const reply = (body: unknown, status = 200) =>
  ({status, json: async () => body}) as Response;

describe('adminClinicApi', () => {
  beforeEach(() => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    adminFetchMock.mockReset();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('fetchProtectedClinicStatus', () => {
    it('requires an admin session', async () => {
      adminFetchMock.mockResolvedValueOnce(null);
      await expect(fetchProtectedClinicStatus()).resolves.toEqual({
        ok: false,
        authRequired: true,
        error: 'Authentication required',
      });

      adminFetchMock.mockResolvedValueOnce(reply({}, 401));
      await expect(fetchProtectedClinicStatus()).resolves.toEqual({
        ok: false,
        authRequired: true,
        error: 'Authentication required',
      });
    });

    it('returns status on success', async () => {
      const status = {
        isManuallyOverridden: true,
        closedFrom: '2026-09-01',
        closedTill: '2026-09-05',
      };
      adminFetchMock.mockResolvedValue(reply({success: true, status}));

      await expect(fetchProtectedClinicStatus()).resolves.toEqual({
        ok: true,
        status,
      });
      expect(adminFetchMock).toHaveBeenCalledWith(
        '/api/protected/clinic-status',
      );
    });
  });

  describe('controlClinicClosure', () => {
    it('posts closure dates and builds success message', async () => {
      adminFetchMock.mockResolvedValue(reply({success: true}));

      await expect(
        controlClinicClosure('2026-09-03', '2026-09-05'),
      ).resolves.toEqual({
        ok: true,
        message: 'Clinic bookings closed from 2026-09-03 to 2026-09-05',
      });
      expect(adminFetchMock).toHaveBeenCalledWith(
        '/api/protected/control-clinic',
        {
          method: 'POST',
          body: JSON.stringify({
            closedFrom: '2026-09-03',
            closedTill: '2026-09-05',
          }),
        },
      );

      await expect(controlClinicClosure('2026-09-03', null)).resolves.toEqual({
        ok: true,
        message:
          'Clinic bookings closed from 2026-09-03 until manually reopened',
      });
    });

    it('returns backend and network errors', async () => {
      adminFetchMock.mockResolvedValueOnce(
        reply({success: false, error: 'Denied'}),
      );
      await expect(controlClinicClosure('2026-09-03', null)).resolves.toEqual({
        ok: false,
        error: 'Denied',
      });

      adminFetchMock.mockRejectedValueOnce(new Error('offline'));
      await expect(controlClinicClosure('2026-09-03', null)).resolves.toEqual({
        ok: false,
        error: 'Failed to update clinic status. Please try again.',
      });
    });
  });

  describe('turnOnClinicBookings', () => {
    it('posts turn-on and returns success', async () => {
      adminFetchMock.mockResolvedValue(reply({success: true}));

      await expect(turnOnClinicBookings()).resolves.toEqual({
        ok: true,
        message: 'Clinic bookings turned on for today',
      });
      expect(adminFetchMock).toHaveBeenCalledWith(
        '/api/protected/turn-on-clinic',
        {method: 'POST'},
      );
    });
  });
});
