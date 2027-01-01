import {describe, expect, it} from '@jest/globals';
import {render, screen} from '@testing-library/react';
import {BookingReceipt} from './BookingReceipt';
import type {PaymentBookingData} from '../types/types';

const paidBooking: PaymentBookingData = {
  slotNumber: 2,
  date: '2026-09-03',
  name: 'Pat Patient',
  gender: 'Female',
  age: 30,
  phone: '9876543210',
  amount: 500,
  paymentId: 'txn_paid_1',
  orderId: 'ord_paid_1',
  paymentMethod: 'UPI',
  paymentStatus: 'paid',
};

const clinicBooking: PaymentBookingData = {
  ...paidBooking,
  paymentId: 'PAY_AT_CLINIC',
  orderId: 'clinic_abc123',
  paymentMethod: 'pay_at_clinic',
  paymentStatus: 'pay_at_clinic',
};

describe('BookingReceipt', () => {
  it('shows paid PhonePe-style payment details for paid bookings', () => {
    render(<BookingReceipt bookingData={paidBooking} />);

    expect(screen.getByText('Amount Paid:')).toBeInTheDocument();
    expect(screen.getByText('Paid')).toBeInTheDocument();
    expect(screen.getByText('txn_paid_1')).toBeInTheDocument();
    expect(
      screen.queryByText('Payable during your visit'),
    ).not.toBeInTheDocument();
  });

  it('shows pay-at-clinic wording for temporary unpaid bookings', () => {
    render(<BookingReceipt bookingData={clinicBooking} />);

    expect(screen.getByText('Amount Due:')).toBeInTheDocument();
    expect(screen.getByText('Payable during your visit')).toBeInTheDocument();
    expect(screen.getByText('At the counter')).toBeInTheDocument();
    expect(screen.getByText('clinic_abc123')).toBeInTheDocument();
    expect(
      screen.getByText(/Payment will be collected during your visit/i),
    ).toBeInTheDocument();
    expect(screen.queryByText('Amount Paid:')).not.toBeInTheDocument();
  });

  it('shows the stored booking time in the Booked on line', () => {
    const stored = new Date(2026, 11, 24, 18, 15, 0).toISOString();
    render(
      <BookingReceipt bookingData={{...paidBooking, timestamp: stored}} />,
    );

    const bookedOn = screen.getByText(/^Booked on:/);
    expect(bookedOn.textContent).toMatch(/24/);
    expect(bookedOn.textContent).toMatch(/Dec/);
    expect(bookedOn.textContent).toMatch(/2026/);
  });
});
