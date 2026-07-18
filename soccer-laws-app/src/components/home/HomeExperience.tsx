'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { PitchSVG } from '@/components/field/PitchSVG';
import { lawCategories, laws, learningPaths } from '@/data/laws';
import { worldCupFacts } from '@/data/worldCup';
import { LawCategory, LawSkillLevel } from '@/types';

const progressKey = 'soccer-laws-progress';
const savedKey = 'soccer-laws-saved';

function readNumberList(key: string): number[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function HomeExperience() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<LawCategory | 'all'>('all');
  const [level, setLevel] = useState<LawSkillLevel | 'all'>('all');
  const [studied, setStudied] = useState<number[]>([]);
  const [saved, setSaved] = useState<number[]>([]);

  useEffect(() => {
    const id = window.setTimeout(() => {
      setStudied(readNumberList(progressKey));
      setSaved(readNumberList(savedKey));
    }, 0);

    return () => window.clearTimeout(id);
  }, []);

  const visibleLaws = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return laws.filter((law) => {
      const matchesQuery = normalizedQuery.length === 0
        || law.title.toLowerCase().includes(normalizedQuery)
        || law.shortLabel.toLowerCase().includes(normalizedQuery)
        || law.summary.toLowerCase().includes(normalizedQuery);
      const matchesCategory = category === 'all' || law.category === category;
      const matchesLevel = level === 'all' || law.skillLevel === level;
      return matchesQuery && matchesCategory && matchesLevel;
    });
  }, [category, level, query]);

  const studiedPercent = Math.round((studied.length / laws.length) * 100);

  const toggleSaved = (lawNumber: number) => {
    const next = saved.includes(lawNumber)
      ? saved.filter((item) => item !== lawNumber)
      : [...saved, lawNumber].sort((a, b) => a - b);
    setSaved(next);
    window.localStorage.setItem(savedKey, JSON.stringify(next));
  };

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-slate-50 sm:px-6">
      <div className="mx-auto w-full max-w-7xl">
        <header className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-sky-200">Soccer laws and World Cup lab</p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">The 17 Laws of Soccer</h1>
            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-300">
              Explore the laws through match scenarios, quizzes, referee cues, tactical coaching notes, and World Cup context.
            </p>
          </div>
          <nav className="flex flex-wrap gap-2">
            <Link className="rounded-md border border-sky-400 bg-sky-500/15 px-4 py-2 text-sm font-semibold text-sky-100 hover:bg-sky-500/25" href="/world-cup">
              World Cup Hub
            </Link>
            <Link className="rounded-md border border-emerald-400 bg-emerald-500/15 px-4 py-2 text-sm font-semibold text-emerald-100 hover:bg-emerald-500/25" href="/tools">
              Match Tools
            </Link>
          </nav>
        </header>

        <section className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {worldCupFacts.map((fact) => (
            <article key={fact.label} className="rounded-xl border border-slate-700 bg-slate-800 p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-400">{fact.label}</p>
              <p className="mt-2 text-3xl font-extrabold text-slate-50">{fact.value}</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">{fact.note}</p>
            </article>
          ))}
        </section>

        <section className="mt-6">
          <PitchSVG />
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[1.45fr_0.55fr]">
          <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h2 className="text-xl font-bold">Law Explorer</h2>
                <p className="mt-1 text-sm text-slate-300">Search, filter, save, and jump into any law.</p>
              </div>
              <div className="grid gap-2 sm:grid-cols-3">
                <label className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Search
                  <input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    className="mt-1 w-full rounded-md border border-slate-600 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400"
                    placeholder="offside, penalty..."
                  />
                </label>
                <label className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Category
                  <select
                    value={category}
                    onChange={(event) => setCategory(event.target.value as LawCategory | 'all')}
                    className="mt-1 w-full rounded-md border border-slate-600 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400"
                  >
                    <option value="all">All</option>
                    {lawCategories.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Level
                  <select
                    value={level}
                    onChange={(event) => setLevel(event.target.value as LawSkillLevel | 'all')}
                    className="mt-1 w-full rounded-md border border-slate-600 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400"
                  >
                    <option value="all">All</option>
                    <option value="Foundation">Foundation</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </label>
              </div>
            </div>

            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {visibleLaws.map((law) => (
                <article key={law.number} className="rounded-lg border border-slate-700 bg-slate-900 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-sky-200">Law {law.number}</p>
                      <h3 className="mt-1 text-base font-bold text-slate-100">{law.shortLabel}</h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleSaved(law.number)}
                      className={`rounded-md border px-2 py-1 text-xs font-semibold ${
                        saved.includes(law.number)
                          ? 'border-amber-400 bg-amber-500/15 text-amber-100'
                          : 'border-slate-600 bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {saved.includes(law.number) ? 'Saved' : 'Save'}
                    </button>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{law.summary}</p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs text-slate-400">{law.skillLevel} / {law.category}</span>
                    <Link className="rounded-md border border-slate-600 bg-slate-800 px-3 py-2 text-sm font-semibold text-slate-100 hover:bg-slate-700" href={`/laws/${law.number}`}>
                      Open Lesson
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <aside className="space-y-6">
            <section className="rounded-xl border border-slate-700 bg-slate-800 p-5">
              <h2 className="text-lg font-bold">Study Progress</h2>
              <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-950">
                <div className="h-full rounded-full bg-emerald-400" style={{ width: `${studiedPercent}%` }} />
              </div>
              <p className="mt-3 text-sm text-slate-300">{studied.length} of {laws.length} laws marked studied.</p>
              {saved.length > 0 ? (
                <div className="mt-4">
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-400">Saved</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {saved.map((lawNumber) => {
                      const law = laws.find((item) => item.number === lawNumber);
                      return law ? (
                        <Link key={lawNumber} href={`/laws/${lawNumber}`} className="rounded-full border border-amber-400/60 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-100">
                          Law {lawNumber}
                        </Link>
                      ) : null;
                    })}
                  </div>
                </div>
              ) : null}
            </section>

            <section className="rounded-xl border border-slate-700 bg-slate-800 p-5">
              <h2 className="text-lg font-bold">Learning Paths</h2>
              <div className="mt-3 space-y-3">
                {learningPaths.map((path) => (
                  <article key={path.id} className="rounded-lg border border-slate-700 bg-slate-900 p-4">
                    <h3 className="text-sm font-semibold text-slate-100">{path.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-300">{path.description}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {path.lawNumbers.map((lawNumber) => (
                        <Link key={lawNumber} href={`/laws/${lawNumber}`} className="rounded-full border border-slate-600 bg-slate-800 px-2 py-1 text-xs text-slate-200 hover:bg-slate-700">
                          {lawNumber}
                        </Link>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </aside>
        </section>
      </div>
    </main>
  );
}
