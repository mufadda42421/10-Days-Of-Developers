import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DAYS, TOTAL_DAYS, getDayMeta } from '@/data/days';
import { DayClient } from '@/components/DayClient';

export function generateStaticParams() {
  return DAYS.map(({ day }) => ({ day: String(day) }));
}

interface DayPageProps {
  params: Promise<{ day: string }>;
}

function parseDay(raw: string): number | null {
  if (!/^\d+$/.test(raw)) return null;
  const day = Number(raw);
  return day >= 1 && day <= TOTAL_DAYS ? day : null;
}

export async function generateMetadata({ params }: DayPageProps): Promise<Metadata> {
  const { day: raw } = await params;
  const day = parseDay(raw);
  if (day === null) return { title: 'Gift not found — Dev Gifts' };
  const meta = getDayMeta(day);
  return {
    title: `Day ${day}: ${meta.title} — Dev Gifts`,
    description: meta.tagline,
  };
}

export default async function DayPage({ params }: DayPageProps) {
  const { day: raw } = await params;
  const day = parseDay(raw);
  if (day === null) notFound();
  return <DayClient day={day} />;
}
