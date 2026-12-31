'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { TOTAL_DAYS, getDayMeta } from '@/data/days';
import { CalendarStrip, CalendarStripSkeleton } from '@/components/CalendarStrip';
import { Confetti } from '@/components/Confetti';
import { CopyButton } from '@/components/CopyButton';
import { Countdown } from '@/components/Countdown';
import { SiteHeader } from '@/components/SiteHeader';
import { GiftContent } from '@/components/gifts/GiftContent';
import { Icon } from '@/components/icons';
import { useCollected, useNow } from '@/components/hooks';
import { giftToText } from '@/lib/giftText';
import {
  formatShortDate,
  formatUnlock,
  getEditionYear,
  getTimeZoneLabel,
  isDayOpen,
  latestOpenDay,
  unlockDate,
} from '@/lib/time';

function LoadingView() {
  return (
    <div
      data-testid="gift-loading"
      className="panel flex flex-col items-center gap-3 p-10 text-center"
    >
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-ember-400/30 border-t-ember-400" />
      <p className="text-sm text-ember-100/60">Checking the date on your device…</p>
    </div>
  );
}

interface LockedViewProps {
  day: number;
  year: number;
  now: Date;
  target: Date;
  openDay: number;
  timeZone: string;
}

function LockedView({ day, year, now, target, openDay, timeZone }: LockedViewProps) {
  const meta = getDayMeta(day);
  return (
    <section
      data-testid="locked-view"
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-ink-850 to-ink-950 p-6 text-center shadow-card sm:p-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-56 w-56 -translate-x-1/2 -translate-y-1/3 rounded-full bg-ember-500/15 blur-3xl"
      />
      <div className="relative">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-ember-200/70">
          <Icon name="lock" className="h-3.5 w-3.5" /> Still wrapped
        </span>

        <div className="mx-auto mt-5 grid h-16 w-16 animate-float place-items-center rounded-2xl bg-gradient-to-br from-ember-500/30 to-gold-400/20 text-ember-200">
          <Icon name="gift" className="h-8 w-8" />
        </div>

        <h1 className="mt-5 text-2xl font-black tracking-tight text-ember-50 sm:text-3xl">
          Day {day} is not open yet
        </h1>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ember-100/65">
          <span className="font-semibold text-ember-100/85">{meta.title}</span> · {meta.tagline}
        </p>
        <p className="mt-4 text-sm font-semibold text-ember-200/80">
          This gift unlocks on {formatUnlock(day, year)}.
        </p>

        <div className="mx-auto mt-5 max-w-md">
          <Countdown target={target} now={now} size="lg" />
        </div>

        <p className="mx-auto mt-4 max-w-md text-xs leading-relaxed text-ember-200/45">
          The countdown uses the date and time on this device ({timeZone}). You cannot skip ahead.
          Come back when it hits zero, and the gift will be waiting.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          {openDay > 0 ? (
            <Link
              href={`/day/${openDay}`}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-ember-500 to-gold-400 px-4 py-2.5 text-sm font-bold text-ink-950 transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-ember-300"
            >
              Open today&apos;s gift (Day {openDay})
              <Icon name="arrow-right" className="h-4 w-4" />
            </Link>
          ) : null}
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-ember-100/80 transition hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-ember-400/70"
          >
            Back to all gifts
          </Link>
        </div>
      </div>
    </section>
  );
}

