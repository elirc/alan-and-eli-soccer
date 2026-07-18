'use client';

import { useEffect, useState } from 'react';

const storageKey = 'soccer-laws-progress';

function readProgress(): number[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(storageKey);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function LawProgressToggle({ lawNumber }: { lawNumber: number }) {
  const [studiedLaws, setStudiedLaws] = useState<number[]>([]);
  const studied = studiedLaws.includes(lawNumber);

  useEffect(() => {
    const id = window.setTimeout(() => setStudiedLaws(readProgress()), 0);
    return () => window.clearTimeout(id);
  }, []);

  const toggle = () => {
    const next = studied
      ? studiedLaws.filter((item) => item !== lawNumber)
      : [...studiedLaws, lawNumber].sort((a, b) => a - b);
    setStudiedLaws(next);
    window.localStorage.setItem(storageKey, JSON.stringify(next));
  };

  return (
    <button
      type="button"
      aria-pressed={studied}
      onClick={toggle}
      className={`rounded-md border px-3 py-2 text-sm font-semibold ${
        studied
          ? 'border-emerald-400 bg-emerald-500/15 text-emerald-200'
          : 'border-slate-600 bg-slate-900 text-slate-100 hover:bg-slate-800'
      }`}
    >
      {studied ? 'Studied' : 'Mark Studied'}
    </button>
  );
}
