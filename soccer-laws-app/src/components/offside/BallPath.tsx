'use client';

import { motion } from 'framer-motion';
import { COLORS } from '@/lib/constants';

interface Point {
  x: number;
  y: number;
}

interface BallPathProps {
  from: Point;
  to: Point;
}

export function BallPath({ from, to }: BallPathProps) {
  const controlX = (from.x + to.x) / 2;
  const controlY = Math.min(from.y, to.y) - 45;
  const d = `M ${from.x} ${from.y} Q ${controlX} ${controlY} ${to.x} ${to.y}`;

  return (
    <g>
      <motion.path
        d={d}
        fill="none"
        stroke={COLORS.ball}
        strokeWidth={2.5}
        strokeDasharray="5 5"
        opacity={0.9}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.1, ease: 'easeInOut' }}
      />
      <motion.circle
        r={7}
        fill={COLORS.ball}
        stroke={COLORS.ballStroke}
        strokeWidth={1.4}
        initial={{ cx: from.x, cy: from.y }}
        animate={{ cx: to.x, cy: to.y }}
        transition={{ duration: 1.1, ease: 'easeInOut' }}
      />
    </g>
  );
}
