'use client';

import { useMemo, useState } from 'react';

interface GroupTeam {
  id: string;
  name: string;
  points: number;
  goalDifference: number;
  goalsFor: number;
}

const initialTeams: GroupTeam[] = [
  { id: 'a', name: 'Team A', points: 6, goalDifference: 3, goalsFor: 5 },
  { id: 'b', name: 'Team B', points: 4, goalDifference: 1, goalsFor: 4 },
  { id: 'c', name: 'Team C', points: 4, goalDifference: 0, goalsFor: 3 },
  { id: 'd', name: 'Team D', points: 1, goalDifference: -4, goalsFor: 1 },
];

function rankTeams(teams: GroupTeam[]) {
  return [...teams].sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    if (b.goalDifference !== a.goalDifference) return b.goalDifference - a.goalDifference;
    if (b.goalsFor !== a.goalsFor) return b.goalsFor - a.goalsFor;
    return a.name.localeCompare(b.name);
  });
}

export function GroupCalculator() {
  const [teams, setTeams] = useState<GroupTeam[]>(initialTeams);
  const rankedTeams = useMemo(() => rankTeams(teams), [teams]);

  const updateTeam = (id: string, field: keyof GroupTeam, value: string) => {
    setTeams((current) => current.map((team) => {
      if (team.id !== id) return team;
      if (field === 'name') return { ...team, name: value };
      return { ...team, [field]: Number.parseInt(value, 10) || 0 };
    }));
  };

  return (
    <section className="min-w-0 rounded-xl border border-slate-700 bg-slate-800 p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold">Group Advancement Calculator</h2>
          <p className="mt-1 text-sm text-slate-300">Edit a four-team group and see top two plus third-place watch status.</p>
        </div>
        <button
          type="button"
          onClick={() => setTeams(initialTeams)}
          className="rounded-md border border-slate-600 bg-slate-900 px-3 py-2 text-sm text-slate-100 hover:bg-slate-700"
        >
          Reset
        </button>
      </div>

      <div className="mt-4 max-w-full overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-700 text-left text-xs uppercase tracking-wide text-slate-400">
              <th className="py-2 pr-3">Team</th>
              <th className="px-3 py-2">Pts</th>
              <th className="px-3 py-2">GD</th>
              <th className="px-3 py-2">GF</th>
              <th className="px-3 py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {rankedTeams.map((team, index) => {
              const sourceTeam = teams.find((item) => item.id === team.id) ?? team;
              const status = index < 2 ? 'Advance' : index === 2 ? 'Best-third watch' : 'Eliminated risk';
              const statusClass = index < 2
                ? 'border-emerald-400 bg-emerald-500/15 text-emerald-100'
                : index === 2
                  ? 'border-amber-400 bg-amber-500/15 text-amber-100'
                  : 'border-slate-600 bg-slate-900 text-slate-300';

              return (
                <tr key={team.id} className="border-b border-slate-700/70">
                  <td className="py-3 pr-3">
                    <input
                      value={sourceTeam.name}
                      onChange={(event) => updateTeam(team.id, 'name', event.target.value)}
                      className="w-full rounded-md border border-slate-600 bg-slate-950 px-3 py-2 text-slate-100 outline-none focus:border-sky-400"
                    />
                  </td>
                  <td className="px-3 py-3">
                    <input
                      type="number"
                      value={sourceTeam.points}
                      onChange={(event) => updateTeam(team.id, 'points', event.target.value)}
                      className="w-20 rounded-md border border-slate-600 bg-slate-950 px-3 py-2 text-slate-100 outline-none focus:border-sky-400"
                    />
                  </td>
                  <td className="px-3 py-3">
                    <input
                      type="number"
                      value={sourceTeam.goalDifference}
                      onChange={(event) => updateTeam(team.id, 'goalDifference', event.target.value)}
                      className="w-20 rounded-md border border-slate-600 bg-slate-950 px-3 py-2 text-slate-100 outline-none focus:border-sky-400"
                    />
                  </td>
                  <td className="px-3 py-3">
                    <input
                      type="number"
                      value={sourceTeam.goalsFor}
                      onChange={(event) => updateTeam(team.id, 'goalsFor', event.target.value)}
                      className="w-20 rounded-md border border-slate-600 bg-slate-950 px-3 py-2 text-slate-100 outline-none focus:border-sky-400"
                    />
                  </td>
                  <td className="px-3 py-3">
                    <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${statusClass}`}>{status}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
