'use client';

import { useEffect, useState } from 'react';
import { Icon } from '@/components/icons';
import { formatClock, formatShortDate, formatWeekday, getTimeZoneLabel } from '@/lib/time';

/** Shows the visitor's local date and time, clearly labelled. */
export function LocalClock({ now }: { now: Date | null }) {
  const [timeZone, setTimeZone] = useState<string | null>(null);

  useEffect(() => {
    setTimeZone(getTimeZoneLabel());
  }, []);

  if (!now) {
    return (
      <div
        data-testid="local-clock-loading"
        aria-hidden="true"
        className="h-[52px] w-[220px] max-w-[55vw] animate-pulse rounded-2xl border border-white/10 bg-white/5"
      />
    );
  }

  return (
    <div
      data-testid="local-clock"
      className="rounded-2xl border border-ember-400/20 bg-ink-900/70 px-3.5 py-2 text-right backdrop-blur"
    >
      <div className="flex items-center justify-end gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-ember-300/75">
        <Icon name="clock" className="h-3 w-3" />
        <span>Your local time</span>
        {timeZone ? (
          <span className="hidden max-w-[150px] truncate text-ember-200/40 normal-case tracking-normal sm:inline">
            · {timeZone}
          </span>
        ) : null}
      </div>
      <div className="mt-0.5 font-mono text-xs text-ember-50 sm:text-sm">
        <span data-testid="clock-date">
          {formatWeekday(now)}, {formatShortDate(now)}, {now.getFullYear()}
        </span>
        <span className="mx-1.5 text-ember-300/40">·</span>
        <span data-testid="clock-time" className="tabular-nums">
          {formatClock(now)}
        </span>
      </div>
    </div>
  );
}
