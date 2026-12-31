export type WallpaperFormatId = 'desktop' | 'phone';

export interface WallpaperFormat {
  id: WallpaperFormatId;
  label: string;
  width: number;
  height: number;
}

export interface Wallpaper {
  id: string;
  name: string;
  mood: string;
  swatches: string[];
  /** Builds a complete, standalone SVG string at the requested size. */
  render: (width: number, height: number) => string;
}

export const WALLPAPER_FORMATS: WallpaperFormat[] = [
  { id: 'desktop', label: 'Desktop', width: 1920, height: 1080 },
  { id: 'phone', label: 'Phone', width: 1080, height: 1920 },
];

/* ------------------------------------------------------------------ */
/* Small drawing helpers                                               */
/* ------------------------------------------------------------------ */

/** Tiny deterministic random generator so every download is identical. */
function rng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

/** Round to one decimal so the SVG text stays short. */
function n(value: number): number {
  return Math.round(value * 10) / 10;
}

function wrapSvg(
  width: number,
  height: number,
  defs: string,
  body: string,
  extra = '',
): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" ` +
    `viewBox="0 0 ${width} ${height}" fill="none"${extra}>` +
    (defs ? `<defs>${defs}</defs>` : '') +
    body +
    '</svg>'
  );
}

function shadeHex(hex: string, amount: number): string {
  const num = parseInt(hex.slice(1), 16);
  const r = Math.min(255, Math.max(0, Math.round(((num >> 16) & 255) * (1 + amount))));
  const g = Math.min(255, Math.max(0, Math.round(((num >> 8) & 255) * (1 + amount))));
  const b = Math.min(255, Math.max(0, Math.round((num & 255) * (1 + amount))));
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
}

