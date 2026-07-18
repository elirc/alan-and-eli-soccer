'use client';

import { useMemo, useState } from 'react';
import { FieldMarkings } from '@/components/field/FieldMarkings';
import { COLORS, PITCH } from '@/lib/constants';

interface FormationPlayer {
  label: string;
  x: number;
  y: number;
}

const formations: Record<string, { note: string; players: FormationPlayer[] }> = {
  '4-3-3': {
    note: 'Balanced press shape with three forwards, useful for explaining offside lines and wide pressing traps.',
    players: [
      { label: 'GK', x: 75, y: 340 },
      { label: 'LB', x: 230, y: 120 },
      { label: 'CB', x: 210, y: 270 },
      { label: 'CB', x: 210, y: 410 },
      { label: 'RB', x: 230, y: 560 },
      { label: '6', x: 390, y: 340 },
      { label: '8', x: 500, y: 220 },
      { label: '8', x: 500, y: 460 },
      { label: 'LW', x: 690, y: 130 },
      { label: '9', x: 760, y: 340 },
      { label: 'RW', x: 690, y: 550 },
    ],
  },
  '4-2-3-1': {
    note: 'Good teaching shape for rest defense, counterpressing, and finding the number 10 between lines.',
    players: [
      { label: 'GK', x: 75, y: 340 },
      { label: 'LB', x: 230, y: 120 },
      { label: 'CB', x: 210, y: 270 },
      { label: 'CB', x: 210, y: 410 },
      { label: 'RB', x: 230, y: 560 },
      { label: '6', x: 385, y: 260 },
      { label: '6', x: 385, y: 420 },
      { label: 'LW', x: 580, y: 140 },
      { label: '10', x: 610, y: 340 },
      { label: 'RW', x: 580, y: 540 },
      { label: '9', x: 780, y: 340 },
    ],
  },
  '3-5-2': {
    note: 'Useful for showing wingback responsibilities, central overloads, and two-striker timing against offside traps.',
    players: [
      { label: 'GK', x: 75, y: 340 },
      { label: 'CB', x: 220, y: 210 },
      { label: 'CB', x: 205, y: 340 },
      { label: 'CB', x: 220, y: 470 },
      { label: 'LWB', x: 420, y: 95 },
      { label: '6', x: 440, y: 280 },
      { label: '8', x: 540, y: 340 },
      { label: '6', x: 440, y: 400 },
      { label: 'RWB', x: 420, y: 585 },
      { label: '9', x: 760, y: 260 },
      { label: '9', x: 760, y: 420 },
    ],
  },
  '5-3-2': {
    note: 'Defensive tournament shape for protecting leads, closing half-spaces, and countering with two forwards.',
    players: [
      { label: 'GK', x: 75, y: 340 },
      { label: 'LWB', x: 240, y: 90 },
      { label: 'CB', x: 215, y: 220 },
      { label: 'CB', x: 205, y: 340 },
      { label: 'CB', x: 215, y: 460 },
      { label: 'RWB', x: 240, y: 590 },
      { label: '8', x: 470, y: 230 },
      { label: '6', x: 455, y: 340 },
      { label: '8', x: 470, y: 450 },
      { label: '9', x: 735, y: 270 },
      { label: '9', x: 735, y: 410 },
    ],
  },
};

export function FormationBuilder() {
  const [selectedFormation, setSelectedFormation] = useState('4-3-3');
  const active = useMemo(() => formations[selectedFormation], [selectedFormation]);

  return (
    <section className="min-w-0 rounded-xl border border-slate-700 bg-slate-800 p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-xl font-bold">Formation Board</h2>
          <p className="mt-1 text-sm text-slate-300">Switch shapes and use the pitch to discuss roles, lines, and restarts.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {Object.keys(formations).map((formation) => (
            <button
              key={formation}
              type="button"
              onClick={() => setSelectedFormation(formation)}
              className={`rounded-md border px-3 py-2 text-sm font-semibold ${
                selectedFormation === formation
                  ? 'border-sky-400 bg-sky-500/15 text-sky-100'
                  : 'border-slate-600 bg-slate-900 text-slate-200 hover:bg-slate-700'
              }`}
            >
              {formation}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 overflow-hidden rounded-xl border border-slate-700 bg-slate-900">
        <svg viewBox={PITCH.fullViewBox} className="h-auto w-full">
          <defs>
            <linearGradient id="toolsPitchGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={COLORS.pitch} />
              <stop offset="100%" stopColor={COLORS.pitchDark} />
            </linearGradient>
          </defs>
          <rect x={0} y={0} width={PITCH.fullWidth} height={PITCH.fullHeight} fill="url(#toolsPitchGradient)" />
          {Array.from({ length: 8 }).map((_, idx) => (
            <rect
              key={idx}
              x={0}
              y={idx * (PITCH.fullHeight / 8)}
              width={PITCH.fullWidth}
              height={PITCH.fullHeight / 16}
              fill={COLORS.pitchDark}
              opacity={0.12}
            />
          ))}
          <FieldMarkings mode="full" />
          {active.players.map((player, index) => (
            <g key={`${player.label}-${index}`}>
              <circle cx={player.x} cy={player.y} r={25} fill={COLORS.teamA} stroke={COLORS.pitchLines} strokeWidth={2} />
              <text x={player.x} y={player.y + 5} textAnchor="middle" fill={COLORS.pitchLines} fontSize={12} fontWeight={800}>
                {player.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <p className="mt-3 rounded-lg border border-slate-700 bg-slate-900 p-3 text-sm leading-6 text-slate-300">{active.note}</p>
    </section>
  );
}
