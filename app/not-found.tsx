import Link from 'next/link';
import { Icon } from '@/components/icons';

export default function NotFound() {
  return (
    <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-xl flex-col items-center justify-center px-4 text-center">
      <div className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-ember-500 to-gold-400 text-ink-950 shadow-glow">
        <Icon name="gift" className="h-8 w-8" />
      </div>
      <h1 className="mt-6 text-3xl font-black tracking-tight text-ember-50">
        This gift does not exist
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-ember-100/65">
        Dev Gifts has ten days, from January 1 to January 10. Head back and pick one of them.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-ember-500 to-gold-400 px-4 py-2.5 text-sm font-bold text-ink-950 transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-ember-300"
      >
        <Icon name="arrow-left" className="h-4 w-4" /> Back to all gifts
      </Link>
    </main>
  );
}
