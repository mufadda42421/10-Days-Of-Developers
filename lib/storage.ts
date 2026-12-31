import { TOTAL_DAYS } from '@/data/days';

const COLLECTED_PREFIX = 'dev-gifts:collected:';

/** Fires on window when the collected list changes in this tab. */
export const COLLECTED_EVENT = 'dev-gifts:collected';

function storageKey(year: number): string {
  return `${COLLECTED_PREFIX}${year}`;
}

function isValidDay(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 1 && value <= TOTAL_DAYS;
}

/** Read the days the visitor has opened for an edition. Never throws. */
export function readCollected(year: number): number[] {
  try {
    const raw = window.localStorage.getItem(storageKey(year));
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return Array.from(new Set(parsed.filter(isValidDay))).sort((a, b) => a - b);
  } catch {
    return [];
  }
}

function writeCollected(year: number, days: number[]): void {
  try {
    window.localStorage.setItem(storageKey(year), JSON.stringify(days));
  } catch {
    // Storage can be full or blocked. Progress just will not persist.
  }
  try {
    window.dispatchEvent(new CustomEvent(COLLECTED_EVENT, { detail: { year } }));
  } catch {
    // Ignore environments without a window event system.
  }
}

/** Mark a day as collected. Returns true only when it was new. */
export function addCollected(year: number, day: number): boolean {
  if (!isValidDay(day)) return false;
  const current = readCollected(year);
  if (current.includes(day)) return false;
  writeCollected(year, [...current, day].sort((a, b) => a - b));
  return true;
}
