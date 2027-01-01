/**
 * Local calendar helpers. Prefer calling these from state initializers /
 * effects / event handlers — not during render — so React Compiler purity
 * rules stay clean.
 */

/** YYYY-MM-DD in the local timezone. */
export function toLocalDateISO(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/** Today as YYYY-MM-DD (local). */
export function getTodayLocalISO(): string {
  return toLocalDateISO(new Date());
}

/** Today + N days as YYYY-MM-DD (local). */
export function getLocalISODaysFromToday(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return toLocalDateISO(date);
}

/** Format YYYY-MM-DD for Indian locale long weekday display. */
export function formatLocalAppointmentDate(isoDate: string): string {
  return new Date(isoDate + 'T00:00:00').toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

const BOOKED_ON_FORMAT: Intl.DateTimeFormatOptions = {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
};

/** Current local date-time string for receipt "Booked on" line. */
export function formatLocalBookedOnNow(): string {
  return new Date().toLocaleString('en-IN', BOOKED_ON_FORMAT);
}

/**
 * Receipt "Booked on" line from the booking's stored ISO timestamp.
 * Falls back to now when the timestamp is missing or invalid (a booking
 * that was just made may not carry one).
 */
export function formatLocalBookedOn(timestamp?: string): string {
  const bookedAt = timestamp ? new Date(timestamp) : null;
  if (!bookedAt || Number.isNaN(bookedAt.getTime())) {
    return formatLocalBookedOnNow();
  }
  return bookedAt.toLocaleString('en-IN', BOOKED_ON_FORMAT);
}
