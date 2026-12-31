'use client';

import { useEffect, useState } from 'react';
import { WORLD_REGIONS, type WorldRegion } from '@/data/regions';
import { getTimeZoneLabel } from '@/lib/time';

interface ZoneTime {
  time: string;
  date: string;
  offset: string;
}

/** Formats one moment for a specific IANA time zone, with its current UTC offset. */
function formatZone(now: Date, timeZone: string): ZoneTime {
  const time = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(now);

  const date = new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(now);

  const namePart =
    new Intl.DateTimeFormat('en-US', { timeZone, timeZoneName: 'shortOffset' })
      .formatToParts(now)
      .find((part) => part.type === 'timeZoneName')?.value ?? 'UTC';
  const offset = namePart.replace('GMT', 'UTC');

  return { time, date, offset };
}

/** Canonical zone name, so aliases like Asia/Calcutta and Asia/Kolkata match. */
function canonicalZone(timeZone: string): string | null {
  try {
    return new Intl.DateTimeFormat('en-US', { timeZone }).resolvedOptions().timeZone;
  } catch {
    return null;
  }
}

function WorldClockCard({ region, now, isVisitorZone }: { region: WorldRegion; now: Date; isVisitorZone: boolean }) {
  const { time, date, offset } = formatZone(now, region.timeZone);
  return (
    <li
      data-testid={`world-region-${region.id}`}
      title={`${region.city} · ${region.timeZone}`}
      className={`rounded-xl border px-3 py-2.5 transition ${
        isVisitorZone
          ? 'border-gold-400/50 bg-gold-400/[0.08]'
          : 'border-white/[0.06] bg-ink-950/50'
      }`}
    >
      <div className="flex items-center justify-between gap-1.5">
        <span className="truncate text-[10px] font-bold uppercase tracking-[0.14em] text-ember-200/65">
          {region.label}
        </span>
        {isVisitorZone ? (
          <span className="shrink-0 rounded-full bg-gold-400/20 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-gold-300">
            Your zone
          </span>
        ) : null}
      </div>
      <div
        data-testid={`world-time-${region.id}`}
        className="mt-1 font-mono text-base font-bold tabular-nums leading-tight text-ember-50"
      >
        {time}
      </div>
      <div className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-[11px] text-ember-200/50">
        <span>{date}</span>
        <span aria-hidden="true">·</span>
        <span>{offset}</span>
      </div>
    </li>
  );
}

/**
 * The same moment in several regions, ticking once a second.
 * Every time is computed with Intl for that region's IANA time zone,
 * so daylight saving time and half-hour offsets (like India, UTC+5:30) stay accurate.
 */
export function WorldClock({ now }: { now: Date | null }) {
  const [visitorZone, setVisitorZone] = useState<string | null>(null);

  useEffect(() => {
    setVisitorZone(canonicalZone(getTimeZoneLabel()));
  }, []);

  if (!now) {
    return (
      <div
        data-testid="world-clock-loading"
        aria-hidden="true"
        className="grid grid-cols-2 gap-2 sm:grid-cols-4"
      >
        {WORLD_REGIONS.map((region) => (
          <div key={region.id} className="h-[76px] animate-pulse rounded-xl bg-white/[0.03]" />
        ))}
      </div>
    );
  }

  return (
    <ul data-testid="world-clock" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      {WORLD_REGIONS.map((region) => (
        <WorldClockCard
          key={region.id}
          region={region}
          now={now}
          isVisitorZone={visitorZone !== null && canonicalZone(region.timeZone) === visitorZone}
        />
      ))}
    </ul>
  );
}
