'use client';

import { useMemo, useState } from 'react';

type KickStatus = 'pending' | 'goal' | 'miss' | 'save';

const statusOrder: KickStatus[] = ['pending', 'goal', 'miss', 'save'];

function nextStatus(status: KickStatus) {
  const index = statusOrder.indexOf(status);
  return statusOrder[(index + 1) % statusOrder.length];
}

function statusLabel(status: KickStatus) {
  if (status === 'pending') return 'Pending';
  if (status === 'goal') return 'Goal';
  if (status === 'miss') return 'Miss';
  return 'Save';
}

function score(kicks: KickStatus[]) {
  return kicks.filter((kick) => kick === 'goal').length;
}

export function PenaltyShootoutTracker() {
  const [teamA, setTeamA] = useState('Team A');
  const [teamB, setTeamB] = useState('Team B');
  const [kicksA, setKicksA] = useState<KickStatus[]>(Array.from({ length: 5 }, () => 'pending'));
  const [kicksB, setKicksB] = useState<KickStatus[]>(Array.from({ length: 5 }, () => 'pending'));

  const scoreA = useMemo(() => score(kicksA), [kicksA]);
  const scoreB = useMemo(() => score(kicksB), [kicksB]);
  const leader = scoreA === scoreB ? 'Level' : scoreA > scoreB ? `${teamA} lead` : `${teamB} lead`;

  const updateKick = (team: 'A' | 'B', index: number) => {
    const updater = (current: KickStatus[]) => current.map((kick, kickIndex) => (kickIndex === index ? nextStatus(kick) : kick));
    if (team === 'A') {
      setKicksA(updater);
    } else {
      setKicksB(updater);
    }
  };

  const addRound = () => {
    setKicksA((current) => [...current, 'pending']);
    setKicksB((current) => [...current, 'pending']);
  };

  const reset = () => {
    setKicksA(Array.from({ length: 5 }, () => 'pending'));
    setKicksB(Array.from({ length: 5 }, () => 'pending'));
  };

  const rounds = Math.max(kicksA.length, kicksB.length);

  return (
    <section className="min-w-0 rounded-xl border border-slate-700 bg-slate-800 p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold">Penalty Shootout Tracker</h2>
          <p className="mt-1 text-sm text-slate-300">Tap each kick to cycle pending, goal, miss, and save.</p>
        </div>
        <div className="rounded-lg border border-slate-600 bg-slate-900 px-4 py-2 text-sm font-semibold text-slate-100">
          {scoreA} - {scoreB} / {leader}
        </div>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <label className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          First team
          <input
            value={teamA}
            onChange={(event) => setTeamA(event.target.value)}
            className="mt-1 w-full rounded-md border border-slate-600 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400"
          />
        </label>
        <label className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          Second team
          <input
            value={teamB}
            onChange={(event) => setTeamB(event.target.value)}
            className="mt-1 w-full rounded-md border border-slate-600 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400"
          />
        </label>
      </div>

      <div className="mt-4 max-w-full overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-700 text-left text-xs uppercase tracking-wide text-slate-400">
              <th className="py-2 pr-3">Team</th>
              {Array.from({ length: rounds }).map((_, index) => (
                <th key={index} className="px-2 py-2">Kick {index + 1}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              { label: teamA, kicks: kicksA, team: 'A' as const },
              { label: teamB, kicks: kicksB, team: 'B' as const },
            ].map((row) => (
              <tr key={row.team} className="border-b border-slate-700/70">
                <th className="py-3 pr-3 text-left font-semibold text-slate-100">{row.label}</th>
                {row.kicks.map((kick, index) => (
                  <td key={index} className="px-2 py-3">
                    <button
                      type="button"
                      onClick={() => updateKick(row.team, index)}
                      className={`w-full rounded-md border px-2 py-2 text-xs font-semibold ${
                        kick === 'goal'
                          ? 'border-emerald-400 bg-emerald-500/15 text-emerald-100'
                          : kick === 'miss'
                            ? 'border-amber-400 bg-amber-500/15 text-amber-100'
                            : kick === 'save'
                              ? 'border-sky-400 bg-sky-500/15 text-sky-100'
                              : 'border-slate-600 bg-slate-900 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {statusLabel(kick)}
                    </button>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={addRound} className="rounded-md border border-slate-600 bg-slate-900 px-3 py-2 text-sm text-slate-100 hover:bg-slate-700">
          Add Sudden Death Round
        </button>
        <button type="button" onClick={reset} className="rounded-md border border-slate-600 bg-slate-900 px-3 py-2 text-sm text-slate-100 hover:bg-slate-700">
          Reset
        </button>
      </div>
    </section>
  );
}
