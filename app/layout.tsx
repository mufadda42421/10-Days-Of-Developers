import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Dev Gifts — one small gift a day for 10 days',
  description:
    'Ten small gifts for developers, one a day from January 1. Wallpapers, tips, code snippets, prompts and more. No account needed.',
  applicationName: 'Dev Gifts',
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#140c09',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="relative min-h-screen bg-ink-950 font-sans text-ember-50 antialiased">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -top-40 right-[-10%] h-[34rem] w-[34rem] rounded-full bg-ember-600/20 blur-3xl" />
          <div className="absolute left-[-12%] top-1/3 h-[28rem] w-[28rem] rounded-full bg-rose-600/10 blur-3xl" />
          <div className="absolute bottom-[-14rem] left-1/3 h-[30rem] w-[30rem] rounded-full bg-gold-500/10 blur-3xl" />
        </div>
        {children}
      </body>
    </html>
  );
}
