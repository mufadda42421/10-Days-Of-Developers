'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  COLLECTED_EVENT,
  addCollected,
  readCollected,
} from '@/lib/storage';

/**
 * The visitor's local clock, ticking once a second.
 * Returns null on the server and during the first client render,
 * so time-based UI never causes a hydration mismatch.
 */
export function useNow(): Date | null {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return now;
}

export interface CollectedState {
  /** Days already opened for this edition. */
  collected: number[];
  /** True after localStorage has been read on the client. */
  ready: boolean;
  /** Save a day. Returns true only when it was not saved before. */
  mark: (day: number) => boolean;
}

/** Collected days for the edition, synced across components and tabs. */
export function useCollected(year: number | null): CollectedState {
  const [collected, setCollected] = useState<number[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (year === null) {
      setCollected([]);
      setReady(false);
      return;
    }
    const sync = () => setCollected(readCollected(year));
    sync();
    setReady(true);
    window.addEventListener(COLLECTED_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(COLLECTED_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, [year]);

  const mark = useCallback(
    (day: number) => {
      if (year === null) return false;
      return addCollected(year, day);
    },
    [year],
  );

  return { collected, ready, mark };
}