function starField(
  width: number,
  height: number,
  count: number,
  seed: number,
  maxRadius: number,
): string {
  const rand = rng(seed);
  let out = '';
  for (let i = 0; i < count; i++) {
    const x = rand() * width;
    const y = rand() * height;
    const r = 0.6 + rand() * maxRadius;
    const o = 0.2 + rand() * 0.65;
    const fill = rand() > 0.72 ? '#fde68a' : '#fff7ed';
    out += `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${fill}" opacity="${n(o)}"/>`;
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* Wallpaper 1: Midnight Grid                                          */
/* ------------------------------------------------------------------ */

function midnightGrid(w: number, h: number): string {
  const m = Math.min(w, h);
  const cx = w / 2;
  const horizon = h * 0.6;
  const sunR = m * 0.21;

  const defs =
    `<linearGradient id="mg-bg" x1="0" y1="0" x2="0" y2="1">` +
    `<stop offset="0" stop-color="#12081a"/><stop offset="0.5" stop-color="#3a1028"/>` +
    `<stop offset="1" stop-color="#7c1d2b"/></linearGradient>` +
    `<radialGradient id="mg-glow" cx="0.5" cy="0.5" r="0.5">` +
    `<stop offset="0" stop-color="#ff7a45" stop-opacity="0.55"/>` +
    `<stop offset="1" stop-color="#ff7a45" stop-opacity="0"/></radialGradient>` +
    `<linearGradient id="mg-sun" x1="0" y1="0" x2="0" y2="1">` +
    `<stop offset="0" stop-color="#fff1b8"/><stop offset="0.45" stop-color="#ffb347"/>` +
    `<stop offset="1" stop-color="#ff4d3a"/></linearGradient>` +
    `<linearGradient id="mg-line" x1="0" y1="0" x2="1" y2="0">` +
    `<stop offset="0" stop-color="#ff9a5a" stop-opacity="0"/>` +
    `<stop offset="0.5" stop-color="#ffb06b" stop-opacity="0.9"/>` +
    `<stop offset="1" stop-color="#ff9a5a" stop-opacity="0"/></linearGradient>` +
    `<radialGradient id="mg-ground" cx="0.5" cy="0" r="1">` +
    `<stop offset="0" stop-color="#5a1526"/><stop offset="1" stop-color="#150812"/></radialGradient>` +
    `<clipPath id="mg-half"><rect x="0" y="0" width="${w}" height="${n(horizon)}"/></clipPath>`;

  let body = `<rect width="${w}" height="${h}" fill="url(#mg-bg)"/>`;
  // Stars above the horizon.
  body += starField(w, horizon * 0.8, 90, 7, m * 0.002);

  // Sun glow and sun, clipped at the horizon.
  body += `<circle cx="${n(cx)}" cy="${n(horizon)}" r="${n(sunR * 3.4)}" fill="url(#mg-glow)"/>`;
  body += `<g clip-path="url(#mg-half)">`;
  body += `<circle cx="${n(cx)}" cy="${n(horizon - sunR * 0.35)}" r="${n(sunR)}" fill="url(#mg-sun)"/>`;

  // Closed sun stripes near the horizon.
  for (let i = 0; i < 5; i++) {
    const y = horizon - sunR * 0.34 - i * sunR * 0.11;
    body += `<rect x="${n(cx - sunR)}" y="${n(y)}" width="${n(sunR * 2)}" height="${n(sunR * 0.035 + i * sunR * 0.008)}" fill="#3a1028" opacity="0.9"/>`;
  }
  body += '</g>';

  // Ground plane below the horizon.
  body += `<rect x="0" y="${n(horizon)}" width="${w}" height="${n(h - horizon)}" fill="url(#mg-ground)"/>`;

  // Perspective fan lines from the vanishing point.
  for (let i = -9; i <= 9; i++) {
    const xb = cx + i * (w * 0.16);
    body += `<line x1="${n(cx)}" y1="${n(horizon)}" x2="${n(xb)}" y2="${h}" stroke="url(#mg-line)" stroke-width="${n(m * 0.0024)}" opacity="0.7"/>`;
  }
  // Horizontal grid lines, closer together near the horizon.
  for (let i = 1; i <= 13; i++) {
    const t = i / 13;
    const y = horizon + (h - horizon) * t * t * 1.05;
    body += `<line x1="0" y1="${n(y)}" x2="${w}" y2="${n(y)}" stroke="url(#mg-line)" stroke-width="${n(m * 0.002)}" opacity="${n(0.25 + t * 0.7)}"/>`;
  }
  body += `<line x1="0" y1="${n(horizon)}" x2="${w}" y2="${n(horizon)}" stroke="#ffb06b" stroke-opacity="0.55" stroke-width="${n(m * 0.0025)}"/>`;

  return wrapSvg(w, h, defs, body);
}

/* ------------------------------------------------------------------ */
/* Wallpaper 2: Sunset Dunes                                           */
/* ------------------------------------------------------------------ */

function sunsetDunes(w: number, h: number): string {
  const m = Math.min(w, h);
  const sunX = w * 0.7;
  const sunY = h * 0.32;
  const sunR = m * 0.135;

  const defs =
    `<linearGradient id="sd-sky" x1="0" y1="0" x2="0" y2="1">` +
    `<stop offset="0" stop-color="#1d0b22"/><stop offset="0.45" stop-color="#6b1b30"/>` +
    `<stop offset="0.78" stop-color="#c8452f"/><stop offset="1" stop-color="#f08a3c"/></linearGradient>` +
    `<radialGradient id="sd-sun" cx="0.5" cy="0.35" r="0.7">` +
    `<stop offset="0" stop-color="#fff6cf"/><stop offset="0.55" stop-color="#ffc15e"/>` +
    `<stop offset="1" stop-color="#ff7a3d"/></radialGradient>` +
    `<radialGradient id="sd-halo" cx="0.5" cy="0.5" r="0.5">` +
    `<stop offset="0" stop-color="#ffc15e" stop-opacity="0.5"/>` +
    `<stop offset="1" stop-color="#ffc15e" stop-opacity="0"/></radialGradient>`;

  let body = `<rect width="${w}" height="${h}" fill="url(#sd-sky)"/>`;
  body += starField(w, h * 0.34, 60, 21, m * 0.0018);
  body += `<circle cx="${n(sunX)}" cy="${n(sunY)}" r="${n(sunR * 3)}" fill="url(#sd-halo)"/>`;
  body += `<circle cx="${n(sunX)}" cy="${n(sunY)}" r="${n(sunR)}" fill="url(#sd-sun)"/>`;

  // Dune layers: far ones are lighter, near ones darker.
  const layers = [
    { base: 0.56, amp: 0.05, color: '#8a2c3c' },
    { base: 0.64, amp: 0.06, color: '#6a1f32' },
    { base: 0.73, amp: 0.06, color: '#4a1529' },
    { base: 0.83, amp: 0.05, color: '#2e0e1e' },
    { base: 0.93, amp: 0.04, color: '#170812' },
  ];
  const flip = w > h ? 1 : -1;
  layers.forEach((layer, i) => {
    const base = h * layer.base;
    const amp = h * layer.amp * flip;
    const d =
      `M0 ${n(base)} ` +
      `C ${n(w * 0.18)} ${n(base - amp)}, ${n(w * 0.34)} ${n(base + amp * 0.7)}, ${n(w * 0.52)} ${n(base - amp * 0.25)} ` +
      `S ${n(w * 0.84)} ${n(base + amp * 0.8)}, ${n(w)} ${n(base - amp * 0.15)} ` +
      `L ${w} ${h} L 0 ${h} Z`;
    body += `<path d="${d}" fill="${layer.color}"/>`;
    // Warm rim light on the top edge of each dune.
    const rim =
      `M0 ${n(base)} ` +
      `C ${n(w * 0.18)} ${n(base - amp)}, ${n(w * 0.34)} ${n(base + amp * 0.7)}, ${n(w * 0.52)} ${n(base - amp * 0.25)} ` +
      `S ${n(w * 0.84)} ${n(base + amp * 0.8)}, ${n(w)} ${n(base - amp * 0.15)}`;
    body += `<path d="${rim}" stroke="#ffb26b" stroke-opacity="${n(0.34 - i * 0.05)}" stroke-width="${n(m * 0.0028)}"/>`;
  });

  return wrapSvg(w, h, defs, body);
}

/* ------------------------------------------------------------------ */
/* Wallpaper 3: Terminal Glow                                          */
/* ------------------------------------------------------------------ */

function terminalGlow(w: number, h: number): string {
  const m = Math.min(w, h);
  const rand = rng(4242);
  const pad = m * 0.055;
  const winX = pad;
  const winY = pad;
  const winW = w - pad * 2;
  const winH = h - pad * 2;
  const radius = m * 0.022;
  const barH = winH * 0.07;

  const defs =
    `<linearGradient id="tg-bg" x1="0" y1="0" x2="1" y2="1">` +
    `<stop offset="0" stop-color="#1a0e0a"/><stop offset="0.6" stop-color="#0e0908"/>` +
    `<stop offset="1" stop-color="#170b12"/></linearGradient>` +
    `<radialGradient id="tg-glow1" cx="0.5" cy="0.5" r="0.5">` +
    `<stop offset="0" stop-color="#f97316" stop-opacity="0.34"/>` +
    `<stop offset="1" stop-color="#f97316" stop-opacity="0"/></radialGradient>` +
    `<radialGradient id="tg-glow2" cx="0.5" cy="0.5" r="0.5">` +
    `<stop offset="0" stop-color="#f43f5e" stop-opacity="0.26"/>` +
    `<stop offset="1" stop-color="#f43f5e" stop-opacity="0"/></radialGradient>` +
    `<pattern id="tg-scan" width="4" height="4" patternUnits="userSpaceOnUse">` +
    `<rect width="4" height="1.2" fill="#000" opacity="0.35"/></pattern>` +
    `<clipPath id="tg-clip"><rect x="${n(winX)}" y="${n(winY)}" width="${n(winW)}" height="${n(winH)}" rx="${n(radius)}"/></clipPath>`;

  let body = `<rect width="${w}" height="${h}" fill="url(#tg-bg)"/>`;
  body += `<circle cx="${n(w * 0.85)}" cy="${n(h * 0.12)}" r="${n(m * 0.75)}" fill="url(#tg-glow1)"/>`;
  body += `<circle cx="${n(w * 0.1)}" cy="${n(h * 0.92)}" r="${n(m * 0.7)}" fill="url(#tg-glow2)"/>`;

  // Window frame.
  body += `<rect x="${n(winX)}" y="${n(winY)}" width="${n(winW)}" height="${n(winH)}" rx="${n(radius)}" fill="#120b09" fill-opacity="0.82" stroke="#fdba74" stroke-opacity="0.28" stroke-width="${n(m * 0.0022)}"/>`;

  body += `<g clip-path="url(#tg-clip)">`;
  // Title bar.
  body += `<rect x="${n(winX)}" y="${n(winY)}" width="${n(winW)}" height="${n(barH)}" fill="#1e130f"/>`;
  body += `<line x1="${n(winX)}" y1="${n(winY + barH)}" x2="${n(winX + winW)}" y2="${n(winY + barH)}" stroke="#fdba74" stroke-opacity="0.16" stroke-width="${n(m * 0.002)}"/>`;
  const dotR = barH * 0.16;
  ['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => {
    body += `<circle cx="${n(winX + pad * 0.9 + i * dotR * 3.4)}" cy="${n(winY + barH / 2)}" r="${n(dotR)}" fill="${c}"/>`;
  });
  body += `<text x="${n(winX + winW / 2)}" y="${n(winY + barH * 0.64)}" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="${n(barH * 0.36)}" fill="#d6b8a3" opacity="0.75">~/dev-gifts — zsh</text>`;

  // First line: a real prompt.
  const fontSize = m * 0.034;
  const lineH = m * 0.062;
  const startX = winX + winW * 0.06;
  let y = winY + barH + lineH * 1.25;
  body += `<text x="${n(startX)}" y="${n(y)}" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="${n(fontSize)}" fill="#fbbf24">$ <tspan fill="#fff7ed">daily-gift</tspan> <tspan fill="#fdba74">--unlock</tspan> <tspan fill="#f472b6">--day</tspan> <tspan fill="#a3e635">today</tspan></text>`;
  body += `<rect x="${n(startX + fontSize * 19.6)}" y="${n(y - fontSize * 0.82)}" width="${n(fontSize * 0.6)}" height="${n(fontSize * 1.05)}" fill="#fb923c"/>`;

  // Glowing code-like bars.
  const palette = [
    '#fb923c',
    '#fbbf24',
    '#fdba74',
    '#f87171',
    '#f472b6',
    '#fcd34d',
    '#a8a29e',
    '#78716c',
    '#fb923c',
  ];
  const weights = [0.16, 0.12, 0.12, 0.11, 0.09, 0.1, 0.11, 0.11, 0.08];
  const pick = () => {
    let r = rand();
    for (let i = 0; i < palette.length; i++) {
      r -= weights[i];
      if (r <= 0) return palette[i];
    }
    return palette[0];
  };
  const codeBarH = fontSize * 0.56;
  const rowGap = lineH * 0.86;
  const maxX = winX + winW - winW * 0.06;
  y += lineH * 0.2;
  for (let row = 0; y < winY + winH - lineH * 0.9; row++) {
    y += rowGap;
    const indent = Math.floor(rand() * 3) * fontSize * 1.3;
    let x = startX + indent;
    const segments = 2 + Math.floor(rand() * 3);
    for (let s = 0; s < segments; s++) {
      const segW = fontSize * (1.2 + rand() * 4.6);
      if (x + segW > maxX) break;
      body += `<rect x="${n(x)}" y="${n(y - codeBarH / 2)}" width="${n(segW)}" height="${n(codeBarH)}" rx="${n(codeBarH / 2)}" fill="${pick()}" opacity="${n(0.45 + rand() * 0.5)}"/>`;
      x += segW + fontSize * 0.55;
    }
  }
  // Scanlines over the whole window.
  body += `<rect x="${n(winX)}" y="${n(winY)}" width="${n(winW)}" height="${n(winH)}" fill="url(#tg-scan)" opacity="0.35"/>`;
  body += '</g>';

  return wrapSvg(w, h, defs, body);
}

/* ------------------------------------------------------------------ */
/* Wallpaper 4: Constellation                                          */
/* ------------------------------------------------------------------ */

function constellation(w: number, h: number): string {
  const m = Math.min(w, h);
  const defs =
    `<linearGradient id="cs-bg" x1="0" y1="0" x2="1" y2="1">` +
    `<stop offset="0" stop-color="#090c18"/><stop offset="0.55" stop-color="#170e1c"/>` +
    `<stop offset="1" stop-color="#2a1220"/></linearGradient>` +
    `<radialGradient id="cs-neb1" cx="0.5" cy="0.5" r="0.5">` +
    `<stop offset="0" stop-color="#fb923c" stop-opacity="0.24"/>` +
    `<stop offset="1" stop-color="#fb923c" stop-opacity="0"/></radialGradient>` +
    `<radialGradient id="cs-neb2" cx="0.5" cy="0.5" r="0.5">` +
    `<stop offset="0" stop-color="#f43f5e" stop-opacity="0.2"/>` +
    `<stop offset="1" stop-color="#f43f5e" stop-opacity="0"/></radialGradient>` +
    `<radialGradient id="cs-neb3" cx="0.5" cy="0.5" r="0.5">` +
    `<stop offset="0" stop-color="#a855f7" stop-opacity="0.16"/>` +
    `<stop offset="1" stop-color="#a855f7" stop-opacity="0"/></radialGradient>`;

  let body = `<rect width="${w}" height="${h}" fill="url(#cs-bg)"/>`;
  body += `<circle cx="${n(w * 0.22)}" cy="${n(h * 0.26)}" r="${n(m * 0.7)}" fill="url(#cs-neb1)"/>`;
  body += `<circle cx="${n(w * 0.82)}" cy="${n(h * 0.72)}" r="${n(m * 0.75)}" fill="url(#cs-neb2)"/>`;
  body += `<circle cx="${n(w * 0.55)}" cy="${n(h * 0.5)}" r="${n(m * 0.8)}" fill="url(#cs-neb3)"/>`;
  body += starField(w, h, 170, 99, m * 0.0022);

  // Main constellation, as fractions of the canvas so both sizes work.
  const pts: [number, number][] = [
    [0.1, 0.3],
    [0.2, 0.44],
    [0.32, 0.34],
    [0.4, 0.52],
    [0.52, 0.44],
    [0.62, 0.27],
    [0.72, 0.38],
    [0.8, 0.58],
    [0.67, 0.68],
    [0.5, 0.66],
    [0.36, 0.74],
    [0.22, 0.64],
  ];
  const edges: [number, number][] = [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8],
    [8, 9], [9, 10], [10, 11], [11, 1], [4, 9], [2, 11], [0, 4],
  ];
  const xy = (p: [number, number]): [number, number] => [p[0] * w, p[1] * h];

  edges.forEach(([a, b]) => {
    const [x1, y1] = xy(pts[a]);
    const [x2, y2] = xy(pts[b]);
    body += `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="#fbbf24" stroke-opacity="0.42" stroke-width="${n(m * 0.002)}"/>`;
  });
  pts.forEach((p, i) => {
    const [x, y] = xy(p);
    const r = m * (i % 3 === 0 ? 0.009 : 0.0062);
    body += `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r * 3.2)}" fill="#fbbf24" opacity="0.14"/>`;
    body += `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${i % 3 === 0 ? '#fff7ed' : '#fde68a'}"/>`;
  });

  // A few hand-placed sparkles.
  const sparkles: [number, number, number][] = [
    [0.14, 0.78, 0.016], [0.86, 0.22, 0.02], [0.56, 0.84, 0.012], [0.92, 0.84, 0.012],
  ];
  sparkles.forEach(([fx, fy, fr]) => {
    const x = fx * w;
    const y = fy * h;
    const s = fr * m;
    body += `<path d="M ${n(x)} ${n(y - s)} Q ${n(x)} ${n(y)} ${n(x + s)} ${n(y)} Q ${n(x)} ${n(y)} ${n(x)} ${n(y + s)} Q ${n(x)} ${n(y)} ${n(x - s)} ${n(y)} Q ${n(x)} ${n(y)} ${n(x)} ${n(y - s)} Z" fill="#fde68a" opacity="0.85"/>`;
  });

  return wrapSvg(w, h, defs, body);
}

