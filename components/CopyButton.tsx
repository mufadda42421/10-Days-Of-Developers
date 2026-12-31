'use client';

import { useEffect, useRef, useState } from 'react';
import { copyToClipboard } from '@/lib/clipboard';
import { Icon } from '@/components/icons';

type CopyState = 'idle' | 'copied' | 'failed';
type CopyVariant = 'solid' | 'soft' | 'ghost' | 'icon';

export interface CopyButtonProps {
  text: string;
  /** Text shown on the button. Default: "Copy". */
  label?: string;
  /** Text shown after a successful copy. Default: "Copied!". */
  copiedLabel?: string;
  /** Accessible name. Required for the icon variant. */
  ariaLabel?: string;
  variant?: CopyVariant;
  className?: string;
  testId?: string;
}

const BASE =
  'inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg text-xs font-semibold transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ember-400/70 active:scale-95';

const VARIANTS: Record<CopyVariant, string> = {
  solid:
    'bg-gradient-to-r from-ember-500 to-gold-400 px-3.5 py-2 text-ink-950 shadow-sm hover:brightness-110',
  soft: 'border border-ember-400/30 bg-ember-400/10 px-3 py-1.5 text-ember-100 hover:bg-ember-400/20',
  ghost: 'px-2.5 py-1.5 text-ember-200/80 hover:bg-white/5 hover:text-ember-100',
  icon: 'h-8 w-8 border border-ember-400/25 bg-ink-900/70 text-ember-200 hover:bg-ember-400/15 hover:text-ember-50',
};

export function CopyButton({
  text,
  label = 'Copy',
  copiedLabel = 'Copied!',
  ariaLabel,
  variant = 'soft',
  className = '',
  testId,
}: CopyButtonProps) {
  const [state, setState] = useState<CopyState>('idle');
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, []);

  async function handleCopy() {
    const ok = await copyToClipboard(text);
    setState(ok ? 'copied' : 'failed');
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState('idle'), 1800);
  }

  const isIcon = variant === 'icon';
  const visibleLabel = state === 'copied' ? copiedLabel : state === 'failed' ? 'Copy failed' : label;
  const accessibleName = isIcon ? (ariaLabel ?? label) : undefined;

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={accessibleName}
      title={isIcon ? (ariaLabel ?? label) : undefined}
      data-copy-state={state}
      data-testid={testId}
      className={`${BASE} ${VARIANTS[variant]} ${
        state === 'copied' ? '!border-emerald-400/50 !text-emerald-300' : ''
      } ${state === 'failed' ? '!text-rose-300' : ''} ${className}`}
    >
      <Icon name={state === 'copied' ? 'check' : 'copy'} className="h-3.5 w-3.5" />
      {!isIcon && (
        <span aria-live="polite" className="whitespace-nowrap">
          {visibleLabel}
        </span>
      )}
      {isIcon && <span className="sr-only" aria-live="polite">{visibleLabel}</span>}
    </button>
  );
}
