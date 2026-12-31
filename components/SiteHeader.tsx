import Link from 'next/link';
import { Icon } from '@/components/icons';
import { LocalClock } from '@/components/LocalClock';

export function SiteHeader({ now }: { now: Date | null }) {
  return (
    <header className="relative z-10 mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-5 sm:px-6">
      <Link
        href="/"
        aria-label="Dev Gifts home"
        className="group flex items-center gap-2.5 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-ember-400/70"
      >
        <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-ember-500 to-gold-400 text-ink-950 shadow-glow transition duration-300 group-hover:-rotate-6 group-hover:scale-105">
          <Icon name="gift" className="h-5 w-5" />
        </span>
        <span>
          <span className="block text-base font-black tracking-tight text-ember-50">Dev Gifts</span>
          <span className="block text-[11px] text-ember-200/60">10 days · 1 gift a day</span>
        </span>
      </Link>
      <LocalClock now={now} />
    </header>
  );
}