/* ------------------------------------------------------------------ */
/* Wallpaper 5: Aurora Ribbons                                         */
/* ------------------------------------------------------------------ */

function auroraRibbons(w: number, h: number): string {
  const m = Math.min(w, h);
  const defs =
    `<linearGradient id="ar-bg" x1="0" y1="0" x2="0.4" y2="1">` +
    `<stop offset="0" stop-color="#0b0712"/><stop offset="0.55" stop-color="#150c1a"/>` +
    `<stop offset="1" stop-color="#1f0d14"/></linearGradient>` +
    `<linearGradient id="ar-g1" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${w}" y2="${h}">` +
    `<stop offset="0" stop-color="#f97316"/><stop offset="0.5" stop-color="#fb7185"/>` +
    `<stop offset="1" stop-color="#a855f7"/></linearGradient>` +
    `<linearGradient id="ar-g2" gradientUnits="userSpaceOnUse" x1="0" y1="${h}" x2="${w}" y2="0">` +
    `<stop offset="0" stop-color="#fbbf24"/><stop offset="0.55" stop-color="#fb923c"/>` +
    `<stop offset="1" stop-color="#f43f5e"/></linearGradient>` +
    `<linearGradient id="ar-g3" gradientUnits="userSpaceOnUse" x1="${w}" y1="0" x2="0" y2="${h}">` +
    `<stop offset="0" stop-color="#e879f9"/><stop offset="0.5" stop-color="#fb7185"/>` +
    `<stop offset="1" stop-color="#f97316"/></linearGradient>` +
    `<filter id="ar-blur" x="-30%" y="-30%" width="160%" height="160%">` +
    `<feGaussianBlur stdDeviation="${n(m * 0.055)}"/></filter>` +
    `<filter id="ar-soft" x="-30%" y="-30%" width="160%" height="160%">` +
    `<feGaussianBlur stdDeviation="${n(m * 0.016)}"/></filter>`;

  const px = (fx: number) => n(fx * w);
  const py = (fy: number) => n(fy * h);
  const ribbons: { d: string; grad: string; width: number; op: number }[] = [
    {
      d: `M ${px(-0.08)} ${py(0.72)} C ${px(0.2)} ${py(0.3)}, ${px(0.44)} ${py(0.95)}, ${px(0.72)} ${py(0.5)} S ${px(1.02)} ${py(0.22)}, ${px(1.1)} ${py(0.4)}`,
      grad: 'url(#ar-g1)',
      width: m * 0.17,
      op: 0.8,
    },
    {
      d: `M ${px(-0.08)} ${py(0.42)} C ${px(0.24)} ${py(0.1)}, ${px(0.5)} ${py(0.72)}, ${px(0.8)} ${py(0.34)} S ${px(1.08)} ${py(0.62)}, ${px(1.12)} ${py(0.78)}`,
      grad: 'url(#ar-g2)',
      width: m * 0.13,
      op: 0.7,
    },
    {
      d: `M ${px(-0.08)} ${py(0.92)} C ${px(0.28)} ${py(0.66)}, ${px(0.56)} ${py(1.02)}, ${px(0.84)} ${py(0.7)} S ${px(1.08)} ${py(0.54)}, ${px(1.12)} ${py(0.6)}`,
      grad: 'url(#ar-g3)',
      width: m * 0.11,
      op: 0.62,
    },
    {
      d: `M ${px(-0.08)} ${py(0.2)} C ${px(0.3)} ${py(0.02)}, ${px(0.52)} ${py(0.42)}, ${px(0.82)} ${py(0.14)} S ${px(1.06)} ${py(0.3)}, ${px(1.1)} ${py(0.2)}`,
      grad: 'url(#ar-g1)',
      width: m * 0.07,
      op: 0.4,
    },
  ];

  let body = `<rect width="${w}" height="${h}" fill="url(#ar-bg)"/>`;
  body += starField(w, h, 110, 314, m * 0.0018);

  // Blurred ribbons make the soft aurora light.
  body += `<g filter="url(#ar-blur)" opacity="0.85">`;
  ribbons.forEach((r) => {
    body += `<path d="${r.d}" stroke="${r.grad}" stroke-width="${n(r.width)}" stroke-linecap="round" opacity="${r.op}"/>`;
  });
  body += '</g>';

  // Thinner, brighter ribbons on top keep a crisp edge.
  body += `<g filter="url(#ar-soft)">`;
  ribbons.forEach((r) => {
    body += `<path d="${r.d}" stroke="${r.grad}" stroke-width="${n(r.width * 0.22)}" stroke-linecap="round" opacity="${n(r.op + 0.15)}"/>`;
  });
  body += '</g>';

  // Vignette to settle the edges.
  body += `<rect width="${w}" height="${h}" fill="url(#ar-g1)" opacity="0.04"/>`;

  return wrapSvg(w, h, defs, body);
}

