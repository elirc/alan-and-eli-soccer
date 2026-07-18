'use client';

import { motion } from 'framer-motion';
import { COLORS } from '@/lib/constants';
import { OffsideVerdict } from '@/types';

interface VerdictBadgeProps {
  x: number;
  y: number;
  verdict: OffsideVerdict;
}

const verdictLabel: Record<OffsideVerdict, string> = {
  offside: 'OFFSIDE',
  onside: 'ONSIDE',
  'no-offense': 'NO OFFENSE',
};

const verdictColor: Record<OffsideVerdict, string> = {
  offside: COLORS.offside,
  onside: COLORS.onside,
  'no-offense': COLORS.onside,
};

export function VerdictBadge({ x, y, verdict }: VerdictBadgeProps) {
  const icon = verdict === 'offside' ? 'X' : 'OK';

  return (
    <g>
      <motion.circle
        cx={x}
        cy={y}
        initial={{ r: 0, opacity: 0 }}
        animate={{ r: 28, opacity: 0.95 }}
        transition={{ type: 'spring', stiffness: 240, damping: 18 }}
        fill={verdictColor[verdict]}
      />
      <motion.text
        x={x}
        y={y - 4}
        textAnchor="middle"
        fill="#ffffff"
        fontWeight={800}
        fontSize={13}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.08, duration: 0.2 }}
      >
        {icon}
      </motion.text>
      <motion.text
        x={x}
        y={y + 13}
        textAnchor="middle"
        fill="#ffffff"
        fontWeight={700}
        fontSize={8.5}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.2 }}
      >
        {verdictLabel[verdict]}
      </motion.text>
    </g>
  );
}
