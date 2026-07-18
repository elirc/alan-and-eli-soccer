export interface Law {
  number: number;
  title: string;
  shortLabel: string;
  slug: string;
  summary: string;
  category: LawCategory;
  skillLevel: LawSkillLevel;
  matchMoment: string;
  refereeSignal: string;
  coachCue: string;
  worldCupConnection: string;
  relatedLawNumbers: number[];
  isImplemented: boolean;
  explanation: LawExplanation;
  scenarios: LawScenario[];
  quiz: QuizQuestion[];
}

export type LawCategory =
  | 'pitch'
  | 'ball'
  | 'people'
  | 'officials'
  | 'time'
  | 'scoring'
  | 'discipline'
  | 'restart';

export type LawSkillLevel = 'Foundation' | 'Intermediate' | 'Advanced';

export interface LawExplanation {
  ruleText: string;
  keyPoints: string[];
  exceptions: string[];
  misconceptions: Misconception[];
}

export interface LawScenario {
  title: string;
  setup: string;
  decision: string;
  why: string;
  worldCupContext: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface Misconception {
  claim: string;
  verdict: 'true' | 'false' | 'partial';
  explanation: string;
}

export interface PlayerPosition {
  id: string;
  label: string;
  x: number;
  y: number;
  team: 'A' | 'B';
}

export interface LandingPlayerData {
  id: string;
  label: string;
  lawNumber: number | null;
  href?: string;
  team: 'A' | 'B';
  position: { x: number; y: number };
  isPlaceholder: boolean;
}

export interface AnimationPhase {
  id: number;
  label: string;
  description: string;
  highlightPlayerIds: string[];
  showOffsideLine: boolean;
  showBallTravel: boolean;
  showVerdict: boolean;
}

export type OffsideVerdict = 'offside' | 'onside' | 'no-offense';

export interface OffsideScenario {
  id: string;
  title: string;
  description: string;
  verdict: OffsideVerdict;
  attackers: PlayerPosition[];
  defenders: PlayerPosition[];
  ballCarrierId: string;
  targetPlayerId: string;
  ballFrom: { x: number; y: number };
  ballTo: { x: number; y: number };
  offsideLineX: number;
  sourceType?: 'open-play' | 'goal-kick' | 'throw-in' | 'corner-kick';
  phases: AnimationPhase[];
}

export interface WorldCupHostCity {
  city: string;
  country: 'Canada' | 'Mexico' | 'United States';
  region: 'West' | 'Central' | 'East';
  venueLabel: string;
  timeZone: string;
  climateNote: string;
  tacticalTheme: string;
  fanPlanningNote: string;
}

export interface WorldCupFact {
  label: string;
  value: string;
  note: string;
}

export interface WorldCupMilestone {
  date: string;
  label: string;
  description: string;
}
