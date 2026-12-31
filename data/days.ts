export type GiftKind =
  | 'wallpapers'
  | 'tips'
  | 'ai-tools'
  | 'snippets'
  | 'repos'
  | 'terminal'
  | 'devtools'
  | 'prompts'
  | 'meta'
  | 'shortcuts';

export type IconName =
  | 'image'
  | 'bulb'
  | 'sparkles'
  | 'code'
  | 'github'
  | 'terminal'
  | 'wrench'
  | 'message'
  | 'tag'
  | 'keyboard';

export interface DayMeta {
  day: number;
  kind: GiftKind;
  title: string;
  tagline: string;
  icon: IconName;
  /** Tailwind gradient classes, written out in full so Tailwind keeps them. */
  gradient: string;
  /** Soft accent color for glows and borders. */
  accent: string;
}

export const DAYS: DayMeta[] = [
  {
    day: 1,
    kind: 'wallpapers',
    title: 'Developer wallpapers',
    tagline: 'Six original wallpapers for desktop and phone. Drawn in SVG, free to download.',
    icon: 'image',
    gradient: 'from-orange-500 via-amber-500 to-yellow-400',
    accent: '#fb923c',
  },
  {
    day: 2,
    kind: 'tips',
    title: 'Ten dev tips',
    tagline: 'Short habits that make code easier to write, review and keep.',
    icon: 'bulb',
    gradient: 'from-amber-400 via-yellow-400 to-lime-400',
    accent: '#fbbf24',
  },
  {
    day: 3,
    kind: 'ai-tools',
    title: 'AI coding tools worth trying',
    tagline: 'A hand-picked list of AI coding tools and what each one is good at. No AI runs here.',
    icon: 'sparkles',
    gradient: 'from-rose-500 via-pink-500 to-fuchsia-500',
    accent: '#fb7185',
  },
  {
    day: 4,
    kind: 'snippets',
    title: 'Ten code snippets to steal',
    tagline: 'Copy-ready JavaScript helpers for everyday work: debounce, retry, deep clone and more.',
    icon: 'code',
    gradient: 'from-orange-500 via-red-500 to-rose-500',
    accent: '#f97316',
  },
  {
    day: 5,
    kind: 'repos',
    title: 'Ten GitHub repos to bookmark',
    tagline: 'Open source projects that save time, teach a lot, or both.',
    icon: 'github',
    gradient: 'from-amber-600 via-orange-500 to-red-500',
    accent: '#f59e0b',
  },
  {
    day: 6,
    kind: 'terminal',
    title: 'Terminal tricks',
    tagline: 'Ten commands and keys that make the terminal feel faster.',
    icon: 'terminal',
    gradient: 'from-emerald-500 via-teal-500 to-cyan-500',
    accent: '#34d399',
  },
  {
    day: 7,
    kind: 'devtools',
    title: 'Hidden browser DevTools tricks',
    tagline: 'Ten clever things the browser DevTools can do, with short steps.',
    icon: 'wrench',
    gradient: 'from-sky-500 via-blue-500 to-indigo-500',
    accent: '#38bdf8',
  },
  {
    day: 8,
    kind: 'prompts',
    title: 'Prompts for AI coding agents',
    tagline: 'Ten prompts that get better answers from coding agents. Paste and edit.',
    icon: 'message',
    gradient: 'from-fuchsia-500 via-purple-500 to-violet-500',
    accent: '#e879f9',
  },
  {
    day: 9,
    kind: 'meta',
    title: 'Favicon and meta tag packs',
    tagline: 'Ready-made code blocks for favicons, titles, descriptions and social previews.',
    icon: 'tag',
    gradient: 'from-red-500 via-orange-500 to-amber-400',
    accent: '#f87171',
  },
  {
    day: 10,
    kind: 'shortcuts',
    title: 'Keyboard shortcuts for developers',
    tagline: 'The best shortcuts for editors, the terminal and the browser, in tidy tabs.',
    icon: 'keyboard',
    gradient: 'from-yellow-400 via-amber-400 to-orange-500',
    accent: '#facc15',
  },
];

export const TOTAL_DAYS = DAYS.length;

export function getDayMeta(day: number): DayMeta {
  const meta = DAYS.find((d) => d.day === day);
  if (!meta) throw new Error(`Unknown gift day: ${day}`);
  return meta;
}
