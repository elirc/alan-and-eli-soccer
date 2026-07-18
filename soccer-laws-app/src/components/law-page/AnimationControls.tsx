'use client';

interface AnimationControlsProps {
  currentPhase: number;
  totalPhases: number;
  isPlaying: boolean;
  onPlay: () => void;
  onPause: () => void;
  onStep: () => void;
  onReset: () => void;
}

export function AnimationControls({
  currentPhase,
  totalPhases,
  isPlaying,
  onPlay,
  onPause,
  onStep,
  onReset,
}: AnimationControlsProps) {
  return (
    <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 p-3">
      <button
        type="button"
        className="rounded-md border border-slate-600 bg-slate-800 px-3 py-1.5 text-sm text-slate-100 hover:bg-slate-700"
        onClick={isPlaying ? onPause : onPlay}
      >
        {isPlaying ? 'Pause' : 'Play'}
      </button>
      <button
        type="button"
        className="rounded-md border border-slate-600 bg-slate-800 px-3 py-1.5 text-sm text-slate-100 hover:bg-slate-700"
        onClick={onStep}
      >
        Step
      </button>
      <button
        type="button"
        className="rounded-md border border-slate-600 bg-slate-800 px-3 py-1.5 text-sm text-slate-100 hover:bg-slate-700"
        onClick={onReset}
      >
        Reset
      </button>
      <span className="ml-auto text-xs text-slate-300 sm:text-sm">
        Step {currentPhase + 1} of {totalPhases}
      </span>
    </div>
  );
}
