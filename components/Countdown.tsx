'use client';

import { pad2, splitDuration } from '@/lib/time';

export interface CountdownProps {
  target: Date;
  now: Date;
  /** "lg" shows four tiles, "sm" shows a compact line. */
  size?: 'lg' | 'sm';
}

/** Time left until target, for example "02 : 04 : 11 : 09". */
export function Countdown({ target, now, size = 'lg' }: CountdownProps) {
  const remaining = target.getTime() - now.getTime();
  const parts = splitDuration(remaining);
  const done = remaining <= 0;

  if (size === 'sm') {
    if (done) return <span className="font-mono text-xs font-semibold text-emerald-300">Unlocked</span>;
    const text = [
      parts.days > 0 ? `${parts.days}d` : null,
      parts.days > 0 || parts.hours > 0 ? `${parts.hours}h` : null,
      parts.minutes > 0 || parts.hours > 0 || parts.days > 0 ? `${parts.minutes}m` : null,
      `${parts.seconds}s`,
    ]
      .filter(Boolean)
      .join(' ');
    return (
      <span className="font-mono text-xs font-semibold text-ember-200" data-testid="countdown-sm">
        {text}
      </span>
    );
  }

  if (done) {
    return (
      <div className="flex items-center gap-2 text-emerald-300" data-testid="countdown-done">
        <span className="text-2xl font-black">It is time.</span>
      </div>
    );
  }

  const tiles = [
    { label: 'Days', value: parts.days },
    { label: 'Hours', value: parts.hours },
    { label: 'Minutes', value: parts.minutes },
    { label: 'Seconds', value: parts.seconds },
  ];

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-3" data-testid="countdown" role="timer" aria-live="off">
      {tiles.map((tile) => (
        <div
          key={tile.label}
          className="rounded-xl border border-ember-400/20 bg-ink-950/70 px-1 py-2.5 text-center sm:px-2 sm:py-3"
        >
          <div className="font-mono text-2xl font-bold tabular-nums tracking-tight text-gold-300 sm:text-3xl">
            {pad2(tile.value)}
          </div>
          <div className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-ember-200/55">
            {tile.label}
          </div>
        </div>
      ))}
    </div>
  );
}
