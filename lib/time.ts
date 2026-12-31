import { TOTAL_DAYS } from '@/data/days';

/** Gifts unlock in January, at local midnight. */
export const GIFT_MONTH = 0;

/**
 * Which edition of Dev Gifts is shown for a local date.
 * - January to November: this year's edition. Days stay open after they unlock.
 * - December: next year's edition, so the countdown to January 1 is ready.
 */
export function getEditionYear(now: Date): number {
  const year = now.getFullYear();
  return now.getMonth() === 11 ? year + 1 : year;
}

/** Local midnight at the start of the gift day. */
export function unlockDate(day: number, year: number): Date {
  return new Date(year, GIFT_MONTH, day, 0, 0, 0, 0);
}

export function isDayOpen(day: number, now: Date, year: number): boolean {
  return now.getTime() >= unlockDate(day, year).getTime();
}

/** The newest unlocked day. Zero if no gift is open yet. */
export function latestOpenDay(now: Date, year: number): number {
  let latest = 0;
  for (let day = 1; day <= TOTAL_DAYS; day++) {
    if (isDayOpen(day, now, year)) latest = day;
    else break;
  }
  return latest;
}

/** The first day that is still locked. Null when all 10 are open. */
export function nextLockedDay(now: Date, year: number): number | null {
  for (let day = 1; day <= TOTAL_DAYS; day++) {
    if (!isDayOpen(day, now, year)) return day;
  }
  return null;
}

export interface TimeParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function splitDuration(ms: number): TimeParts {
  const total = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

export function pad2(value: number): string {
  return value.toString().padStart(2, '0');
}

export function formatLongDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatShortDate(date: Date): string {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function formatWeekday(date: Date): string {
  return date.toLocaleDateString('en-US', { weekday: 'short' });
}

export function formatClock(date: Date): string {
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
  });
}

/** Example: "Saturday, January 2, 2027 at 12:00 AM". */
export function formatUnlock(day: number, year: number): string {
  return `${formatLongDate(unlockDate(day, year))} at 12:00 AM`;
}

/** The visitor's time zone name, for example "Europe/Berlin" or "UTC". */
export function getTimeZoneLabel(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'local time';
  } catch {
    return 'local time';
  }
}
