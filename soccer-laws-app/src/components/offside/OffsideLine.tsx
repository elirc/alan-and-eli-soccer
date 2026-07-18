'use client';

import { motion } from 'framer-motion';
import { COLORS, PITCH } from '@/lib/constants';

interface OffsideLineProps {
  x: number;
}

export function OffsideLine({ x }: OffsideLineProps) {
  return (
    <g>
      <motion.line
        x1={x}
        y1={0}
        x2={x}
        y2={PITCH.halfHeight}
        stroke={COLORS.offsideLine}
        strokeWidth={3}
        strokeDasharray="8 6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      />
      <text x={x + 6} y={22} fontSize={12} fill={COLORS.offsideLine} fontWeight={700}>
        Offside Line
      </text>
    </g>
  );
}
