'use client';

import { useMemo, useState } from 'react';
import { FieldMarkings } from '@/components/field/FieldMarkings';
import { PlayerButton } from '@/components/field/PlayerButton';
import { laws } from '@/data/laws';
import { landingPlayers } from '@/data/formations';
import { COLORS, PITCH } from '@/lib/constants';

export function PitchSVG() {
  const [notice, setNotice] = useState<string | null>(null);

  const implementedMap = useMemo(() => {
    const map = new Map<number, boolean>();
    for (const law of laws) {
      map.set(law.number, law.isImplemented);
    }
    return map;
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-6xl">
      <svg viewBox={PITCH.fullViewBox} className="h-auto w-full overflow-visible rounded-2xl border border-slate-700 shadow-[0_10px_40px_rgba(0,0,0,0.35)]">
        <defs>
          <linearGradient id="pitchGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={COLORS.pitch} />
            <stop offset="100%" stopColor={COLORS.pitchDark} />
          </linearGradient>
        </defs>

        <rect x={0} y={0} width={PITCH.fullWidth} height={PITCH.fullHeight} fill="url(#pitchGradient)" rx={14} />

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

        {landingPlayers.map((player) => (
          <PlayerButton
            key={player.id}
            player={player}
            isImplemented={Boolean(player.href || (player.lawNumber && implementedMap.get(player.lawNumber)))}
            onComingSoon={() => {
              setNotice("Coming Soon - This law hasn't been built yet.");
              window.setTimeout(() => setNotice(null), 2000);
            }}
          />
        ))}
      </svg>

      {notice ? (
        <div className="pointer-events-none absolute left-1/2 top-3 -translate-x-1/2 rounded-full border border-slate-500 bg-slate-900/90 px-4 py-2 text-xs text-slate-100 shadow-lg sm:text-sm">
          {notice}
        </div>
      ) : null}
    </div>
  );
}
