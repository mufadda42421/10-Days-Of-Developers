'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { DAYS, TOTAL_DAYS, getDayMeta } from '@/data/days';
import { CalendarStrip, CalendarStripSkeleton } from '@/components/CalendarStrip';
import { Confetti } from '@/components/Confetti';
import { Countdown } from '@/components/Countdown';
import { DayCard } from '@/components/DayCard';
import { SiteHeader } from '@/components/SiteHeader';
import { WorldClock } from '@/components/WorldClock';
import { Icon } from '@/components/icons';
import { useCollected, useNow } from '@/components/hooks';
import {
  formatUnlock,
  getEditionYear,
  isDayOpen,
  latestOpenDay,
  nextLockedDay,
  unlockDate,
} from '@/lib/time';

function NextGiftPanel({ now, year }: { now: Date | null; year: number | null }) {
  if (now === null || year === null) {
    return (
      <div
        aria-hidden="true"
        className="h-56 animate-pulse rounded-2xl border border-white/10 bg-white/[0.03]"
      />
    );
  }

  const nextDay = nextLockedDay(now, year);

  if (nextDay === null) {
    return (
      <div
        data-testid="next-gift"
        className="rounded-2xl border border-emerald-400/25 bg-ink-950/60 p-5 sm:p-6"
      >
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-300">
          <Icon name="check" className="h-4 w-4" /> All 10 gifts are open
        </div>
        <p className="mt-3 text-2xl font-black tracking-tight text-ember-50">
          That is the whole set.
        </p>
        <p className="mt-2 text-sm leading-relaxed text-ember-100/65">
          Every gift from this edition is unlocked and stays open. Pick any day from the calendar
          above.
        </p>
      </div>
    );
  }

  const target = unlockDate(nextDay, year);
  const meta = getDayMeta(nextDay);

  return (
    <div
      data-testid="next-gift"
      className="relative overflow-hidden rounded-2xl border border-ember-400/25 bg-ink-950/60 p-5 sm:p-6"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-ember-300">
          <Icon name="gift" className="h-4 w-4" /> Next gift unlocks in
        </span>
        <span className="shrink-0 whitespace-nowrap font-mono text-[10px] text-ember-200/45">
          local time
        </span>
      </div>
      <div className="mt-4">
        <Countdown target={target} now={now} size="lg" />
      </div>
      <div className="mt-4">
        <p data-testid="next-gift-title" className="text-sm font-bold text-ember-50">
          Day {nextDay} · {meta.title}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-ember-100/55">
          Opens {formatUnlock(nextDay, year)} in your time zone. Open days stay open until then.
        </p>
      </div>
    </div>
  );
}

