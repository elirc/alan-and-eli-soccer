import { LandingPlayerData } from '@/types';

export const landingPlayers: LandingPlayerData[] = [
  { id: 'A-GK', label: 'The Field', lawNumber: 1, team: 'A', position: { x: 50, y: 340 }, isPlaceholder: false },
  { id: 'A-LB', label: 'The Ball', lawNumber: 2, team: 'A', position: { x: 180, y: 120 }, isPlaceholder: false },
  { id: 'A-CB1', label: 'The Players', lawNumber: 3, team: 'A', position: { x: 180, y: 270 }, isPlaceholder: false },
  { id: 'A-CB2', label: 'Equipment', lawNumber: 4, team: 'A', position: { x: 180, y: 410 }, isPlaceholder: false },
  { id: 'A-RB', label: 'The Referee', lawNumber: 5, team: 'A', position: { x: 180, y: 560 }, isPlaceholder: false },
  { id: 'A-LM', label: 'Officials', lawNumber: 6, team: 'A', position: { x: 340, y: 120 }, isPlaceholder: false },
  { id: 'A-CM1', label: 'Match Duration', lawNumber: 7, team: 'A', position: { x: 340, y: 270 }, isPlaceholder: false },
  { id: 'A-CM2', label: 'Kick-Off', lawNumber: 8, team: 'A', position: { x: 340, y: 410 }, isPlaceholder: false },
  { id: 'A-RM', label: 'In/Out of Play', lawNumber: 9, team: 'A', position: { x: 340, y: 560 }, isPlaceholder: false },
  { id: 'A-ST1', label: 'The Outcome', lawNumber: 10, team: 'A', position: { x: 460, y: 240 }, isPlaceholder: false },
  { id: 'A-ST2', label: 'Offside', lawNumber: 11, team: 'A', position: { x: 460, y: 440 }, isPlaceholder: false },

  { id: 'B-GK', label: 'Fouls', lawNumber: 12, team: 'B', position: { x: 1000, y: 340 }, isPlaceholder: false },
  { id: 'B-LB', label: 'Free Kicks', lawNumber: 13, team: 'B', position: { x: 870, y: 120 }, isPlaceholder: false },
  { id: 'B-CB1', label: 'Penalties', lawNumber: 14, team: 'B', position: { x: 870, y: 270 }, isPlaceholder: false },
  { id: 'B-CB2', label: 'Throw-Ins', lawNumber: 15, team: 'B', position: { x: 870, y: 410 }, isPlaceholder: false },
  { id: 'B-RB', label: 'Goal Kicks', lawNumber: 16, team: 'B', position: { x: 870, y: 560 }, isPlaceholder: false },
  { id: 'B-LM', label: 'Corners', lawNumber: 17, team: 'B', position: { x: 710, y: 120 }, isPlaceholder: false },
  { id: 'B-CM1', label: 'World Cup', lawNumber: null, href: '/world-cup', team: 'B', position: { x: 710, y: 270 }, isPlaceholder: false },
  { id: 'B-CM2', label: 'Match Tools', lawNumber: null, href: '/tools', team: 'B', position: { x: 710, y: 410 }, isPlaceholder: false },
  { id: 'B-RM', label: 'Group Table', lawNumber: null, href: '/world-cup', team: 'B', position: { x: 710, y: 560 }, isPlaceholder: false },
  { id: 'B-ST1', label: 'Formations', lawNumber: null, href: '/tools', team: 'B', position: { x: 590, y: 240 }, isPlaceholder: false },
  { id: 'B-ST2', label: 'Set Pieces', lawNumber: null, href: '/tools', team: 'B', position: { x: 590, y: 440 }, isPlaceholder: false },
];
