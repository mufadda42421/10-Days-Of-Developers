'use client';

import { useState } from 'react';
import { SHORTCUT_GROUPS } from '@/data/shortcuts';

function Kbd({ children }: { children: string }) {
  return <kbd className="kbd">{children}</kbd>;
}

export function ShortcutsGift() {
  const [activeId, setActiveId] = useState(SHORTCUT_GROUPS[0].id);
  const active = SHORTCUT_GROUPS.find((group) => group.id === activeId) ?? SHORTCUT_GROUPS[0];

  return (
    <div className="panel overflow-hidden">
      <div
        className="flex flex-wrap gap-1.5 border-b border-white/5 bg-ink-950/50 p-2 sm:p-3"
        role="tablist"
        aria-label="Shortcut groups"
      >
        {SHORTCUT_GROUPS.map((group) => {
          const selected = group.id === active.id;
          return (
            <button
              key={group.id}
              type="button"
              role="tab"
              id={`tab-${group.id}`}
              aria-selected={selected}
              aria-controls={`panel-${group.id}`}
              onClick={() => setActiveId(group.id)}
              className={`rounded-xl px-3.5 py-2 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-ember-400/70 ${
                selected
                  ? 'bg-gradient-to-r from-ember-500 to-gold-400 text-ink-950 shadow-sm'
                  : 'text-ember-200/70 hover:bg-white/5 hover:text-ember-100'
              }`}
            >
              {group.label}
            </button>
          );
        })}
      </div>

      <div
        key={active.id}
        id={`panel-${active.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${active.id}`}
        className="animate-fade-up px-4 py-3 sm:px-5 sm:py-4"
      >
        <p className="pb-2 text-xs text-ember-200/50">{active.note}</p>
        <ul>
          {active.shortcuts.map((shortcut) => (
            <li
              key={shortcut.id}
              className="flex flex-col gap-2 border-b border-white/5 py-3 last:border-b-0 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
            >
              <span className="text-sm font-medium text-ember-50/90">{shortcut.title}</span>
              <span className="flex flex-wrap items-center gap-1.5 sm:justify-end">
                {shortcut.keys.map((key) => (
                  <Kbd key={key}>{key}</Kbd>
                ))}
                {shortcut.mac ? (
                  <span className="ml-1 flex flex-wrap items-center gap-1.5 sm:ml-2">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-ember-200/45">
                      macOS
                    </span>
                    {shortcut.mac.map((key) => (
                      <Kbd key={key}>{key}</Kbd>
                    ))}
                  </span>
                ) : null}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
