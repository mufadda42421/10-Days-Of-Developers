export interface MetaPack {
  id: string;
  title: string;
  description: string;
  language: string;
  /** Short note about where the code goes. */
  where: string;
  code: string;
}

export const META_PACKS: MetaPack[] = [
  {
    id: 'favicons',
    title: 'Favicon links',
    description: 'Link tags for a classic .ico, an SVG icon and an Apple touch icon.',
    language: 'html',
    where: 'Paste inside <head>. Put the files in your public folder.',
    code: `<link rel="icon" href="/favicon.ico" sizes="any" />
<link rel="icon" type="image/svg+xml" href="/icon.svg" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
<link rel="manifest" href="/site.webmanifest" />`,
  },
  {
    id: 'svg-favicon',
    title: 'SVG favicon file',
    description: 'A tiny warm gift icon you can ship as icon.svg. Change the colors to match your brand.',
    language: 'svg',
    where: 'Save as public/icon.svg (or app/icon.svg in Next.js).',
    code: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="8" fill="#1b100c"/>
  <rect x="6" y="14" width="20" height="12" rx="2" fill="#f97316"/>
  <rect x="4" y="10" width="24" height="5" rx="2" fill="#fbbf24"/>
  <rect x="14" y="10" width="4" height="16" fill="#fff7ed"/>
  <path d="M16 10c-3-5-8-4-7-1 1 2 4 1 7 1zm0 0c3-5 8-4 7-1-1 2-4 1-7 1z" fill="#fde68a"/>
</svg>`,
  },
  {
    id: 'title-description',
    title: 'Title, description and theme color',
    description: 'The basics every page needs for search results and browser tabs.',
    language: 'html',
    where: 'Paste inside <head>. Keep the title under 60 characters and the description near 150.',
    code: `<title>Dev Gifts — one small gift a day for 10 days</title>
<meta
  name="description"
  content="Ten small gifts for developers, one a day from January 1. Wallpapers, tips, snippets, prompts and more. No account needed."
/>
<meta name="theme-color" content="#140c09" />
<meta name="color-scheme" content="dark" />`,
  },
  {
    id: 'open-graph',
    title: 'Open Graph (link previews)',
    description: 'Controls the preview card on Discord, Slack, LinkedIn, iMessage, Facebook and more.',
    language: 'html',
    where: 'Paste inside <head>. Use a 1200×630 image at the URL you set.',
    code: `<meta property="og:type" content="website" />
<meta property="og:site_name" content="Dev Gifts" />
<meta property="og:title" content="Dev Gifts — one small gift a day for 10 days" />
<meta
  property="og:description"
  content="Ten small gifts for developers, one a day from January 1. No account needed."
/>
<meta property="og:url" content="https://your-site.com/" />
<meta property="og:image" content="https://your-site.com/og-image.png" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="Dev Gifts: a wrapped gift with warm lights" />
<meta property="og:locale" content="en_US" />`,
  },
  {
    id: 'twitter-card',
    title: 'X / Twitter card',
    description: 'A large image card for posts on X. X also falls back to your Open Graph tags.',
    language: 'html',
    where: 'Paste inside <head> after the Open Graph tags.',
    code: `<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Dev Gifts — one small gift a day for 10 days" />
<meta
  name="twitter:description"
  content="Ten small gifts for developers, one a day from January 1. No account needed."
/>
<meta name="twitter:image" content="https://your-site.com/og-image.png" />
<meta name="twitter:image:alt" content="Dev Gifts: a wrapped gift with warm lights" />`,
  },
  {
    id: 'manifest',
    title: 'Web app manifest',
    description: 'Lets phones install your site with a name, colors and home screen icons.',
    language: 'json',
    where: 'Save as public/site.webmanifest. Add 192×192 and 512×512 PNG icons.',
    code: `{
  "name": "Dev Gifts",
  "short_name": "Dev Gifts",
  "description": "One small gift a day for developers, for 10 days.",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#140c09",
  "theme_color": "#f97316",
  "icons": [
    { "src": "/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icon-512.png", "sizes": "512x512", "type": "image/png" },
    { "src": "/icon.svg", "sizes": "any", "type": "image/svg+xml" }
  ]
}`,
  },
  {
    id: 'canonical-robots',
    title: 'Canonical URL and robots',
    description: 'Tells search engines which URL is the real one and that the page can be indexed.',
    language: 'html',
    where: 'Paste inside <head> after the title and description.',
    code: `<link rel="canonical" href="https://your-site.com/" />
<meta name="robots" content="index, follow" />
<meta name="viewport" content="width=device-width, initial-scale=1" />`,
  },
];
