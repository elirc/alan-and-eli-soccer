'use client';

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from 'react';
import { motion } from 'framer-motion';
import { AnimationControls } from '@/components/law-page/AnimationControls';
import { ScenarioSelector } from '@/components/law-page/ScenarioSelector';
import { FieldMarkings } from '@/components/field/FieldMarkings';
import { BallPath } from '@/components/offside/BallPath';
import { OffsideLine } from '@/components/offside/OffsideLine';
import { VerdictBadge } from '@/components/offside/VerdictBadge';
import { offsideScenarios } from '@/data/scenarios/offside';
import { useAnimationStepper, UseAnimationStepperReturn } from '@/hooks/useAnimationStepper';
import { COLORS, PITCH } from '@/lib/constants';
import { OffsideScenario, PlayerPosition } from '@/types';

interface ScenarioState {
  activeScenarioId: string;
}

type ScenarioAction = { type: 'SET_SCENARIO'; id: string };

function scenarioReducer(state: ScenarioState, action: ScenarioAction): ScenarioState {
  if (action.type === 'SET_SCENARIO') {
    return { activeScenarioId: action.id };
  }
  return state;
}

const AnimationContext = createContext<UseAnimationStepperReturn | null>(null);

function useAnimationContext() {
  const ctx = useContext(AnimationContext);
  if (!ctx) {
    throw new Error('AnimationContext missing');
  }
  return ctx;
}

interface ControlsBridgeProps {
  totalPhases: number;
}

function ControlsBridge({ totalPhases }: ControlsBridgeProps) {
  const stepper = useAnimationContext();
  return (
    <AnimationControls
      currentPhase={stepper.currentPhase}
      totalPhases={totalPhases}
      isPlaying={stepper.isPlaying}
      onPlay={stepper.play}
      onPause={stepper.pause}
      onStep={stepper.step}
      onReset={stepper.reset}
    />
  );
}

interface PlayerGlyphProps {
  player: PlayerPosition;
  isHighlighted: boolean;
  isBallCarrier: boolean;
  isTarget: boolean;
}

function PlayerGlyph({ player, isHighlighted, isBallCarrier, isTarget }: PlayerGlyphProps) {
  const fill = player.team === 'A' ? COLORS.teamA : COLORS.teamB;

  return (
    <g>
      {isTarget ? (
        <motion.circle
          cx={player.x}
          cy={player.y}
          r={26}
          fill="none"
          stroke={COLORS.offsideLine}
          strokeWidth={2.5}
          animate={{ opacity: [0.3, 0.95, 0.3] }}
          transition={{ duration: 1.1, repeat: Infinity }}
        />
      ) : null}
      {isHighlighted ? (
        <motion.circle
          cx={player.x}
          cy={player.y}
          r={22}
          fill="none"
          stroke={COLORS.pitchLines}
          strokeWidth={1.5}
          animate={{ r: [22, 24, 22], opacity: [0.3, 0.9, 0.3] }}
          transition={{ duration: 1.1, repeat: Infinity }}
        />
      ) : null}
      <circle cx={player.x} cy={player.y} r={20} fill={fill} stroke={COLORS.pitchLines} strokeWidth={2} />
      <text x={player.x} y={player.y + 5} textAnchor="middle" fill={COLORS.pitchLines} fontSize={12} fontWeight={800}>
        {player.label}
      </text>
      {isBallCarrier ? (
        <circle r={5.5} cx={player.x + 14} cy={player.y - 14} fill={COLORS.ball} stroke={COLORS.ballStroke} strokeWidth={1.2} />
      ) : null}
    </g>
  );
}

export function OffsideDiagram() {
  const [scenarioState, scenarioDispatch] = useReducer(scenarioReducer, {
    activeScenarioId: offsideScenarios[0].id,
  });

  const activeScenario = useMemo<OffsideScenario>(() => {
    return offsideScenarios.find((item) => item.id === scenarioState.activeScenarioId) ?? offsideScenarios[0];
  }, [scenarioState.activeScenarioId]);

  const stepper = useAnimationStepper(activeScenario.phases.length, 2500);
  const { currentPhase, isPlaying, pause, play, reset, step } = stepper;

  useEffect(() => {
    reset();
  }, [activeScenario.id, reset]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.code === 'Space') {
        event.preventDefault();
        if (isPlaying) {
          pause();
        } else {
          play();
        }
      }

      if (event.code === 'ArrowRight') {
        step();
      }

      if (event.code === 'KeyR') {
        reset();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isPlaying, pause, play, reset, step]);

  const phase = activeScenario.phases[currentPhase];
  const playerIndex = new Map(
    [...activeScenario.attackers, ...activeScenario.defenders].map((player) => [player.id, player]),
  );
  const targetPlayer = playerIndex.get(activeScenario.targetPlayerId);

  return (
    <AnimationContext.Provider value={stepper}>
      <div className="rounded-xl border border-slate-700 bg-slate-800 p-4">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold">{activeScenario.title}</h2>
            <p className="text-sm text-slate-300">{activeScenario.description}</p>
          </div>
          <ScenarioSelector
            scenarios={offsideScenarios}
            activeScenarioId={activeScenario.id}
            onSelect={(id) => scenarioDispatch({ type: 'SET_SCENARIO', id })}
          />
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-700 bg-slate-900">
          <svg viewBox={PITCH.halfViewBox} className="h-auto w-full">
            <defs>
              <linearGradient id="halfPitchGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={COLORS.pitch} />
                <stop offset="100%" stopColor={COLORS.pitchDark} />
              </linearGradient>
            </defs>

            <rect x={0} y={0} width={PITCH.halfWidth} height={PITCH.halfHeight} fill="url(#halfPitchGradient)" />

            {Array.from({ length: 8 }).map((_, idx) => (
              <rect
                key={idx}
                x={0}
                y={idx * (PITCH.halfHeight / 8)}
                width={PITCH.halfWidth}
                height={PITCH.halfHeight / 16}
                fill={COLORS.pitchDark}
                opacity={0.12}
              />
            ))}

            <FieldMarkings mode="half" />

            {activeScenario.defenders.map((player) => (
              <PlayerGlyph
                key={player.id}
                player={player}
                isHighlighted={phase.highlightPlayerIds.includes(player.id)}
                isBallCarrier={activeScenario.ballCarrierId === player.id}
                isTarget={activeScenario.targetPlayerId === player.id}
              />
            ))}
            {activeScenario.attackers.map((player) => (
              <PlayerGlyph
                key={player.id}
                player={player}
                isHighlighted={phase.highlightPlayerIds.includes(player.id)}
                isBallCarrier={activeScenario.ballCarrierId === player.id}
                isTarget={activeScenario.targetPlayerId === player.id}
              />
            ))}

            {phase.showOffsideLine ? <OffsideLine x={activeScenario.offsideLineX} /> : null}
            {phase.showBallTravel ? <BallPath from={activeScenario.ballFrom} to={activeScenario.ballTo} /> : null}
            {phase.showVerdict && targetPlayer ? (
              <VerdictBadge x={targetPlayer.x} y={Math.max(targetPlayer.y - 56, 56)} verdict={activeScenario.verdict} />
            ) : null}
          </svg>
        </div>

        <ControlsBridge totalPhases={activeScenario.phases.length} />

        <div className="mt-3 rounded-lg border border-slate-700 bg-slate-900 p-3" aria-live="polite">
          <p className="text-sm font-semibold text-slate-100">{phase.label}</p>
          <p className="mt-1 text-sm text-slate-300">{phase.description}</p>
        </div>
      </div>
    </AnimationContext.Provider>
  );
}