/* ------------------------------------------------------------------ */
/* Wallpaper 6: Warm Cubes                                             */
/* ------------------------------------------------------------------ */

function warmCubes(w: number, h: number): string {
  const m = Math.min(w, h);
  const rand = rng(1717);
  const s = m / 6.2;
  const colStep = s * 1.7320508;
  const rowStep = s * 1.5;
  const highlights = ['#f97316', '#fbbf24', '#f43f5e', '#fb923c', '#eab308'];
  const base = { top: '#3a2126', left: '#241318', right: '#150b10' };

  const defs =
    `<radialGradient id="wc-bg" cx="0.5" cy="0.45" r="0.85">` +
    `<stop offset="0" stop-color="#2a151b"/><stop offset="1" stop-color="#0a0608"/></radialGradient>` +
    `<radialGradient id="wc-vig" cx="0.5" cy="0.5" r="0.75">` +
    `<stop offset="0.55" stop-color="#000" stop-opacity="0"/>` +
    `<stop offset="1" stop-color="#000" stop-opacity="0.55"/></radialGradient>`;

  let body = `<rect width="${w}" height="${h}" fill="url(#wc-bg)"/>`;

  // Loop over rows and columns of isometric cubes: three rhombus faces each.
  const rows = Math.ceil(h / rowStep) + 3;
  const cols = Math.ceil(w / colStep) + 3;
  for (let row = -2; row < rows; row++) {
    for (let col = -2; col < cols; col++) {
      const cx = col * colStep + (row % 2 === 0 ? 0 : colStep / 2);
      const cy = row * rowStep;
      const isHot = rand() < 0.15;
      const hot = highlights[Math.floor(rand() * highlights.length)];
      const top = isHot ? hot : base.top;
      const left = isHot ? shadeHex(hot, -0.24) : base.left;
      const right = isHot ? shadeHex(hot, -0.46) : base.right;
      const dx = s * 0.8660254;
      const topFace = `${n(cx)},${n(cy - s)} ${n(cx + dx)},${n(cy - s / 2)} ${n(cx)},${n(cy)} ${n(cx - dx)},${n(cy - s / 2)}`;
      const leftFace = `${n(cx - dx)},${n(cy - s / 2)} ${n(cx)},${n(cy)} ${n(cx)},${n(cy + s)} ${n(cx - dx)},${n(cy + s / 2)}`;
      const rightFace = `${n(cx + dx)},${n(cy - s / 2)} ${n(cx)},${n(cy)} ${n(cx)},${n(cy + s)} ${n(cx + dx)},${n(cy + s / 2)}`;
      body += `<g stroke="#0a0608" stroke-opacity="0.55" stroke-width="${n(m * 0.0018)}" stroke-linejoin="round">`;
      body += `<polygon points="${leftFace}" fill="${left}"/>`;
      body += `<polygon points="${rightFace}" fill="${right}"/>`;
      body += `<polygon points="${topFace}" fill="${top}"/>`;
      body += '</g>';
    }
  }

  body += `<rect width="${w}" height="${h}" fill="url(#wc-vig)"/>`;
  return wrapSvg(w, h, defs, body);
}

