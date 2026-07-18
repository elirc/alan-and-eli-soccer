'use client';

import { useMemo, useState } from 'react';

const seedOptions = [
  {
    id: 'winner',
    label: 'Group winner',
    note: 'Usually earns a cleaner bracket route, but the expanded format still creates varied opponent strength.',
    pressure: 'Protect top spot before rotation decisions.',
  },
  {
    id: 'runner-up',
    label: 'Runner-up',
    note: 'Still advances directly, but may face a group winner earlier.',
    pressure: 'Goal difference and late group-stage choices become more delicate.',
  },
  {
    id: 'third',
    label: 'Best third-place team',
    note: 'Can survive the group stage, then likely meets a stronger seeded opponent.',
    pressure: 'Every goal matters because cross-group ranking can decide survival.',
  },
];

const knockoutRounds = ['Round of 32', 'Round of 16', 'Quarter-final', 'Semi-final', 'Final'];

export function KnockoutPath() {
  const [seed, setSeed] = useState(seedOptions[0].id);
  const selectedSeed = useMemo(() => seedOptions.find((item) => item.id === seed) ?? seedOptions[0], [seed]);

  return (
    <section className="rounded-xl border border-slate-700 bg-slate-800 p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h2 className="text-xl font-bold">Knockout Path Planner</h2>
          <p className="mt-1 text-sm text-slate-300">Model the mental load of the expanded knockout bracket.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {seedOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setSeed(option.id)}
              className={`rounded-md border px-3 py-2 text-sm font-semibold ${
                selectedSeed.id === option.id
                  ? 'border-sky-400 bg-sky-500/15 text-sky-100'
                  : 'border-slate-600 bg-slate-900 text-slate-200 hover:bg-slate-700'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-5">
        {knockoutRounds.map((round, index) => (
          <article key={round} className="rounded-lg border border-slate-700 bg-slate-900 p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-400">Win {index + 1}</p>
            <h3 className="mt-2 text-sm font-bold text-slate-100">{round}</h3>
            <p className="mt-2 text-xs leading-5 text-slate-300">
              {index === 0 ? selectedSeed.note : 'Survive and reset. Tournament games reward recovery, scouting, and emotional control.'}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-4 rounded-lg border border-amber-400/40 bg-amber-500/10 p-4">
        <p className="text-sm font-semibold text-amber-100">{selectedSeed.pressure}</p>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          A finalist in the expanded format plays eight total matches: three group games and five knockout games.
        </p>
      </div>
    </section>
  );
}
