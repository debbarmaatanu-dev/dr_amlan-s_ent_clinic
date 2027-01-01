import React, {useState} from 'react';
import type {PaymentBookingData} from '../types/types';
import {
  CLINIC_SCHEDULE_SUMMARY,
  getConsultationHoursLabelForDate,
} from '@/constants/clinicSchedule';
import {
  formatLocalAppointmentDate,
  formatLocalBookedOn,
} from '@/utils/calendarDates';

interface BookingReceiptProps {
  bookingData: PaymentBookingData;
}

export const BookingReceipt: React.FC<BookingReceiptProps> = ({
  bookingData,
}) => {
  const [formattedDate] = useState(() =>
    formatLocalAppointmentDate(bookingData.date),
  );
  // Stored booking time from search results; now for a just-made booking.
  const [bookingTime] = useState(() =>
    formatLocalBookedOn(bookingData.timestamp),
  );

  return (
    <div
      id="booking-receipt"
      className="mx-auto max-w-2xl rounded-lg bg-white p-8 shadow-lg">
      {/* Header */}
      <div className="mb-6 border-b-2 border-blue-600 pb-4 text-center">
        <h1 className="text-2xl font-bold text-blue-600">
          Major Amlan&apos;s ENT &amp; Allergy Care
        </h1>
        <p className="text-sm text-gray-600">MBBS, MS ENT</p>
        <p className="text-sm text-gray-600">Army Medical Corps (Retd.)</p>
        <p className="mt-2 text-xs text-gray-500">
          Capital pathlab, in between Sankar Chowmuhani and Bijoykumar
          Chowmuhani, near Lenskart
        </p>
        <p className="text-xs text-gray-500">Agartala, West Tripura - 799001</p>
        <p className="text-xs text-gray-500">Ph: +91 6033521499</p>
      </div>

      {/* Receipt Title */}
      <div className="mb-6 text-center">
        <h2 className="text-xl font-bold text-gray-800">
          Appointment Booking Receipt
        </h2>
        <p className="text-sm text-gray-500">Booked on: {bookingTime}</p>
      </div>

      {/* Success Icon: inline SVG, not the icon font, so the PDF capture
          needs no font download (blocked by connect-src on the live site). */}
      <div className="mb-6 flex justify-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <svg
            className="h-[1.875rem] w-[1.875rem] text-green-600"
            viewBox="0 0 448 512"
            fill="currentColor"
            aria-hidden="true"
            data-testid="receipt-success-icon">
            <path d="M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z" />
          </svg>
        </div>
      </div>

      {/* Appointment Details */}
      <div className="mb-6 rounded-lg bg-blue-50 p-4">
        <h3 className="mb-3 font-semibold text-gray-800">
          Appointment Details
        </h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Slot Number:</span>
            <span className="font-semibold text-blue-600">
              #{bookingData.slotNumber}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Date:</span>
            <span className="font-semibold text-gray-800">{formattedDate}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Time:</span>
            <span className="font-semibold text-gray-800">
              {getConsultationHoursLabelForDate(bookingData.date)}
            </span>
          </div>
        </div>
      </div>

      {/* Patient Details */}
      <div className="mb-6 rounded-lg bg-gray-50 p-4">
        <h3 className="mb-3 font-semibold text-gray-800">Patient Details</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Name:</span>
            <span className="font-semibold text-gray-800">
              {bookingData.name}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Gender:</span>
            <span className="text-gray-800 capitalize">
              {bookingData.gender}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Age:</span>
            <span className="text-gray-800">{bookingData.age} years</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Phone:</span>
            <span className="text-gray-800">+91 {bookingData.phone}</span>
          </div>
        </div>
      </div>

      {/* Payment Details */}
      {(() => {
        const isPayAtClinic =
          bookingData.paymentStatus === 'pay_at_clinic' ||
          bookingData.paymentMethod === 'pay_at_clinic' ||
          bookingData.paymentId === 'PAY_AT_CLINIC';

        /* PRESERVED PhonePe paid UI:
        Amount Paid / Payment Status: Paid / Payment Method / Payment ID / Order ID
        */

        if (isPayAtClinic) {
          return (
            <div className="mb-6 rounded-lg bg-amber-50 p-4">
              <h3 className="mb-3 font-semibold text-gray-800">
                Payment Details
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Amount Due:</span>
                  <span className="font-bold text-amber-700">
                    ₹{bookingData.amount}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Payment Status:</span>
                  <span className="font-semibold text-amber-700">
                    Payable during your visit
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Payment Method:</span>
                  <span className="text-gray-800">At the counter</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Booking ID:</span>
                  <span className="font-mono text-xs text-gray-800">
                    {bookingData.orderId}
                  </span>
                </div>
              </div>
              <p className="mt-3 text-xs text-amber-800">
                Please pay the ₹{bookingData.amount} consultation fee during
                your visit.
              </p>
            </div>
          );
        }

        return (
          <div className="mb-6 rounded-lg bg-green-50 p-4">
            <h3 className="mb-3 font-semibold text-gray-800">
              Payment Details
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Amount Paid:</span>
                <span className="font-bold text-green-600">
                  ₹{bookingData.amount}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Payment Status:</span>
                <span className="font-semibold text-green-600">Paid</span>
              </div>
              {bookingData.paymentMethod && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Payment Method:</span>
                  <span className="text-gray-800 uppercase">
                    {bookingData.paymentMethod}
                  </span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-gray-600">Payment ID:</span>
                <span className="font-mono text-xs text-gray-800">
                  {bookingData.paymentId}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Order ID:</span>
                <span className="font-mono text-xs text-gray-800">
                  {bookingData.orderId}
                </span>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Important Notes */}
      <div className="mb-6 rounded-lg border-l-4 border-yellow-500 bg-yellow-50 p-4">
        <h3 className="mb-2 font-semibold text-yellow-800">
          Important Instructions
        </h3>
        <ul className="space-y-1 text-sm text-yellow-700">
          <li>• Please arrive 10 minutes before your scheduled time</li>
          <li className="font-bold">• Bring this E-Receipt for verification</li>
          {(bookingData.paymentStatus === 'pay_at_clinic' ||
            bookingData.paymentMethod === 'pay_at_clinic' ||
            bookingData.paymentId === 'PAY_AT_CLINIC') && (
            <li className="font-bold">
              • Payment will be collected during your visit (₹
              {bookingData.amount})
            </li>
          )}
          <li>• Consultation hours: {CLINIC_SCHEDULE_SUMMARY}</li>
          <li>• For any queries, call: +91 6033521499</li>
        </ul>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-200 pt-4 text-center text-xs text-gray-500">
        <p>
          This is a computer-generated receipt and does not require signature
        </p>
        <p className="mt-1">
          Thank you for choosing Major Amlan&apos;s ENT &amp; Allergy Care
        </p>
      </div>
    </div>
  );
};
