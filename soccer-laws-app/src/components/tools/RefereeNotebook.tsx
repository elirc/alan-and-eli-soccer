'use client';

import { useMemo, useState } from 'react';

export function RefereeNotebook() {
  const [cautions, setCautions] = useState(0);
  const [sendOffs, setSendOffs] = useState(0);
  const [temperature, setTemperature] = useState(45);

  const matchMessage = useMemo(() => {
    if (temperature >= 75) return 'High temperature: slow restarts, dissent, and retaliation need early management.';
    if (temperature >= 45) return 'Moderate temperature: stay close to transition fouls and player complaints.';
    return 'Calm temperature: keep standards clear and preserve flow.';
  }, [temperature]);

  return (
    <section className="rounded-xl border border-slate-700 bg-slate-800 p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold">Referee Notebook</h2>
          <p className="mt-1 text-sm text-slate-300">Track discipline and match temperature while reviewing Law 12 habits.</p>
        </div>
        <div className="rounded-lg border border-slate-600 bg-slate-900 px-4 py-2 text-sm font-semibold text-slate-100">
          {cautions} cautions / {sendOffs} send-offs
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => setCautions((value) => value + 1)}
          className="rounded-md border border-amber-400 bg-amber-500/15 px-3 py-3 text-sm font-semibold text-amber-100 hover:bg-amber-500/25"
        >
          Add Caution
        </button>
        <button
          type="button"
          onClick={() => setSendOffs((value) => value + 1)}
          className="rounded-md border border-rose-400 bg-rose-500/15 px-3 py-3 text-sm font-semibold text-rose-100 hover:bg-rose-500/25"
        >
          Add Send-Off
        </button>
      </div>

      <label className="mt-5 block text-xs font-semibold uppercase tracking-wide text-slate-400">
        Match temperature
        <input
          type="range"
          min={0}
          max={100}
          value={temperature}
          onChange={(event) => setTemperature(Number.parseInt(event.target.value, 10))}
          className="mt-3 w-full accent-sky-400"
        />
      </label>

      <p className="mt-3 rounded-lg border border-slate-700 bg-slate-900 p-3 text-sm leading-6 text-slate-300">{matchMessage}</p>

      <button
        type="button"
        onClick={() => {
          setCautions(0);
          setSendOffs(0);
          setTemperature(45);
        }}
        className="mt-4 rounded-md border border-slate-600 bg-slate-900 px-3 py-2 text-sm text-slate-100 hover:bg-slate-700"
      >
        Reset Notebook
      </button>
    </section>
  );
}
