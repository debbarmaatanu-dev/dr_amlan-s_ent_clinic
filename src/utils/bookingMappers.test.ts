import {describe, expect, it} from '@jest/globals';
import {toPaymentBookingData} from './bookingMappers';
import type {BookingTableData} from '../types/booking';

describe('toPaymentBookingData', () => {
  it('maps table rows into receipt booking data', () => {
    const row: BookingTableData = {
      slotNumber: 2,
      name: 'Pat',
      phone: '9876543210',
      date: '2026-09-03',
      gender: 'Female',
      age: 30,
      amount: 500,
      paymentId: 'pay_1',
      orderId: 'ord_1',
      paymentMethod: 'UPI',
      paymentStatus: 'successful',
      timestamp: '2026-12-24T12:45:00.000Z',
      refundInfo: {refundId: 'rf_1', reason: 'n/a'},
    };

    expect(toPaymentBookingData(row)).toEqual({
      slotNumber: 2,
      date: '2026-09-03',
      name: 'Pat',
      gender: 'Female',
      age: 30,
      phone: '9876543210',
      amount: 500,
      paymentId: 'pay_1',
      orderId: 'ord_1',
      paymentMethod: 'UPI',
      paymentStatus: 'successful',
      timestamp: '2026-12-24T12:45:00.000Z',
      refundInfo: {refundId: 'rf_1', reason: 'n/a'},
    });
  });

  it('preserves pay-at-clinic status and method for receipt mapping', () => {
    const row: BookingTableData = {
      slotNumber: 1,
      name: 'Clinic Pay',
      phone: '9876543210',
      date: '2026-09-04',
      gender: 'Male',
      age: 40,
      amount: 500,
      paymentId: 'PAY_AT_CLINIC',
      orderId: 'clinic_1',
      paymentMethod: 'pay_at_clinic',
      paymentStatus: 'pay_at_clinic',
    };

    expect(toPaymentBookingData(row)).toEqual(
      expect.objectContaining({
        paymentId: 'PAY_AT_CLINIC',
        paymentMethod: 'pay_at_clinic',
        paymentStatus: 'pay_at_clinic',
        amount: 500,
      }),
    );
  });
});
