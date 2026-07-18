'use client';

import { useEffect, useState } from 'react';

interface CountdownCardProps {
  label: string;
  date: string;
  description: string;
}

function daysUntil(date: string) {
  const target = new Date(`${date}T12:00:00`);
  const now = new Date();
  const diffMs = target.getTime() - now.getTime();
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
}

export function CountdownCard({ label, date, description }: CountdownCardProps) {
  const [days, setDays] = useState(() => daysUntil(date));

  useEffect(() => {
    const id = window.setInterval(() => setDays(daysUntil(date)), 60 * 1000);
    return () => window.clearInterval(id);
  }, [date]);

  return (
    <article className="rounded-xl border border-slate-700 bg-slate-800 p-4">
      <p className="text-xs font-bold uppercase tracking-wide text-slate-400">{label}</p>
      <p className="mt-2 text-3xl font-extrabold text-slate-50">{days >= 0 ? days : Math.abs(days)}</p>
      <p className="text-sm font-semibold text-slate-300">{days >= 0 ? 'days away' : 'days ago'}</p>
      <p className="mt-3 text-sm leading-6 text-slate-300">{description}</p>
    </article>
  );
}