export function DayClient({ day }: { day: number }) {
  const meta = getDayMeta(day);
  const now = useNow();
  const year = now ? getEditionYear(now) : null;
  const { collected, ready, mark } = useCollected(year);

  const [justCollected, setJustCollected] = useState(false);
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const [timeZone, setTimeZone] = useState('your local time zone');

  useEffect(() => {
    setTimeZone(getTimeZoneLabel());
  }, []);

  const isOpen = now !== null && year !== null && isDayOpen(day, now, year);

  // Mark the gift as collected the first time it is opened, and celebrate.
  useEffect(() => {
    if (!ready || !isOpen || year === null) return;
    if (mark(day)) {
      setJustCollected(true);
      setConfettiTrigger((value) => value + 1);
    }
  }, [ready, isOpen, year, day, mark]);

  const isCollected = isOpen && (collected.includes(day) || justCollected);
  const openDay = now && year !== null ? latestOpenDay(now, year) : 0;
  const target = year !== null ? unlockDate(day, year) : null;
  const prevDay = day > 1 ? day - 1 : null;
  const nextDay = day < TOTAL_DAYS ? day + 1 : null;
  const prevOpen =
    prevDay !== null && now !== null && year !== null && isDayOpen(prevDay, now, year);
  const nextOpen =
    nextDay !== null && now !== null && year !== null && isDayOpen(nextDay, now, year);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Confetti trigger={confettiTrigger} />
      <SiteHeader now={now} />

      <main className="relative z-10 mx-auto w-full max-w-5xl px-4 pb-20 sm:px-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm font-semibold text-ember-200/80 transition hover:bg-white/5 hover:text-ember-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-ember-400/70"
          >
            <Icon name="arrow-left" className="h-4 w-4" /> All gifts
          </Link>
          <span className="font-mono text-xs text-ember-200/45">
            Day {day} / {TOTAL_DAYS}
          </span>
        </div>

        {year !== null ? (
          <CalendarStrip year={year} now={now} currentDay={day} />
        ) : (
          <CalendarStripSkeleton />
        )}

        <div className="mt-8">
          {now === null || year === null || target === null ? (
            <LoadingView />
          ) : !isOpen ? (
            <LockedView
              day={day}
              year={year}
              now={now}
              target={target}
              openDay={openDay}
              timeZone={timeZone}
            />
          ) : (
            <article className="animate-fade-up">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="flex items-start gap-4">
                  <span
                    className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${meta.gradient} text-ink-950 shadow-glow`}
                  >
                    <Icon name={meta.icon} className="h-7 w-7" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-ember-300">
                      Day {day} of {TOTAL_DAYS} · unlocked {formatShortDate(target)}
                    </p>
                    <h1 className="mt-1 text-2xl font-black tracking-tight text-ember-50 sm:text-3xl">
                      {meta.title}
                    </h1>
                    <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ember-100/65 sm:text-base">
                      {meta.tagline}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                  <span
                    data-testid="collected-badge"
                    data-collected={isCollected ? 'true' : 'false'}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-bold transition ${
                      isCollected
                        ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-300'
                        : 'border-white/10 bg-white/[0.03] text-ember-200/50'
                    } ${justCollected ? 'animate-pop-in' : ''}`}
                  >
                    <span
                      className={`grid h-4 w-4 place-items-center rounded-full ${
                        isCollected
                          ? 'bg-emerald-400 text-ink-950'
                          : 'border border-white/20'
                      }`}
                    >
                      <Icon name="check" className="h-3 w-3" />
                    </span>
                    {isCollected ? 'Collected' : 'Opening…'}
                  </span>
                  <CopyButton
                    text={giftToText(day, year)}
                    label="Copy whole gift"
                    copiedLabel="Gift copied!"
                    variant="solid"
                    ariaLabel="Copy the whole gift as text"
                    testId="copy-whole-gift"
                  />
                </div>
              </div>

              <div className="mt-8">
                <GiftContent day={day} />
              </div>

              <nav
                aria-label="Gift navigation"
                className="mt-12 grid gap-3 border-t border-white/5 pt-6 sm:grid-cols-2"
              >
                {prevDay !== null ? (
                  prevOpen ? (
                    <Link
                      href={`/day/${prevDay}`}
                      className="panel group flex items-center gap-3 p-4 transition hover:border-ember-400/40 hover:bg-ember-400/[0.06] focus:outline-none focus-visible:ring-2 focus-visible:ring-ember-300"
                    >
                      <Icon
                        name="arrow-left"
                        className="h-5 w-5 shrink-0 text-ember-300 transition group-hover:-translate-x-0.5"
                      />
                      <span className="min-w-0">
                        <span className="block text-[11px] font-semibold uppercase tracking-wider text-ember-200/50">
                          Previous · Day {prevDay}
                        </span>
                        <span className="block truncate text-sm font-bold text-ember-50">
                          {getDayMeta(prevDay).title}
                        </span>
                      </span>
                    </Link>
                  ) : (
                    <div className="flex items-center gap-3 rounded-2xl border border-white/[0.05] bg-white/[0.02] p-4 text-ember-200/35">
                      <Icon name="lock" className="h-5 w-5" />
                      <span className="text-sm">Day {prevDay} is locked</span>
                    </div>
                  )
                ) : (
                  <div className="hidden sm:block" aria-hidden="true" />
                )}

                {nextDay !== null ? (
                  nextOpen ? (
                    <Link
                      href={`/day/${nextDay}`}
                      className="panel group flex items-center justify-end gap-3 p-4 text-right transition hover:border-ember-400/40 hover:bg-ember-400/[0.06] focus:outline-none focus-visible:ring-2 focus-visible:ring-ember-300"
                    >
                      <span className="min-w-0">
                        <span className="block text-[11px] font-semibold uppercase tracking-wider text-ember-200/50">
                          Next · Day {nextDay}
                        </span>
                        <span className="block truncate text-sm font-bold text-ember-50">
                          {getDayMeta(nextDay).title}
                        </span>
                      </span>
                      <Icon
                        name="arrow-right"
                        className="h-5 w-5 shrink-0 text-ember-300 transition group-hover:translate-x-0.5"
                      />
                    </Link>
                  ) : (
                    <div className="flex items-center justify-end gap-3 rounded-2xl border border-white/[0.05] bg-white/[0.02] p-4 text-right text-ember-200/40">
                      <span>
                        <span className="block text-[11px] font-semibold uppercase tracking-wider">
                          Next · Day {nextDay}
                        </span>
                        <span className="block text-sm" data-testid="next-locked-note">
                          Unlocks {formatShortDate(unlockDate(nextDay, year))} at 12:00 AM
                        </span>
                      </span>
                      <Icon name="lock" className="h-5 w-5 shrink-0" />
                    </div>
                  )
                ) : (
                  <div className="flex items-center justify-end gap-3 rounded-2xl border border-gold-400/20 bg-gold-400/[0.06] p-4 text-right text-gold-300">
                    <span className="text-sm font-semibold">
                      That is all 10 gifts. Happy New Year!
                    </span>
                    <Icon name="sparkles" className="h-5 w-5 shrink-0" />
                  </div>
                )}
              </nav>
            </article>
          )}
        </div>
      </main>
    </div>
  );
}