export function HomeClient() {
  const now = useNow();
  const year = now ? getEditionYear(now) : null;
  const { collected, ready } = useCollected(year);
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const prevOpenRef = useRef<number | null>(null);

  const openDay = now && year !== null ? latestOpenDay(now, year) : 0;

  // Fire confetti if the page is open at midnight and a new gift unlocks.
  useEffect(() => {
    if (!ready) return;
    const previous = prevOpenRef.current;
    if (previous !== null && openDay > previous) {
      setConfettiTrigger((value) => value + 1);
    }
    prevOpenRef.current = openDay;
  }, [openDay, ready]);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Confetti trigger={confettiTrigger} />
      <SiteHeader now={now} />

      <main className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-20 sm:px-6">
        <section className="relative overflow-hidden rounded-3xl border border-ember-400/20 bg-gradient-to-br from-ink-850 via-ink-900 to-ink-950 p-5 shadow-card sm:p-8 lg:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 animate-glow-pulse rounded-full bg-ember-500/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -left-16 h-64 w-64 rounded-full bg-rose-500/15 blur-3xl"
          />

          <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-400/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-gold-300">
                <Icon name="sparkles" className="h-3.5 w-3.5" />
                {year ? `${year} edition · Jan 1–10` : 'New year edition · Jan 1–10'}
              </span>

              <h1 className="mt-4 text-balance text-4xl font-black leading-[1.05] tracking-tight text-ember-50 sm:text-5xl lg:text-[3.4rem]">
                Ten small gifts for{' '}
                <span className="bg-gradient-to-r from-gold-300 via-ember-400 to-rose-400 bg-clip-text text-transparent">
                  developers.
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ember-100/70 sm:text-base">
                One new gift unlocks every day from January 1 to January 10, at midnight in your
                local time. Grab it, use it, and come back tomorrow for the next one. No account,
                no tracking. Everything stays in your browser.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                {openDay > 0 ? (
                  <Link
                    href={`/day/${openDay}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-ember-500 to-gold-400 px-4 py-2.5 text-sm font-bold text-ink-950 shadow-sm transition hover:brightness-110 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-ember-300"
                  >
                    Open today&apos;s gift (Day {openDay})
                    <Icon name="arrow-right" className="h-4 w-4" />
                  </Link>
                ) : null}
                <span
                  data-testid="collected-count"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm font-semibold text-ember-100/80"
                >
                  <Icon name="check" className="h-4 w-4 text-emerald-300" />
                  {ready && year !== null
                    ? `${collected.length} of ${TOTAL_DAYS} collected`
                    : 'Loading your progress…'}
                </span>
              </div>
            </div>

            <NextGiftPanel now={now} year={year} />
          </div>
        </section>

        <section className="mt-6" aria-label="Gift calendar strip">
          {year !== null ? (
            <CalendarStrip year={year} now={now} />
          ) : (
            <CalendarStripSkeleton />
          )}
        </section>

        <section className="mt-6" aria-labelledby="world-clock-heading">
          <div className="panel p-4 sm:p-5">
            <div className="mb-3 flex flex-wrap items-end justify-between gap-x-4 gap-y-1.5">
              <div>
                <h2
                  id="world-clock-heading"
                  className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-ember-300/90"
                >
                  <Icon name="clock" className="h-4 w-4" /> Time around the world
                </h2>
                <p className="mt-1 max-w-2xl text-xs leading-relaxed text-ember-100/55">
                  Each region unlocks its gift at 12:00 AM local time. Here is the same moment in
                  different places, with each region&apos;s own date and UTC offset.
                </p>
              </div>
              <span className="font-mono text-[10px] text-ember-200/40">
                updates every second
              </span>
            </div>
            <WorldClock now={now} />
          </div>
        </section>

        <section className="mt-10" aria-labelledby="gifts-heading">
          <div className="mb-4">
            <h2
              id="gifts-heading"
              className="text-xl font-black tracking-tight text-ember-50 sm:text-2xl"
            >
              The 10 gifts
            </h2>
            <p className="mt-1 text-sm text-ember-100/55">
              Days stay open after they unlock. Locked days open at midnight, your local time.
            </p>
          </div>

          {year !== null && now !== null ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {DAYS.map((meta, index) => {
                const isOpen = isDayOpen(meta.day, now, year);
                return (
                  <DayCard
                    key={meta.day}
                    meta={meta}
                    year={year}
                    now={now}
                    isOpen={isOpen}
                    isToday={isOpen && meta.day === openDay}
                    collected={isOpen && collected.includes(meta.day)}
                    index={index}
                  />
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5" aria-hidden="true">
              {DAYS.map((meta) => (
                <div
                  key={meta.day}
                  className="h-44 animate-pulse rounded-2xl border border-white/5 bg-white/[0.03]"
                />
              ))}
            </div>
          )}
        </section>

        <footer className="mt-12 flex flex-col items-center gap-2 border-t border-white/5 pt-6 text-center text-xs text-ember-200/45">
          <p className="inline-flex items-center gap-1.5">
            <Icon name="shield" className="h-3.5 w-3.5" />
            No sign in. No analytics. No external tracking calls.
          </p>
          <p>Your collected marks are saved only in this browser with localStorage.</p>
        </footer>
      </main>
    </div>
  );
}