/* ------------------------------------------------------------------ */
/* Export                                                              */
/* ------------------------------------------------------------------ */

export const WALLPAPERS: Wallpaper[] = [
  {
    id: 'midnight-grid',
    name: 'Midnight Grid',
    mood: 'Retro sun over an endless neon grid.',
    swatches: ['#3a1028', '#ff7a45', '#ffb347', '#fff1b8'],
    render: midnightGrid,
  },
  {
    id: 'sunset-dunes',
    name: 'Sunset Dunes',
    mood: 'Layered warm dunes under a low desert sun.',
    swatches: ['#6b1b30', '#c8452f', '#f08a3c', '#ffc15e'],
    render: sunsetDunes,
  },
  {
    id: 'terminal-glow',
    name: 'Terminal Glow',
    mood: 'A dark terminal window lit from behind.',
    swatches: ['#120b09', '#fb923c', '#fbbf24', '#f472b6'],
    render: terminalGlow,
  },
  {
    id: 'constellation',
    name: 'Constellation',
    mood: 'A hand-drawn star map in warm gold.',
    swatches: ['#090c18', '#2a1220', '#fbbf24', '#fde68a'],
    render: constellation,
  },
  {
    id: 'aurora-ribbons',
    name: 'Aurora Ribbons',
    mood: 'Soft glowing ribbons of orange, rose and violet.',
    swatches: ['#0b0712', '#f97316', '#fb7185', '#a855f7'],
    render: auroraRibbons,
  },
  {
    id: 'warm-cubes',
    name: 'Warm Cubes',
    mood: 'An isometric field of dark cubes with a few lit in gold.',
    swatches: ['#0a0608', '#3a2126', '#f97316', '#fbbf24'],
    render: warmCubes,
  },
];

export function getWallpaper(id: string): Wallpaper {
  const wallpaper = WALLPAPERS.find((item) => item.id === id);
  if (!wallpaper) throw new Error(`Unknown wallpaper: ${id}`);
  return wallpaper;
}

export function buildWallpaperSvg(wallpaper: Wallpaper, format: WallpaperFormatId): string {
  const fmt = WALLPAPER_FORMATS.find((item) => item.id === format)!;
  return wallpaper.render(fmt.width, fmt.height);
}

export function wallpaperFileName(wallpaper: Wallpaper, format: WallpaperFormatId): string {
  const fmt = WALLPAPER_FORMATS.find((item) => item.id === format)!;
  return `dev-gifts-${wallpaper.id}-${fmt.id}-${fmt.width}x${fmt.height}.svg`;
}
