'use client';

import { useMemo, useState } from 'react';
import {
  WALLPAPERS,
  WALLPAPER_FORMATS,
  buildWallpaperSvg,
  wallpaperFileName,
  type Wallpaper,
  type WallpaperFormatId,
} from '@/data/wallpapers';
import { Icon } from '@/components/icons';

function svgDataUrl(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function downloadWallpaper(wallpaper: Wallpaper, format: WallpaperFormatId): void {
  const svg = buildWallpaperSvg(wallpaper, format);
  const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = wallpaperFileName(wallpaper, format);
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function WallpaperCard({ wallpaper, index }: { wallpaper: Wallpaper; index: number }) {
  const [format, setFormat] = useState<WallpaperFormatId>('desktop');
  const activeFormat = WALLPAPER_FORMATS.find((item) => item.id === format)!;

  const svg = useMemo(() => buildWallpaperSvg(wallpaper, format), [wallpaper, format]);
  const src = useMemo(() => svgDataUrl(svg), [svg]);

  return (
    <article
      className="panel flex flex-col overflow-hidden animate-fade-up"
      style={{ animationDelay: `${index * 70}ms` }}
      data-testid={`wallpaper-${wallpaper.id}`}
    >
      <div className="relative flex aspect-video items-center justify-center overflow-hidden bg-ink-950/80 p-3">
        {format === 'desktop' ? (
          <img
            src={src}
            alt={`${wallpaper.name} desktop wallpaper preview`}
            draggable={false}
            className="h-full w-full rounded-lg object-cover shadow-lg"
          />
        ) : (
          <img
            src={src}
            alt={`${wallpaper.name} phone wallpaper preview`}
            draggable={false}
            className="h-full w-auto max-w-full rounded-[1.3rem] border-[5px] border-ink-700 object-contain shadow-xl"
          />
        )}
        <span className="absolute left-3 top-3 rounded-full bg-ink-950/80 px-2 py-0.5 font-mono text-[10px] font-semibold text-ember-200/80 backdrop-blur">
          {activeFormat.width}×{activeFormat.height} · SVG
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <h3 className="text-base font-bold text-ember-50">{wallpaper.name}</h3>
          <p className="mt-0.5 text-sm leading-relaxed text-ember-100/60">{wallpaper.mood}</p>
        </div>

        <div className="flex items-center gap-1.5" aria-hidden="true">
          {wallpaper.swatches.map((color) => (
            <span
              key={color}
              className="h-3.5 w-3.5 rounded-full border border-white/15"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>

        <div className="mt-auto flex flex-col gap-2">
          <div
            className="grid grid-cols-2 gap-1 rounded-xl border border-white/10 bg-ink-950/60 p-1"
            role="group"
            aria-label={`Size for ${wallpaper.name}`}
          >
            {WALLPAPER_FORMATS.map((item) => {
              const active = item.id === format;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFormat(item.id)}
                  className={`rounded-lg px-2 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-gradient-to-r from-ember-500/90 to-gold-400/90 text-ink-950'
                      : 'text-ember-200/70 hover:bg-white/5 hover:text-ember-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => downloadWallpaper(wallpaper, format)}
            data-testid={`download-${wallpaper.id}`}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-ember-500 to-gold-400 px-3.5 py-2.5 text-sm font-bold text-ink-950 transition hover:brightness-110 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-ember-300"
          >
            <Icon name="download" className="h-4 w-4" />
            Download {activeFormat.label.toLowerCase()}
          </button>
        </div>
      </div>
    </article>
  );
}

export function WallpapersGift() {
  return (
    <div className="space-y-5">
      <p className="max-w-3xl text-sm leading-relaxed text-ember-100/65">
        Every wallpaper is a vector SVG drawn right in your browser. Pick Desktop or Phone, then
        download it and set it as your background. It stays sharp on any screen size.
      </p>
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {WALLPAPERS.map((wallpaper, index) => (
          <WallpaperCard key={wallpaper.id} wallpaper={wallpaper} index={index} />
        ))}
      </div>
    </div>
  );
}
