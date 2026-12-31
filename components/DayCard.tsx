import Link from 'next/link';
import type { DayMeta } from '@/data/days';
import { Icon } from '@/components/icons';
import { formatShortDate, formatUnlock, unlockDate } from '@/lib/time';

export interface DayCardProps {
  meta: DayMeta;
  year: number;
  now: Date | null;
  isOpen: boolean;
  isToday: boolean;
  collected: boolean;
  index: number;
}

export function DayCard({ meta, year, now, isOpen, isToday, collected, index }: DayCardProps) {
  const date = unlockDate(meta.day, year);
  const ready = now !== null;
  const state = !ready ? 'loading' : isOpen ? 'open' : 'locked';

  const cardClass = [
    'group relative flex h-full flex-col gap-3 rounded-2xl border p-4 animate-fade-up transition duration-300',
    !ready
      ? 'border-white/[0.05] bg-ink-900/40'
      : isOpen
        ? 'border-ember-400/20 bg-ink-850/80 hover:-translate-y-1 hover:border-ember-400/55 hover:shadow-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-ember-300'
        : 'cursor-not-allowed border-white/[0.05] bg-ink-900/40',
    isToday && ready ? 'border-gold-400/60 ring-1 ring-gold-400/40' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const inner = (
    <>
      <div className="flex items-start justify-between gap-2">
        <span
          className={`grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${meta.gradient} text-ink-950 shadow-sm transition duration-300 ${
            isOpen ? 'group-hover:-rotate-6 group-hover:scale-105' : 'opacity-55 saturate-50'
          }`}
        >
          <Icon name={meta.icon} className="h-5 w-5" />
        </span>
        <span className="flex flex-col items-end gap-1">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ember-300/70">
            Day {meta.day}
          </span>
          {isToday && ready ? (
            <span className="rounded-full bg-gold-400/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold-300">
              Today
            </span>
          ) : null}
        </span>
      </div>

      <div>
        <h3 className="text-[15px] font-bold leading-snug text-ember-50">{meta.title}</h3>
        <p className="mt-1 text-xs leading-relaxed text-ember-100/55">{meta.tagline}</p>
      </div>

      <div className="mt-auto flex items-center gap-1.5 pt-1 text-xs font-semibold">
        {!ready ? (
          <span className="text-ember-200/35">Checking date…</span>
        ) : collected ? (
          <span className="inline-flex items-center gap-1.5 text-emerald-300">
            <Icon name="check" className="h-3.5 w-3.5" /> Collected
          </span>
        ) : isOpen ? (
          <span className="inline-flex items-center gap-1.5 text-ember-300">
            Open now
            <Icon
              name="arrow-right"
              className="h-3.5 w-3.5 transition group-hover:translate-x-0.5"
            />
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-stone-400">
            <Icon name="lock" className="h-3.5 w-3.5" /> Unlocks {formatShortDate(date)}
          </span>
        )}
      </div>
    </>
  );

  if (isOpen) {
    return (
      <Link
        href={`/day/${meta.day}`}
        data-testid={`day-card-${meta.day}`}
        data-state={state}
        style={{ animationDelay: `${index * 55}ms` }}
        className={`${cardClass} cursor-pointer`}
      >
        {inner}
      </Link>
    );
  }

  return (
    <div
      data-testid={`day-card-${meta.day}`}
      data-state={state}
      style={{ animationDelay: `${index * 55}ms` }}
      title={ready ? `Locked until ${formatUnlock(meta.day, year)}.` : undefined}
      className={cardClass}
    >
      {inner}
    </div>
  );
}
