'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { COLORS } from '@/lib/constants';
import { LandingPlayerData } from '@/types';

interface PlayerButtonProps {
  player: LandingPlayerData;
  isImplemented: boolean;
  onComingSoon: (label: string) => void;
}

export function PlayerButton({ player, isImplemented, onComingSoon }: PlayerButtonProps) {
  const router = useRouter();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const update = () => setIsMobile(window.innerWidth < 640);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const mainLabel = useMemo(() => {
    if (isMobile && player.lawNumber) {
      return `L${player.lawNumber}`;
    }
    return player.label;
  }, [isMobile, player.label, player.lawNumber]);

  const fill = player.isPlaceholder
    ? COLORS.placeholder
    : player.team === 'A'
      ? COLORS.teamA
      : COLORS.teamB;

  const interactive = isImplemented && !player.isPlaceholder && (player.lawNumber !== null || Boolean(player.href));

  const activate = () => {
    if (player.href) {
      router.push(player.href);
      return;
    }

    if (interactive && player.lawNumber !== null) {
      router.push(`/laws/${player.lawNumber}`);
      return;
    }
    onComingSoon(player.label);
  };

  const subtitle = player.lawNumber !== null ? `Law ${player.lawNumber}` : 'Feature';
  const x = player.position.x;
  const y = player.position.y;

  return (
    <g
      onClick={activate}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          activate();
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={
        player.href
          ? `${player.label}, feature`
          : player.lawNumber
          ? `${player.label}, Law ${player.lawNumber}${interactive ? '' : ', coming soon'}`
          : `${player.label}, coming soon`
      }
      style={{ cursor: interactive ? 'pointer' : 'default' }}
    >
      <motion.circle
        cx={x}
        cy={y}
        r={28}
        fill={fill}
        stroke={COLORS.pitchLines}
        strokeWidth={player.isPlaceholder ? 1 : 2}
        strokeDasharray={player.isPlaceholder ? '5 4' : undefined}
        whileHover={{
          r: 32,
          filter: 'drop-shadow(0 0 7px rgba(248,250,252,0.85))',
        }}
        transition={{ duration: 0.2 }}
      />
      <text x={x} y={y + 46} fill={COLORS.pitchLines} textAnchor="middle" fontSize={11} fontWeight={700}>
        {mainLabel}
      </text>
      <text x={x} y={y + 60} fill={COLORS.textMuted} textAnchor="middle" fontSize={9}>
        {subtitle}
      </text>
      <circle
        cx={x}
        cy={y}
        r={36}
        fill="transparent"
        aria-hidden="true"
      />
    </g>
  );
}
