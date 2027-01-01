import {afterEach, describe, expect, it, jest} from '@jest/globals';
import {
  formatLocalAppointmentDate,
  formatLocalBookedOn,
  formatLocalBookedOnNow,
  getLocalISODaysFromToday,
  getTodayLocalISO,
  toLocalDateISO,
} from './calendarDates';

describe('calendarDates', () => {
  afterEach(() => {
    jest.useRealTimers();
  });

  it('formats a Date as local YYYY-MM-DD', () => {
    expect(toLocalDateISO(new Date(2026, 8, 3))).toBe('2026-09-03');
  });

  it('returns today and offset days as local ISO', () => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date(2026, 8, 3, 12, 0, 0));

    expect(getTodayLocalISO()).toBe('2026-09-03');
    expect(getLocalISODaysFromToday(10)).toBe('2026-09-13');
  });

  it('formats appointment and booked-on strings', () => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date(2026, 8, 3, 15, 30, 0));

    expect(formatLocalAppointmentDate('2026-09-03')).toMatch(/September/);
    expect(formatLocalBookedOnNow()).toMatch(/2026/);
  });

  it('formats a stored booking time, not the current time', () => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date(2027, 0, 1, 10, 0, 0));
    const stored = new Date(2026, 11, 24, 18, 15, 0).toISOString();

    const bookedOn = formatLocalBookedOn(stored);
    expect(bookedOn).toMatch(/24/);
    expect(bookedOn).toMatch(/Dec/);
    expect(bookedOn).toMatch(/2026/);
    expect(bookedOn).not.toMatch(/2027/);
  });

  it('falls back to now when the stored time is missing or invalid', () => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date(2027, 0, 1, 10, 0, 0));

    expect(formatLocalBookedOn(undefined)).toBe(formatLocalBookedOnNow());
    expect(formatLocalBookedOn('not-a-date')).toBe(formatLocalBookedOnNow());
  });
});
