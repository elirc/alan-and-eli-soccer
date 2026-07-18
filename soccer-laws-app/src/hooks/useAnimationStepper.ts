'use client';

import { useCallback, useEffect, useMemo, useReducer } from 'react';

interface AnimationState {
  currentPhase: number;
  isPlaying: boolean;
}

type Action =
  | { type: 'PLAY'; max: number }
  | { type: 'PAUSE' }
  | { type: 'STEP'; max: number }
  | { type: 'RESET' }
  | { type: 'SET_PHASE'; phase: number; max: number };

function reducer(state: AnimationState, action: Action): AnimationState {
  switch (action.type) {
    case 'PLAY':
      if (state.currentPhase >= action.max - 1) {
        return { ...state, isPlaying: false };
      }
      return { ...state, isPlaying: true };
    case 'PAUSE':
      return { ...state, isPlaying: false };
    case 'STEP': {
      const next = Math.min(state.currentPhase + 1, action.max - 1);
      const shouldContinue = next < action.max - 1 && state.isPlaying;
      return { currentPhase: next, isPlaying: shouldContinue };
    }
    case 'RESET':
      return { currentPhase: 0, isPlaying: false };
    case 'SET_PHASE':
      return {
        currentPhase: Math.max(0, Math.min(action.phase, action.max - 1)),
        isPlaying: false,
      };
    default:
      return state;
  }
}

export interface UseAnimationStepperReturn {
  currentPhase: number;
  isPlaying: boolean;
  play: () => void;
  pause: () => void;
  step: () => void;
  reset: () => void;
  setPhase: (n: number) => void;
}

export function useAnimationStepper(maxPhases: number, intervalMs = 2500): UseAnimationStepperReturn {
  const [state, dispatch] = useReducer(reducer, {
    currentPhase: 0,
    isPlaying: false,
  });

  useEffect(() => {
    if (!state.isPlaying) return;
    if (state.currentPhase >= maxPhases - 1) {
      dispatch({ type: 'PAUSE' });
      return;
    }

    const id = window.setInterval(() => {
      dispatch({ type: 'STEP', max: maxPhases });
    }, intervalMs);

    return () => window.clearInterval(id);
  }, [state.isPlaying, state.currentPhase, maxPhases, intervalMs]);

  const play = useCallback(() => dispatch({ type: 'PLAY', max: maxPhases }), [maxPhases]);
  const pause = useCallback(() => dispatch({ type: 'PAUSE' }), []);
  const step = useCallback(() => dispatch({ type: 'STEP', max: maxPhases }), [maxPhases]);
  const reset = useCallback(() => dispatch({ type: 'RESET' }), []);
  const setPhase = useCallback((n: number) => dispatch({ type: 'SET_PHASE', phase: n, max: maxPhases }), [maxPhases]);

  return useMemo(
    () => ({
      currentPhase: state.currentPhase,
      isPlaying: state.isPlaying,
      play,
      pause,
      step,
      reset,
      setPhase,
    }),
    [state.currentPhase, state.isPlaying, play, pause, step, reset, setPhase],
  );
}
