'use client';

import Link from 'next/link';
import { DAYS } from '@/data/days';
import { useCollected } from '@/components/hooks';
import { Icon } from '@/components/icons';
import { formatUnlock, isDayOpen, latestOpenDay, unlockDate } from '@/lib/time';

export interface CalendarStripProps {
  year: number;
  now: Date | null;
  /** The day shown on the current gift page, if any. */
  currentDay?: number;
}

/** Ten-day strip: open days link to their gift, locked days stay put. */
export function CalendarStrip({ year, now, currentDay }: CalendarStripProps) {
  const { collected, ready } = useCollected(year);
  const openDay = now ? latestOpenDay(now, year) : 0;

  return (
    <nav aria-label="Gift calendar" data-testid="calendar-strip" className="panel p-3 sm:p-4">
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 px-0.5">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ember-300/80">
          <Icon name="calendar" className="h-3.5 w-3.5" />
          January 1–10 · {year}
        </div>
        <div className="flex items-center gap-3 text-[11px] text-ember-200/55">
          <span className="inline-flex items-center gap-1">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" /> Collected
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="inline-block h-2 w-2 rounded-full bg-ember-400" /> Open
          </span>
          <span className="inline-flex items-center gap-1">
            <Icon name="lock" className="h-2.5 w-2.5" /> Locked
          </span>
        </div>
      </div>

      <ol className="grid grid-cols-5 gap-1.5 sm:gap-2 lg:grid-cols-10">
        {DAYS.map(({ day }) => {
          const date = unlockDate(day, year);
          const isOpen = now !== null && isDayOpen(day, now, year);
          const isToday = isOpen && day === openDay;
          const isCollected = isOpen && ready && collected.includes(day);
          const isCurrent = day === currentDay;
          const weekday = date.toLocaleDateString('en-US', { weekday: 'short' });

          const status = !now
            ? 'loading'
            : !isOpen
              ? 'locked'
              : isCollected
                ? 'collected'
                : 'open';
          const label = `Day ${day}, January ${day}, ${weekday}: ${status}`;

          const cellClass = [
            'relative flex h-full flex-col items-center justify-center gap-0.5 rounded-xl border px-1 py-2 text-center transition duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-ember-300',
            !now
              ? 'border-white/5 bg-white/[0.02] text-stone-500'
              : !isOpen
                ? 'border-white/[0.05] bg-black/25 text-stone-500'
                : isToday
                  ? 'border-gold-400/70 bg-gradient-to-b from-ember-500/25 to-gold-400/10 text-ember-50 shadow-glow'
                  : 'border-ember-400/25 bg-white/[0.04] text-ember-50 hover:-translate-y-0.5 hover:border-ember-400/60 hover:bg-ember-400/10',
            isCollected && !isToday ? 'border-emerald-400/40' : '',
            isCurrent && !isToday ? 'ring-1 ring-ember-300/70' : '',
          ]
            .filter(Boolean)
            .join(' ');

          const content = (
            <>
              <span className="text-[10px] font-semibold uppercase tracking-wider opacity-65">
                {weekday}
              </span>
              <span className="text-lg font-black leading-none">{date.getDate()}</span>
              {now ? (
                <span
                  className={`absolute -right-1 -top-1 grid h-4 w-4 place-items-center rounded-full border border-ink-950 ${
                    isCollected
                      ? 'bg-emerald-400 text-ink-950'
                      : isOpen
                        ? 'bg-ember-400 text-ink-950'
                        : 'bg-ink-700 text-stone-400'
                  }`}
                >
                  {isCollected ? (
                    <Icon name="check" className="h-2.5 w-2.5" />
                  ) : isOpen ? (
                    <span className="h-1.5 w-1.5 rounded-full bg-ink-950" />
                  ) : (
                    <Icon name="lock" className="h-2.5 w-2.5" />
                  )}
                </span>
              ) : null}
            </>
          );

          return (
            <li key={day} className="min-w-0">
              {isOpen ? (
                <Link
                  href={`/day/${day}`}
                  aria-label={label}
                  aria-current={isCurrent ? 'page' : undefined}
                  data-testid={`calendar-day-${day}`}
                  data-state={status}
                  className={`${cellClass} cursor-pointer`}
                >
                  {content}
                </Link>
              ) : (
                <div
                  role="img"
                  aria-label={label}
                  title={
                    now
                      ? `Locked. Opens ${formatUnlock(day, year)}.`
                      : 'Checking your local date…'
                  }
                  data-testid={`calendar-day-${day}`}
                  data-state={status}
                  className={`${cellClass} cursor-not-allowed`}
                >
                  {content}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function CalendarStripSkeleton() {
  return (
    <div
      className="panel animate-pulse p-3 sm:p-4"
      aria-hidden="true"
      data-testid="calendar-strip-skeleton"
    >
      <div className="mb-3 h-4 w-44 rounded bg-white/5" />
      <div className="grid grid-cols-5 gap-1.5 sm:gap-2 lg:grid-cols-10">
        {DAYS.map(({ day }) => (
          <div key={day} className="h-[54px] rounded-xl bg-white/[0.03]" />
        ))}
      </div>
    </div>
  );
}
