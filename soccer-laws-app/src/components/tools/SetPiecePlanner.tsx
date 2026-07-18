'use client';

import Link from 'next/link';
import { useState } from 'react';

const setPieces = [
  {
    id: 'corner',
    label: 'Corner',
    lawNumber: 17,
    objective: 'Create a first contact, block second balls, and protect the counterattack.',
    cues: ['Near-post runner attacks space', 'Back-post player holds width', 'Two players stay ready for the clearance'],
  },
  {
    id: 'free-kick',
    label: 'Free Kick',
    lawNumber: 13,
    objective: 'Decide quickly between tempo, service, shot, and possession reset.',
    cues: ['Check direct or indirect signal', 'Know whether the restart is quick or ceremonial', 'Assign one player to counterpress'],
  },
  {
    id: 'throw-in',
    label: 'Throw-In',
    lawNumber: 15,
    objective: 'Keep possession under pressure and exploit the no-offside exception.',
    cues: ['One short option checks toward the ball', 'One runner attacks behind', 'Nearest midfielder covers the turnover'],
  },
  {
    id: 'goal-kick',
    label: 'Goal Kick',
    lawNumber: 16,
    objective: 'Beat the first press while respecting opponent distance and restart timing.',
    cues: ['Center backs split early', 'Keeper scans before placing the ball', 'Six drops only if they can receive facing forward'],
  },
];

export function SetPiecePlanner() {
  const [selectedId, setSelectedId] = useState(setPieces[0].id);
  const selected = setPieces.find((item) => item.id === selectedId) ?? setPieces[0];

  return (
    <section className="rounded-xl border border-slate-700 bg-slate-800 p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-xl font-bold">Set-Piece Planner</h2>
          <p className="mt-1 text-sm text-slate-300">Choose a restart and review the tactical cues tied to the law.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {setPieces.map((piece) => (
            <button
              key={piece.id}
              type="button"
              onClick={() => setSelectedId(piece.id)}
              className={`rounded-md border px-3 py-2 text-sm font-semibold ${
                selectedId === piece.id
                  ? 'border-emerald-400 bg-emerald-500/15 text-emerald-100'
                  : 'border-slate-600 bg-slate-900 text-slate-200 hover:bg-slate-700'
              }`}
            >
              {piece.label}
            </button>
          ))}
        </div>
      </div>

      <article className="mt-4 rounded-lg border border-slate-700 bg-slate-900 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-emerald-200">Law {selected.lawNumber}</p>
            <h3 className="mt-1 text-lg font-bold text-slate-100">{selected.label}</h3>
          </div>
          <Link href={`/laws/${selected.lawNumber}`} className="rounded-md border border-slate-600 bg-slate-800 px-3 py-2 text-sm font-semibold text-slate-100 hover:bg-slate-700">
            Open Law
          </Link>
        </div>
        <p className="mt-3 text-sm leading-6 text-slate-300">{selected.objective}</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-3">
          {selected.cues.map((cue) => (
            <li key={cue} className="rounded-md border border-slate-700 bg-slate-800 p-3 text-sm leading-6 text-slate-200">
              {cue}
            </li>
          ))}
        </ul>
      </article>
    </section>
  );
}
