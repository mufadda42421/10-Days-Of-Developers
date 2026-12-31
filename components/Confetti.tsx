'use client';

import { useEffect, useState, type CSSProperties } from 'react';

interface Piece {
  id: number;
  left: number;
  delay: number;
  duration: number;
  color: string;
  width: number;
  height: number;
  drift: number;
  spin: number;
  round: boolean;
}

const COLORS = [
  '#f97316',
  '#fbbf24',
  '#f43f5e',
  '#fde68a',
  '#fb923c',
  '#a855f7',
  '#34d399',
  '#fff7ed',
];

const PIECE_COUNT = 90;

export interface ConfettiProps {
  /** Each new non-zero value fires one burst. */
  trigger: number;
}

/** A light, dependency-free confetti burst. Skipped for reduced motion. */
export function Confetti({ trigger }: ConfettiProps) {
  const [pieces, setPieces] = useState<Piece[]>([]);

  useEffect(() => {
    if (!trigger) return;
    if (
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const next: Piece[] = Array.from({ length: PIECE_COUNT }, (_, index) => {
      const round = Math.random() > 0.65;
      const width = 7 + Math.random() * 7;
      return {
        id: trigger * 1000 + index,
        left: Math.random() * 100,
        delay: Math.random() * 0.45,
        duration: 2.5 + Math.random() * 1.5,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        width,
        height: round ? width : width * (1.2 + Math.random() * 0.9),
        drift: (Math.random() - 0.5) * 220,
        spin: 360 + Math.random() * 900,
        round,
      };
    });

    setPieces(next);
    const timer = window.setTimeout(() => setPieces([]), 4400);
    return () => window.clearTimeout(timer);
  }, [trigger]);

  if (pieces.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      data-testid="confetti"
      className="pointer-events-none fixed inset-0 z-[70] overflow-hidden"
    >
      {pieces.map((piece) => {
        const style = {
          left: `${piece.left}%`,
          top: 0,
          width: piece.width,
          height: piece.height,
          backgroundColor: piece.color,
          borderRadius: piece.round ? '9999px' : '2px',
          animationName: 'confetti-fall',
          animationDuration: `${piece.duration}s`,
          animationDelay: `${piece.delay}s`,
          animationTimingFunction: 'cubic-bezier(0.2, 0.6, 0.4, 1)',
          animationFillMode: 'forwards',
          '--drift': `${piece.drift}px`,
          '--spin': `${piece.spin}deg`,
        } as CSSProperties;
        return (
          <span key={piece.id} style={style} className="absolute block opacity-0" />
        );
      })}
    </div>
  );
}
