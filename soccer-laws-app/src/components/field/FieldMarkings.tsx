import { COLORS, PITCH } from '@/lib/constants';

interface FieldMarkingsProps {
  mode?: 'full' | 'half';
}

const lineStyle = {
  stroke: COLORS.pitchLines,
  strokeWidth: 2,
  fill: 'none',
};

export function FieldMarkings({ mode = 'full' }: FieldMarkingsProps) {
  if (mode === 'half') {
    return (
      <g aria-hidden="true">
        <rect x={0} y={0} width={PITCH.halfWidth} height={PITCH.halfHeight} {...lineStyle} />
        <line x1={0} y1={0} x2={0} y2={PITCH.halfHeight} {...lineStyle} />

        <rect x={360} y={138.5} width={165} height={403} {...lineStyle} />
        <rect x={470} y={248} width={55} height={184} {...lineStyle} />

        <circle cx={415} cy={340} r={3} fill={COLORS.pitchLines} />
        <path d="M 360 266.4 A 91.5 91.5 0 0 1 360 413.6" {...lineStyle} />

        <path d="M 515 0 A 10 10 0 0 1 525 10" {...lineStyle} />
        <path d="M 515 680 A 10 10 0 0 0 525 670" {...lineStyle} />

        <rect x={525} y={300} width={14} height={80} {...lineStyle} />
      </g>
    );
  }

  return (
    <g aria-hidden="true">
      <rect x={0} y={0} width={PITCH.fullWidth} height={PITCH.fullHeight} {...lineStyle} />

      <line x1={525} y1={0} x2={525} y2={680} {...lineStyle} />
      <circle cx={525} cy={340} r={91.5} {...lineStyle} />
      <circle cx={525} cy={340} r={3} fill={COLORS.pitchLines} />

      <rect x={0} y={138.5} width={165} height={403} {...lineStyle} />
      <rect x={885} y={138.5} width={165} height={403} {...lineStyle} />

      <rect x={0} y={248} width={55} height={184} {...lineStyle} />
      <rect x={995} y={248} width={55} height={184} {...lineStyle} />

      <circle cx={110} cy={340} r={3} fill={COLORS.pitchLines} />
      <circle cx={940} cy={340} r={3} fill={COLORS.pitchLines} />

      <path d="M 165 266.4 A 91.5 91.5 0 0 0 165 413.6" {...lineStyle} />
      <path d="M 885 266.4 A 91.5 91.5 0 0 1 885 413.6" {...lineStyle} />

      <path d="M 10 0 A 10 10 0 0 0 0 10" {...lineStyle} />
      <path d="M 0 670 A 10 10 0 0 0 10 680" {...lineStyle} />
      <path d="M 1040 0 A 10 10 0 0 1 1050 10" {...lineStyle} />
      <path d="M 1050 670 A 10 10 0 0 1 1040 680" {...lineStyle} />

      <rect x={-14} y={300} width={14} height={80} {...lineStyle} />
      <rect x={1050} y={300} width={14} height={80} {...lineStyle} />
    </g>
  );
}
