import { Law } from '@/types';

export const laws: Law[] = [
  {
    number: 1,
    title: 'The Field of Play',
    shortLabel: 'The Field',
    slug: 'field-of-play',
    summary: 'Dimensions, markings, goal areas, corner areas, and surface requirements.',
    category: 'pitch',
    skillLevel: 'Foundation',
    matchMoment: 'Pre-match inspection and any time weather or field conditions change.',
    refereeSignal: 'Point to the affected field area and delay the restart until it is safe.',
    coachCue: 'Scan the field before warmups: surface, goal anchors, corner flags, and markings.',
    worldCupConnection: 'World Cup venues are inspected repeatedly because field quality affects speed of play, player safety, and broadcast consistency.',
    relatedLawNumbers: [2, 5, 9, 17],
    isImplemented: true,
    explanation: {
      ruleText:
        'The field must be safe, correctly marked, rectangular, and equipped with goals, flags, boundary lines, goal areas, penalty areas, and a halfway line.',
      keyPoints: [
        'Boundary lines are part of the area they enclose.',
        'A ball on the touchline or goal line is still in play until it wholly crosses the line.',
        'The goal area and penalty area control where several restarts may be taken.',
        'Unsafe goals, missing flags, or unreadable lines can delay or prevent play.',
      ],
      exceptions: [
        'Competition rules can set exact field dimensions within the permitted range.',
        'Artificial surfaces may be allowed if the competition approves them.',
        'Temporary repairs are acceptable only when the referee judges the field safe.',
      ],
      misconceptions: [
        {
          claim: 'A ball touching the line is out.',
          verdict: 'false',
          explanation: 'The whole ball must fully cross the whole line before it is out of play.',
        },
        {
          claim: 'The penalty area line counts as part of the penalty area.',
          verdict: 'true',
          explanation: 'Boundary lines belong to the areas they define.',
        },
        {
          claim: 'Only referees need to care about field markings.',
          verdict: 'false',
          explanation: 'Players and coaches use markings to judge restarts, offside shape, and defensive spacing.',
        },
      ],
    },
    scenarios: [
      {
        title: 'Painted line problem',
        setup: 'Heavy rain makes one touchline hard to see during warmups.',
        decision: 'Delay kickoff until the line can be made clear enough for safe, fair play.',
        why: 'The referee team must be able to judge whether the ball leaves the field.',
        worldCupContext: 'Elite events use backup crews and field managers so a small field issue does not become a match-control issue.',
      },
    ],
    quiz: [
      {
        question: 'When is the ball out of play over a boundary line?',
        options: ['When most of it crosses the line', 'When the whole ball wholly crosses the line', 'When a player stops chasing it'],
        answerIndex: 1,
        explanation: 'The law uses the whole ball and the whole line. A sliver on the line means the ball remains in play.',
      },
    ],
  },
  {
    number: 2,
    title: 'The Ball',
    shortLabel: 'The Ball',
    slug: 'the-ball',
    summary: 'Ball size, pressure, replacement, and what happens if it becomes defective.',
    category: 'ball',
    skillLevel: 'Foundation',
    matchMoment: 'Before kickoff, after a hard collision, or whenever the ball loses shape or pressure.',
    refereeSignal: 'Stop play if needed, hold the ball, and restart according to where and how play stopped.',
    coachCue: 'Have match balls checked early so restarts are not slowed by avoidable equipment issues.',
    worldCupConnection: 'Major tournaments use approved balls with consistent pressure because flight, grip, and speed influence tactics.',
    relatedLawNumbers: [1, 5, 8, 9],
    isImplemented: true,
    explanation: {
      ruleText:
        'The ball must meet competition specifications for size, weight, pressure, and material, and a defective ball must be replaced before play continues.',
      keyPoints: [
        'The referee has final authority over whether the ball is suitable.',
        'If the ball becomes defective during play, the restart depends on when the defect is noticed.',
        'A goal cannot be awarded if the ball becomes defective before crossing the goal line.',
        'Extra balls should not interfere with active play.',
      ],
      exceptions: [
        'Youth competitions can use different ball sizes.',
        'Competition rules decide how many replacement balls are available.',
        'If the ball defects during a penalty kick before touching anyone or the goal, the kick is retaken.',
      ],
      misconceptions: [
        {
          claim: 'Players can demand a new ball whenever they dislike the current one.',
          verdict: 'false',
          explanation: 'The referee decides whether the ball is defective or unsuitable.',
        },
        {
          claim: 'A flat ball changes the restart.',
          verdict: 'partial',
          explanation: 'It can, but the correct restart depends on when the ball became defective and what was happening.',
        },
        {
          claim: 'Match balls are part of match control.',
          verdict: 'true',
          explanation: 'Fast replacements, consistent pressure, and no extra balls on the field help preserve tempo and fairness.',
        },
      ],
    },
    scenarios: [
      {
        title: 'Defective shot',
        setup: 'A shot is taken, the ball bursts in flight, and the damaged ball rolls into the goal.',
        decision: 'Do not award the goal. Replace the ball and restart correctly.',
        why: 'The ball became defective before it crossed the line, so the apparent goal is invalid.',
        worldCupContext: 'Ball attendants and fourth officials help elite matches restart quickly after rare equipment failures.',
      },
    ],
    quiz: [
      {
        question: 'Who decides whether a match ball is acceptable?',
        options: ['The home captain', 'The referee', 'The team that supplied it'],
        answerIndex: 1,
        explanation: 'The referee has match authority over the ball and replacement procedure.',
      },
    ],
  },
  {
    number: 3,
    title: 'The Players',
    shortLabel: 'The Players',
    slug: 'the-players',
    summary: 'Team size, substitutes, substitution procedure, and extra persons on the field.',
    category: 'people',
    skillLevel: 'Intermediate',
    matchMoment: 'Before kickoff, at every substitution, and whenever an extra person enters the field.',
    refereeSignal: 'Hold the restart, manage the halfway-line substitution, and record the change.',
    coachCue: 'Substitutes should be ready before the window opens; a slow change can waste momentum.',
    worldCupConnection: 'Expanded tournament squads and substitution windows make bench management a tactical feature at major tournaments.',
    relatedLawNumbers: [4, 5, 6, 7],
    isImplemented: true,
    explanation: {
      ruleText:
        'A match is played by two teams with an allowed number of players, named substitutes, and a defined substitution process controlled by the referee team.',
      keyPoints: [
        'A match cannot continue if a team has too few players under the competition rules.',
        'Substitutes become players only after the correct procedure is completed.',
        'An extra person on the field can affect whether a goal is allowed.',
        'The captain has responsibilities but no special power to overrule the referee.',
      ],
      exceptions: [
        'Competition rules define substitution limits and concussion protocols.',
        'Some youth or friendly competitions allow return substitutions.',
        'A player who leaves for equipment or injury may need permission to re-enter.',
      ],
      misconceptions: [
        {
          claim: 'A substitute can enter as soon as a teammate starts walking off.',
          verdict: 'false',
          explanation: 'The correct substitution procedure must be completed, usually at halfway with referee permission.',
        },
        {
          claim: 'An extra person always cancels a goal.',
          verdict: 'partial',
          explanation: 'The decision depends on who the person is, whether they interfered, and which team benefits.',
        },
        {
          claim: 'The captain can demand explanations.',
          verdict: 'partial',
          explanation: 'The captain may communicate respectfully, but decisions remain with the referee.',
        },
      ],
    },
    scenarios: [
      {
        title: 'Too eager substitute',
        setup: 'A substitute enters before the player leaving has reached the touchline and immediately blocks a pass.',
        decision: 'Stop play, handle the misconduct, and restart according to the interference.',
        why: 'The substitute entered without permission and affected active play.',
        worldCupContext: 'Fourth officials at top tournaments control substitution mechanics to prevent exactly this kind of confusion.',
      },
    ],
    quiz: [
      {
        question: 'When does a substitute become a player?',
        options: ['When the coach calls their name', 'When they complete the substitution procedure', 'When they touch the ball'],
        answerIndex: 1,
        explanation: 'The formal procedure matters because it defines who is legally participating.',
      },
    ],
  },
  {
    number: 4,
    title: "The Players' Equipment",
    shortLabel: 'Equipment',
    slug: 'equipment',
    summary: 'Required equipment, dangerous items, colors, jewelry, and goalkeeper distinction.',
    category: 'people',
    skillLevel: 'Foundation',
    matchMoment: 'Before kickoff, substitutions, after injuries, and when a player changes gear.',
    refereeSignal: 'Ask the player to leave or correct the problem before returning with permission.',
    coachCue: 'Check shin guards, jewelry, socks, and keeper colors before the referee inspection.',
    worldCupConnection: 'At major tournaments, kit contrast and equipment compliance support player safety, officiating clarity, and TV visibility.',
    relatedLawNumbers: [3, 5, 12],
    isImplemented: true,
    explanation: {
      ruleText:
        'Players must wear the required safe equipment, avoid dangerous items, and use colors that distinguish the teams, goalkeepers, and officials.',
      keyPoints: [
        'Shin guards are required and must be covered by socks.',
        'Jewelry must be removed, not taped over as a workaround.',
        'Goalkeepers need colors that distinguish them from other players and officials.',
        'Unsafe equipment must be corrected before the player participates.',
      ],
      exceptions: [
        'Protective equipment may be allowed if it is safe and not dangerous to others.',
        'A player who accidentally loses footwear may continue briefly until the next stoppage.',
        'Competition rules can set kit and undershirt color requirements.',
      ],
      misconceptions: [
        {
          claim: 'Tape over earrings is enough.',
          verdict: 'false',
          explanation: 'Jewelry is not made safe just by covering it.',
        },
        {
          claim: 'A goalkeeper can wear the same color as teammates.',
          verdict: 'false',
          explanation: 'The goalkeeper must be clearly distinguishable.',
        },
        {
          claim: 'Equipment checks are a safety tool, not a paperwork chore.',
          verdict: 'true',
          explanation: 'Bad equipment can injure players and create avoidable disputes.',
        },
      ],
    },
    scenarios: [
      {
        title: 'Keeper color clash',
        setup: 'Both goalkeepers arrive wearing shirts close to the referee crew color.',
        decision: 'Require a change where practical so the keepers and officials are distinguishable.',
        why: 'Color distinction helps everyone identify handling privileges and officiating positions.',
        worldCupContext: 'Tournament operations pre-approve kit choices to reduce visual clashes before teams reach the field.',
      },
    ],
    quiz: [
      {
        question: 'Which item must be removed rather than taped over?',
        options: ['Jewelry', 'Shin guards', 'Team socks'],
        answerIndex: 0,
        explanation: 'Jewelry is not permitted because it can endanger the wearer or opponents.',
      },
    ],
  },
  {
    number: 5,
    title: 'The Referee',
    shortLabel: 'The Referee',
    slug: 'the-referee',
    summary: 'Authority, advantage, disciplinary action, injury management, and match decisions.',
    category: 'officials',
    skillLevel: 'Advanced',
    matchMoment: 'Every phase of play, especially advantage decisions and player-safety incidents.',
    refereeSignal: 'Use the whistle, hand signals, cards, and calm presence to communicate decisions.',
    coachCue: 'Teach players to play through advantage signals and stop only for the whistle or obvious safety needs.',
    worldCupConnection: 'World Cup referees must combine law knowledge with communication, fitness, and emotional control under global scrutiny.',
    relatedLawNumbers: [6, 12, 13, 14],
    isImplemented: true,
    explanation: {
      ruleText:
        'The referee enforces the Laws, controls the match, protects player safety, manages discipline, applies advantage, and has final decision-making authority.',
      keyPoints: [
        'The referee can allow play to continue when advantage benefits the fouled team.',
        'Decisions may be changed before play restarts if the referee realizes a mistake or receives valid advice.',
        'Player safety can override flow and spectacle.',
        'Cards communicate formal discipline, but presence and preventive talk matter too.',
      ],
      exceptions: [
        'VAR can recommend reviews only for defined match-changing categories where VAR is used.',
        'Assistant referees and other officials advise, but the referee makes final decisions.',
        'A match can be abandoned for safety, weather, outside interference, or other serious issues.',
      ],
      misconceptions: [
        {
          claim: 'Advantage means the foul disappears.',
          verdict: 'false',
          explanation: 'The referee can still discipline misconduct at the next stoppage.',
        },
        {
          claim: 'The referee can change a decision after restart.',
          verdict: 'false',
          explanation: 'Most decisions cannot be changed once play has restarted.',
        },
        {
          claim: 'Good refereeing is only about knowing rules.',
          verdict: 'partial',
          explanation: 'Law knowledge matters, but positioning, communication, empathy, and courage are just as important.',
        },
      ],
    },
    scenarios: [
      {
        title: 'Delayed caution',
        setup: 'A defender commits a reckless tackle, but the attacking team keeps a promising attack.',
        decision: 'Signal advantage, then caution the defender at the next stoppage.',
        why: 'Advantage can preserve the attack without ignoring misconduct.',
        worldCupContext: 'At elite speed, referees must sell advantage clearly so players understand why play continues.',
      },
    ],
    quiz: [
      {
        question: 'Can misconduct still be punished after advantage is applied?',
        options: ['Yes, usually at the next stoppage', 'No, advantage cancels it', 'Only if the coach asks'],
        answerIndex: 0,
        explanation: 'Advantage affects whether play stops immediately; it does not erase misconduct.',
      },
    ],
  },
  {
    number: 6,
    title: 'The Other Match Officials',
    shortLabel: 'Officials',
    slug: 'officials',
    summary: 'Assistant referees, fourth officials, additional assistants, reserve officials, and VAR roles.',
    category: 'officials',
    skillLevel: 'Intermediate',
    matchMoment: 'Offside decisions, substitutions, technical-area management, and VAR-supported reviews.',
    refereeSignal: 'Use flag, comms, board, and review signals according to the official role.',
    coachCue: 'Respect the officiating crew as a team; assistant input often explains delayed flags and reviews.',
    worldCupConnection: 'Major tournaments use specialized referee teams, VAR crews, and communication protocols for consistency.',
    relatedLawNumbers: [3, 5, 11, 12],
    isImplemented: true,
    explanation: {
      ruleText:
        'Other match officials assist the referee with boundary decisions, offside, substitutions, misconduct information, technical areas, and video review where used.',
      keyPoints: [
        'Assistant referees help judge offside, ball out of play, and some fouls near them.',
        'The fourth official manages substitutions, technical areas, and administrative support.',
        'VAR checks defined categories where the competition uses video review.',
        'The referee remains the final decision-maker.',
      ],
      exceptions: [
        'Not every competition uses VAR or the same number of officials.',
        'Assistant referee flags can be delayed on close attacking decisions where VAR exists.',
        'Communication systems vary by level of play.',
      ],
      misconceptions: [
        {
          claim: 'VAR reviews every mistake.',
          verdict: 'false',
          explanation: 'VAR is limited to specific match-changing categories.',
        },
        {
          claim: 'Assistant referees make final offside decisions.',
          verdict: 'partial',
          explanation: 'They provide expert input, but the referee owns the final decision.',
        },
        {
          claim: 'Delayed flags are random.',
          verdict: 'false',
          explanation: 'At VAR levels, delayed flags can preserve an attacking phase until a check is possible.',
        },
      ],
    },
    scenarios: [
      {
        title: 'Delayed offside flag',
        setup: 'A close offside decision occurs during a clear attack, and the assistant waits before flagging.',
        decision: 'Allow the phase to finish, then raise the flag if needed.',
        why: 'At VAR levels, delaying protects against incorrectly stopping a legal goal-scoring chance.',
        worldCupContext: 'World Cup viewers often see delayed flags because VAR can verify close factual decisions after the phase.',
      },
    ],
    quiz: [
      {
        question: 'Who has final authority after advice from other officials?',
        options: ['The fourth official', 'The referee', 'The nearest assistant referee'],
        answerIndex: 1,
        explanation: 'Other officials advise and specialize, but the referee controls final match decisions.',
      },
    ],
  },
  {
    number: 7,
    title: 'The Duration of the Match',
    shortLabel: 'Match Duration',
    slug: 'duration',
    summary: 'Halves, halftime, allowance for time lost, extra time, and abandoned matches.',
    category: 'time',
    skillLevel: 'Foundation',
    matchMoment: 'End of each half, injuries, substitutions, VAR checks, goal celebrations, and delays.',
    refereeSignal: 'Indicate added time through the fourth official and manage the final whistle cleanly.',
    coachCue: 'Treat added time as real tactical time; concentration often drops when players expect the whistle.',
    worldCupConnection: 'Recent major tournaments have emphasized fuller accounting for lost time, changing late-game strategy.',
    relatedLawNumbers: [3, 5, 8, 10],
    isImplemented: true,
    explanation: {
      ruleText:
        'A match is played in timed periods with halftime, and the referee accounts for time lost through delays, injuries, substitutions, discipline, checks, and celebrations.',
      keyPoints: [
        'The referee decides the final amount of time played.',
        'The displayed added time is a minimum, not an exact promise.',
        'Penalty kicks must be completed even if time has expired.',
        'Extra time is used only when competition rules require a winner.',
      ],
      exceptions: [
        'Youth and local competitions can use shorter periods.',
        'Abandoned matches are handled by competition rules.',
        'Cooling or drinks breaks may be authorized in some conditions.',
      ],
      misconceptions: [
        {
          claim: 'The game must end exactly when added time expires.',
          verdict: 'false',
          explanation: 'Displayed added time is the minimum additional time.',
        },
        {
          claim: 'A penalty can be taken after time expires.',
          verdict: 'true',
          explanation: 'Time is extended for a penalty kick to be completed.',
        },
        {
          claim: 'Substitutions are the only reason for added time.',
          verdict: 'false',
          explanation: 'Injuries, celebrations, VAR checks, discipline, and other delays also count.',
        },
      ],
    },
    scenarios: [
      {
        title: 'Minimum added time',
        setup: 'The board shows five minutes, then an injury takes another minute during added time.',
        decision: 'Play beyond the five minutes if needed.',
        why: 'The board communicates the minimum, and additional delays can be added.',
        worldCupContext: 'Long added-time periods can reshape World Cup group standings, so teams need late-game discipline.',
      },
    ],
    quiz: [
      {
        question: 'What does displayed added time represent?',
        options: ['A minimum', 'An exact cutoff', 'A suggestion from the home team'],
        answerIndex: 0,
        explanation: 'The referee may play longer if more time is lost during the added period.',
      },
    ],
  },
  {
    number: 8,
    title: 'The Start and Restart of Play',
    shortLabel: 'Kick-Off',
    slug: 'kick-off',
    summary: 'Kickoff, dropped ball, and restart procedures after a stoppage.',
    category: 'restart',
    skillLevel: 'Foundation',
    matchMoment: 'Kickoff, after goals, after referee stoppages, and after some unusual interruptions.',
    refereeSignal: 'Whistle for kickoff when required and clearly manage dropped-ball distance.',
    coachCue: 'Design kickoff and dropped-ball habits so players know who presses and who protects space.',
    worldCupConnection: 'Kickoff routines and dropped-ball restarts can become scripted tactical moments in tournament play.',
    relatedLawNumbers: [2, 5, 7, 9],
    isImplemented: true,
    explanation: {
      ruleText:
        'Play starts and restarts with kickoff or a dropped ball depending on why play stopped and which team last touched or controlled the ball.',
      keyPoints: [
        'The ball is in play at kickoff once it is kicked and clearly moves.',
        'Opponents must be the required distance away until kickoff is taken.',
        'A dropped ball often returns possession to the team that last had it in a defined place.',
        'A goal can be scored directly from kickoff against the opponents.',
      ],
      exceptions: [
        'Dropped-ball location changes if play stopped inside the penalty area.',
        'The referee may stop play for outside interference and restart with a dropped ball.',
        'Competition procedures decide coin toss and kickoff choice details.',
      ],
      misconceptions: [
        {
          claim: 'Kickoff must move forward.',
          verdict: 'false',
          explanation: 'Modern procedure only requires the ball to be kicked and clearly move.',
        },
        {
          claim: 'Every dropped ball is contested.',
          verdict: 'false',
          explanation: 'Current dropped-ball procedure usually gives the ball to one player with opponents four meters away.',
        },
        {
          claim: 'A kickoff can score directly.',
          verdict: 'true',
          explanation: 'A direct goal from kickoff against the opponents is valid.',
        },
      ],
    },
    scenarios: [
      {
        title: 'Referee blocks a pass',
        setup: 'The ball hits the referee and creates a promising attack for the other team.',
        decision: 'Stop play and restart with a dropped ball.',
        why: 'A referee touch that changes possession or starts a promising attack requires intervention.',
        worldCupContext: 'Referee positioning is heavily analyzed because even a neutral touch can change a high-stakes attack.',
      },
    ],
    quiz: [
      {
        question: 'When is the ball in play from kickoff?',
        options: ['After the second touch', 'When it is kicked and clearly moves', 'Only after it enters the opponents half'],
        answerIndex: 1,
        explanation: 'The old forward-only habit is gone; clear movement is the key.',
      },
    ],
  },
  {
    number: 9,
    title: 'The Ball In and Out of Play',
    shortLabel: 'In/Out of Play',
    slug: 'in-out-of-play',
    summary: 'When the ball remains live, when it is out, and how officials judge full-line crossings.',
    category: 'ball',
    skillLevel: 'Foundation',
    matchMoment: 'Every boundary decision, rebound, goal-line moment, and referee contact.',
    refereeSignal: 'Use whistle, flag input, and direction signals only when the ball is truly out or play must stop.',
    coachCue: 'Train players to play until the whistle, especially on balls near the line.',
    worldCupConnection: 'Goal-line and boundary decisions can swing tournaments, so full-line crossing principles are essential.',
    relatedLawNumbers: [1, 2, 8, 10],
    isImplemented: true,
    explanation: {
      ruleText:
        'The ball remains in play unless it wholly crosses a boundary line, the referee stops play, or another law requires a stoppage.',
      keyPoints: [
        'Rebounds from goalposts, crossbar, corner flags, or officials can remain in play.',
        'A ball above the line is judged by its whole circumference, not just where it touches the ground.',
        'The referee stopping play makes the ball out even if it is physically on the field.',
        'Boundary decisions define whether the restart is a throw-in, goal kick, corner kick, kickoff, or dropped ball.',
      ],
      exceptions: [
        'A referee touch can force a dropped ball if it changes possession, creates a promising attack, or leads directly to a goal.',
        'Some competitions use goal-line technology for goal decisions.',
        'Outside interference can require stopping play even if the ball has not left the field.',
      ],
      misconceptions: [
        {
          claim: 'If the ball hits the corner flag, it is out.',
          verdict: 'false',
          explanation: 'The corner flag is part of the field equipment; the ball can rebound and stay live.',
        },
        {
          claim: 'The ball can be out in the air.',
          verdict: 'true',
          explanation: 'The whole ball crossing the plane of the line matters, whether on the ground or in the air.',
        },
        {
          claim: 'Players should stop when everyone thinks the ball is out.',
          verdict: 'false',
          explanation: 'Play should continue until the referee or assistant signals the stoppage.',
        },
      ],
    },
    scenarios: [
      {
        title: 'Goal-line scramble',
        setup: 'The goalkeeper palms the ball down on the goal line and defenders clear it.',
        decision: 'Continue unless the whole ball crossed the whole goal line.',
        why: 'Goal decisions require complete crossing between the posts and under the crossbar.',
        worldCupContext: 'Goal-line technology exists because this single geometry question can decide knockout matches.',
      },
    ],
    quiz: [
      {
        question: 'A ball rebounds from the referee and stays with the same team in midfield. What usually happens?',
        options: ['Play continues', 'Automatic dropped ball', 'Indirect free kick'],
        answerIndex: 0,
        explanation: 'Referee contact only forces a stoppage in specific outcome-changing situations.',
      },
    ],
  },
  {
    number: 10,
    title: 'Determining the Outcome of a Match',
    shortLabel: 'The Outcome',
    slug: 'outcome',
    summary: 'Goals, winning conditions, away from normal time, extra time, and kicks from the penalty mark.',
    category: 'scoring',
    skillLevel: 'Intermediate',
    matchMoment: 'Goal decisions, final whistle, knockout procedures, and penalty shootouts.',
    refereeSignal: 'Point to the center circle for a goal and manage coin tosses and kicks when needed.',
    coachCue: 'Know the competition tiebreakers before the match; late decisions depend on the format.',
    worldCupConnection: 'World Cup knockout matches require extra time and penalties if level, while group matches use ranking rules.',
    relatedLawNumbers: [7, 9, 14],
    isImplemented: true,
    explanation: {
      ruleText:
        'A team scores when the whole ball crosses the goal line between the posts and under the crossbar without an attacking offense, and competition rules decide tied-match procedures.',
      keyPoints: [
        'The whole ball must cross the whole goal line.',
        'A goal cannot stand if the scoring team committed an offense immediately connected to the goal.',
        'Knockout competitions may use extra time and kicks from the penalty mark.',
        'Penalty shootouts are a tie-breaking procedure, not part of the match score in the same way as normal goals.',
      ],
      exceptions: [
        'Competition rules can use away goals, extra time, penalties, replays, or other approved methods.',
        'A goalkeeper throw directly into the opponents goal does not score; the restart is a goal kick.',
        'A direct goal into your own goal from many restarts is not allowed and usually becomes a corner kick.',
      ],
      misconceptions: [
        {
          claim: 'Any ball in the net is a goal.',
          verdict: 'false',
          explanation: 'The whole-ball geometry and attacking-team offenses both matter.',
        },
        {
          claim: 'Penalty shootout goals count like regular match goals.',
          verdict: 'false',
          explanation: 'They decide the winner but are recorded separately from the match score.',
        },
        {
          claim: 'A goalkeeper can score by throwing the ball into the other goal.',
          verdict: 'false',
          explanation: 'A goal cannot be scored directly from a goalkeeper throw.',
        },
      ],
    },
    scenarios: [
      {
        title: 'Shootout sequence',
        setup: 'A knockout match is level after extra time.',
        decision: 'Use kicks from the penalty mark according to competition and law procedure.',
        why: 'The match needs a winner, and the shootout is the approved tie-breaker.',
        worldCupContext: 'Penalty shootouts are emotional, but the referee team still treats them as a precise administrative process.',
      },
    ],
    quiz: [
      {
        question: 'What must happen for a normal goal to be scored?',
        options: ['The ball touches the net', 'The whole ball crosses the goal line legally', 'The crowd celebrates'],
        answerIndex: 1,
        explanation: 'A legal goal requires whole-ball crossing and no attacking offense that cancels it.',
      },
    ],
  },
  {
    number: 11,
    title: 'Offside',
    shortLabel: 'Offside',
    slug: 'offside',
    summary: 'The offside position and when it becomes an offense.',
    category: 'scoring',
    skillLevel: 'Advanced',
    matchMoment: 'The instant a teammate plays or touches the ball toward an attacker.',
    refereeSignal: 'Assistant referee flag, then indirect free kick direction after the referee accepts the decision.',
    coachCue: 'Coach attackers to time runs from behind the second-to-last opponent, not from the pass arrival.',
    worldCupConnection: 'Semi-automated offside and delayed flags make offside one of the most discussed World Cup laws.',
    relatedLawNumbers: [6, 8, 10, 13],
    isImplemented: true,
    explanation: {
      ruleText:
        "A player is in an offside position if any part of their head, body, or feet is nearer to the opponents' goal line than both the ball and the second-to-last opponent, but it becomes an offense only with active involvement.",
      keyPoints: [
        'Offside is judged at the moment the ball is played by a teammate, not when it is received.',
        'A player level with the second-to-last defender is not offside.',
        'Only the head, body, and feet are considered. Arms and hands do not count.',
        'A player cannot be offside in their own half of the field.',
        'Being in an offside position is not automatically an offense. Active involvement matters.',
      ],
      exceptions: [
        'No offside offense when receiving directly from a goal kick.',
        'No offside offense when receiving directly from a throw-in.',
        'No offside offense when receiving directly from a corner kick.',
      ],
      misconceptions: [
        {
          claim: "You can't be offside in your own half.",
          verdict: 'true',
          explanation: 'Correct. A player in their own half cannot be in an offside position.',
        },
        {
          claim: 'The goalkeeper always counts as one of the two defenders.',
          verdict: 'partial',
          explanation: 'Usually yes, but if the goalkeeper is upfield, any two opponents are the reference.',
        },
        {
          claim: 'Offside is judged when the ball arrives to the player.',
          verdict: 'false',
          explanation: 'Offside is judged at the moment the ball is played or touched by a teammate.',
        },
      ],
    },
    scenarios: [
      {
        title: 'Delayed run',
        setup: 'A winger starts level with the second-to-last defender and sprints behind after the pass.',
        decision: 'Onside if level at the moment of the teammate touch.',
        why: 'Movement after the ball is played does not create an offside position retroactively.',
        worldCupContext: 'Elite attackers rehearse curved runs to stay level until the exact pass moment.',
      },
    ],
    quiz: [
      {
        question: 'When is offside position judged?',
        options: ['When the pass arrives', 'When the teammate plays or touches the ball', 'When the shot is taken'],
        answerIndex: 1,
        explanation: 'The freeze-frame moment is the teammate touch, which is why timing is everything.',
      },
    ],
  },
  {
    number: 12,
    title: 'Fouls and Misconduct',
    shortLabel: 'Fouls',
    slug: 'fouls',
    summary: 'Direct and indirect free kick offenses, handball, advantage, cautions, and send-offs.',
    category: 'discipline',
    skillLevel: 'Advanced',
    matchMoment: 'Challenges, handball decisions, tactical fouls, dissent, and denial of goal-scoring opportunities.',
    refereeSignal: 'Whistle, direction signal, advantage signal, and cards when discipline is required.',
    coachCue: 'Teach pressing players the difference between careless, reckless, and excessive-force contact.',
    worldCupConnection: 'High-profile matches test consistency around tactical fouls, handball, dissent, and player safety.',
    relatedLawNumbers: [5, 13, 14],
    isImplemented: true,
    explanation: {
      ruleText:
        'Fouls are unfair physical or handling offenses committed against opponents or the game, while misconduct covers cautionable and sending-off behavior.',
      keyPoints: [
        'Careless contact is a foul; reckless contact adds a caution; excessive force means send-off.',
        'Direct free kick offenses become penalty kicks when committed by defenders in their own penalty area.',
        'Handball decisions consider arm position, body movement, and scoring consequences.',
        'Misconduct can occur while the ball is in play, out of play, or even around substitutions.',
      ],
      exceptions: [
        'Not all contact is a foul; soccer expects fair physical challenge.',
        'Some goalkeeper handling restrictions produce indirect free kicks.',
        'Disciplinary sanctions can differ when advantage is applied or a penalty is awarded for an attempt to play the ball.',
      ],
      misconceptions: [
        {
          claim: 'Getting the ball first means it cannot be a foul.',
          verdict: 'false',
          explanation: 'A challenge can win the ball and still be careless, reckless, or dangerous.',
        },
        {
          claim: 'Every hand-to-ball contact is handball.',
          verdict: 'false',
          explanation: 'The law asks whether the handling is punishable, not whether contact occurred.',
        },
        {
          claim: 'Dissent can be punished even while the ball is out of play.',
          verdict: 'true',
          explanation: 'Misconduct is not limited to active play.',
        },
      ],
    },
    scenarios: [
      {
        title: 'Tactical shirt pull',
        setup: 'A midfielder pulls an opponent back to stop a promising counterattack.',
        decision: 'Direct free kick and usually a caution for stopping a promising attack.',
        why: 'The foul is not only physical; it unfairly removes an attacking opportunity.',
        worldCupContext: 'Tournament teams often use tactical fouls, so referees must recognize and sanction patterns early.',
      },
    ],
    quiz: [
      {
        question: 'What usually separates a reckless foul from a careless foul?',
        options: ['A reckless foul shows disregard for danger', 'A reckless foul happens only in the penalty area', 'A reckless foul must cause injury'],
        answerIndex: 0,
        explanation: 'Reckless challenges require a caution because they show disregard for the danger or consequences.',
      },
    ],
  },
  {
    number: 13,
    title: 'Free Kicks',
    shortLabel: 'Free Kicks',
    slug: 'free-kicks',
    summary: 'Direct and indirect free kicks, distance, location, quick restarts, and walls.',
    category: 'restart',
    skillLevel: 'Intermediate',
    matchMoment: 'After fouls, offside, technical offenses, and some disciplinary restarts.',
    refereeSignal: 'Signal direction; raise an arm for an indirect free kick until the second touch or ball out of play.',
    coachCue: 'Have two routines: one for quick restarts and one for managed walls near goal.',
    worldCupConnection: 'Set-piece execution is a major World Cup weapon because free kicks turn small fouls into high-value chances.',
    relatedLawNumbers: [5, 11, 12, 14],
    isImplemented: true,
    explanation: {
      ruleText:
        'Free kicks restart play after offenses, either directly toward goal or indirectly after another touch, with opponents respecting the required distance.',
      keyPoints: [
        'A direct free kick can score directly against the opponents.',
        'An indirect free kick requires another touch before a goal can be scored.',
        'Opponents must respect the required distance unless the kick is taken quickly and they had no chance to retreat.',
        'Defending players must not unfairly delay the restart.',
      ],
      exceptions: [
        'Free kicks for the defending team inside their own goal area can be taken from anywhere in that area.',
        'Indirect free kicks for attackers in the opponents goal area are moved to the nearest point on the goal area line.',
        'Certain offenses in the penalty area become penalty kicks instead of direct free kicks.',
      ],
      misconceptions: [
        {
          claim: 'A player must always wait for the whistle.',
          verdict: 'false',
          explanation: 'Many free kicks can be taken quickly unless the referee has made the restart ceremonial.',
        },
        {
          claim: 'The raised arm means direct free kick.',
          verdict: 'false',
          explanation: 'A raised referee arm indicates an indirect free kick.',
        },
        {
          claim: 'Standing on the ball to delay a free kick can be misconduct.',
          verdict: 'true',
          explanation: 'Delaying the restart is cautionable when it unfairly prevents play.',
        },
      ],
    },
    scenarios: [
      {
        title: 'Indirect in the box',
        setup: 'A goalkeeper handles a deliberate kick from a teammate inside the penalty area.',
        decision: 'Award an indirect free kick to the opponents from the correct location.',
        why: 'This goalkeeper handling restriction is punished indirectly, not with a penalty kick.',
        worldCupContext: 'Packed penalty areas make indirect free kicks rare but dramatic tournament moments.',
      },
    ],
    quiz: [
      {
        question: 'How does the referee signal an indirect free kick?',
        options: ['Arm raised', 'Both arms crossed', 'Pointing to the penalty mark'],
        answerIndex: 0,
        explanation: 'The raised arm stays up until a second touch occurs or the ball goes out of play.',
      },
    ],
  },
  {
    number: 14,
    title: 'The Penalty Kick',
    shortLabel: 'Penalties',
    slug: 'penalties',
    summary: 'Penalty procedure, goalkeeper position, encroachment, feinting, and outcomes.',
    category: 'restart',
    skillLevel: 'Advanced',
    matchMoment: 'After direct free kick offenses by defenders in their own penalty area.',
    refereeSignal: 'Point to the penalty mark, manage player positions, then whistle when ready.',
    coachCue: 'Practice penalty routines under noise and delay; composure is a skill.',
    worldCupConnection: 'World Cup penalties combine law, psychology, and pressure more than any other restart.',
    relatedLawNumbers: [10, 12, 13],
    isImplemented: true,
    explanation: {
      ruleText:
        'A penalty kick is taken from the penalty mark against the goalkeeper after a direct free kick offense by the defending team in its own penalty area.',
      keyPoints: [
        'The kicker must be clearly identified.',
        'The goalkeeper must remain on the goal line with legal positioning until the ball is kicked.',
        'Other players must stay outside the penalty area, behind the mark, and the required distance away.',
        'The ball is in play when kicked and clearly moves.',
      ],
      exceptions: [
        'Time is extended for a penalty kick to be completed.',
        'Illegal feinting after the run-up is completed can be punished.',
        'Encroachment outcomes depend on who infringed and whether the kick scored or missed.',
      ],
      misconceptions: [
        {
          claim: 'The goalkeeper cannot move at all before the kick.',
          verdict: 'false',
          explanation: 'The goalkeeper can move along the line but must keep legal contact/positioning as required.',
        },
        {
          claim: 'A penalty kick is live after it is kicked and clearly moves.',
          verdict: 'true',
          explanation: 'Rebounds can matter unless the kick is only to complete expired time.',
        },
        {
          claim: 'Any stutter step is illegal.',
          verdict: 'false',
          explanation: 'Feinting during the run-up is allowed; illegal feinting after completing the run-up is not.',
        },
      ],
    },
    scenarios: [
      {
        title: 'Keeper leaves early',
        setup: 'The goalkeeper steps forward early and saves the penalty.',
        decision: 'Retake if the goalkeeper infringement affected the outcome, with discipline if required by the procedure.',
        why: 'The goalkeeper gained an illegal advantage before the ball was kicked.',
        worldCupContext: 'Video review can make goalkeeper positioning a major pressure point in knockout matches.',
      },
    ],
    quiz: [
      {
        question: 'When is a penalty kick in play?',
        options: ['When the referee whistles', 'When the ball is kicked and clearly moves', 'When the keeper dives'],
        answerIndex: 1,
        explanation: 'The whistle authorizes the kick; the kick itself puts the ball in play.',
      },
    ],
  },
  {
    number: 15,
    title: 'The Throw-In',
    shortLabel: 'Throw-Ins',
    slug: 'throw-ins',
    summary: 'Throw-in procedure, opponent distance, illegal throws, and restart location.',
    category: 'restart',
    skillLevel: 'Foundation',
    matchMoment: 'Whenever the whole ball crosses a touchline after last touching a player.',
    refereeSignal: 'Point direction with the arm toward the team awarded the throw-in.',
    coachCue: 'Treat throw-ins as possession restarts, not pauses; rehearse escape patterns.',
    worldCupConnection: 'Tournament teams use throw-ins to beat pressure, pin opponents, and launch set-piece attacks.',
    relatedLawNumbers: [9, 11, 13, 16],
    isImplemented: true,
    explanation: {
      ruleText:
        'A throw-in restarts play when the ball wholly crosses a touchline, awarded to the opponents of the player who last touched it.',
      keyPoints: [
        'The thrower must face the field, use both hands, and deliver from behind and over the head.',
        'Part of each foot must be on the touchline or ground outside the field.',
        'Opponents must respect the required distance.',
        'A goal cannot be scored directly from a throw-in.',
      ],
      exceptions: [
        'There is no offside offense directly from a throw-in.',
        'If a throw-in goes directly into the opponents goal, the restart is a goal kick.',
        'If it goes directly into the thrower own goal, the restart is a corner kick.',
      ],
      misconceptions: [
        {
          claim: 'Both feet must stay fully behind the line.',
          verdict: 'false',
          explanation: 'Feet can be on the touchline or outside the field, as long as the procedure is legal.',
        },
        {
          claim: 'You can be offside directly from a throw-in.',
          verdict: 'false',
          explanation: 'Throw-ins are one of the direct-receipt exceptions to offside.',
        },
        {
          claim: 'Throw-ins are tactical set pieces.',
          verdict: 'true',
          explanation: 'At high levels, throw-in structure can create pressing traps or attacking chances.',
        },
      ],
    },
    scenarios: [
      {
        title: 'Long throw to striker',
        setup: 'A striker stands beyond the second-to-last defender and receives directly from a throw-in.',
        decision: 'No offside offense.',
        why: 'Direct receipt from a throw-in is exempt from offside.',
        worldCupContext: 'Long throws can mimic corners and are especially useful against compact defenses.',
      },
    ],
    quiz: [
      {
        question: 'Can a player be offside directly from a throw-in?',
        options: ['Yes', 'No', 'Only in the penalty area'],
        answerIndex: 1,
        explanation: 'Offside does not apply directly from a throw-in.',
      },
    ],
  },
  {
    number: 16,
    title: 'The Goal Kick',
    shortLabel: 'Goal Kicks',
    slug: 'goal-kicks',
    summary: 'Goal kick award, ball in play, penalty-area positioning, and direct goals.',
    category: 'restart',
    skillLevel: 'Intermediate',
    matchMoment: 'When the attacking team last touches the ball before it crosses the goal line without a goal.',
    refereeSignal: 'Point toward the goal area for the defending team restart.',
    coachCue: 'Build from goal kicks with clear roles against high pressure.',
    worldCupConnection: 'Modern World Cup teams use goal kicks as planned build-up patterns, not just clearances.',
    relatedLawNumbers: [8, 9, 11, 17],
    isImplemented: true,
    explanation: {
      ruleText:
        'A goal kick restarts play for the defending team when the ball crosses the goal line without a goal after last touching an attacker.',
      keyPoints: [
        'The ball is in play when kicked and clearly moves.',
        'Opponents must remain outside the penalty area until the ball is in play.',
        'A goal can be scored directly against the opponents from a goal kick.',
        'There is no offside offense directly from a goal kick.',
      ],
      exceptions: [
        'If opponents are still inside because they had no time to leave, the referee may allow play to continue if they do not interfere.',
        'The restart can be retaken for certain early interference.',
        'Competition tactics can vary, but the law still controls opponent distance and ball-in-play timing.',
      ],
      misconceptions: [
        {
          claim: 'The ball must leave the penalty area before it is in play.',
          verdict: 'false',
          explanation: 'Current law says the ball is in play when kicked and clearly moves.',
        },
        {
          claim: 'A goal kick can score directly.',
          verdict: 'true',
          explanation: 'It can score directly against the opponents.',
        },
        {
          claim: 'Offside applies directly from a goal kick.',
          verdict: 'false',
          explanation: 'Goal kicks are a direct-receipt exception to offside.',
        },
      ],
    },
    scenarios: [
      {
        title: 'Short build-out',
        setup: 'A center back receives a short goal kick inside the penalty area and an opponent rushes in early.',
        decision: 'Manage based on whether the opponent respected distance and whether they interfered.',
        why: 'The ball is live after clear movement, but opponents cannot gain an illegal early advantage.',
        worldCupContext: 'Pressing teams target goal kicks, so referees must understand both law mechanics and tactical intent.',
      },
    ],
    quiz: [
      {
        question: 'When is a goal kick in play?',
        options: ['When it leaves the penalty area', 'When it is kicked and clearly moves', 'When a teammate receives it'],
        answerIndex: 1,
        explanation: 'The ball no longer needs to leave the penalty area to be in play.',
      },
    ],
  },
  {
    number: 17,
    title: 'The Corner Kick',
    shortLabel: 'Corners',
    slug: 'corners',
    summary: 'Corner kick award, corner arc procedure, opponent distance, and direct goals.',
    category: 'restart',
    skillLevel: 'Intermediate',
    matchMoment: 'When the defending team last touches the ball before it crosses its own goal line without a goal.',
    refereeSignal: 'Point to the corner arc on the side where the ball left the field.',
    coachCue: 'Assign blockers, runners, and second-ball positions before the match.',
    worldCupConnection: 'Corners decide tight tournament games because they compress rehearsed tactics into one restart.',
    relatedLawNumbers: [1, 9, 11, 13],
    isImplemented: true,
    explanation: {
      ruleText:
        'A corner kick restarts play for the attacking team when the ball crosses the goal line without a goal after last touching a defender.',
      keyPoints: [
        'The ball is placed in the corner area nearest where it crossed the goal line.',
        'The ball is in play when kicked and clearly moves.',
        'Opponents must respect the required distance from the corner arc.',
        'A goal can be scored directly against the opponents from a corner kick.',
      ],
      exceptions: [
        'There is no offside offense directly from a corner kick.',
        'A direct corner into the kicker own goal is not a goal; the restart is a corner kick to the opponents.',
        'The corner flag must not be moved to take the kick.',
      ],
      misconceptions: [
        {
          claim: 'The ball must leave the corner arc to be in play.',
          verdict: 'false',
          explanation: 'It only needs to be kicked and clearly move.',
        },
        {
          claim: 'You can be offside directly from a corner.',
          verdict: 'false',
          explanation: 'Direct receipt from a corner kick is an offside exception.',
        },
        {
          claim: 'Moving the corner flag is allowed if it blocks the run-up.',
          verdict: 'false',
          explanation: 'The corner flag stays in place.',
        },
      ],
    },
    scenarios: [
      {
        title: 'Short corner touch',
        setup: 'A player barely taps the ball within the corner arc and a teammate dribbles it.',
        decision: 'Allow play if the ball was kicked and clearly moved.',
        why: 'The law does not require the ball to leave the corner area.',
        worldCupContext: 'Short corners are used to change crossing angles and break set-piece marking schemes.',
      },
    ],
    quiz: [
      {
        question: 'Can a goal be scored directly from a corner kick?',
        options: ['Yes, against the opponents', 'No, it must touch another player', 'Only if the keeper touches it'],
        answerIndex: 0,
        explanation: 'A direct corner goal is legal against the opponents.',
      },
    ],
  },
];

export const lawCategories: { id: Law['category']; label: string; description: string }[] = [
  { id: 'pitch', label: 'Pitch', description: 'Field markings, safety, and geometry.' },
  { id: 'ball', label: 'Ball', description: 'Ball status, equipment, and line decisions.' },
  { id: 'people', label: 'People', description: 'Players, substitutes, and equipment.' },
  { id: 'officials', label: 'Officials', description: 'Referee team authority and mechanics.' },
  { id: 'time', label: 'Time', description: 'Match duration and added time.' },
  { id: 'scoring', label: 'Scoring', description: 'Goals, outcomes, and offside.' },
  { id: 'discipline', label: 'Discipline', description: 'Fouls, misconduct, and match temperature.' },
  { id: 'restart', label: 'Restarts', description: 'Kickoffs, free kicks, penalties, throw-ins, goal kicks, and corners.' },
];

export const learningPaths = [
  {
    id: 'new-player',
    title: 'New Player Track',
    description: 'Start with the laws that most often affect playing decisions.',
    lawNumbers: [1, 2, 8, 9, 15, 16, 17],
  },
  {
    id: 'referee-track',
    title: 'Referee Track',
    description: 'Build match-control instincts from authority through misconduct and restarts.',
    lawNumbers: [5, 6, 7, 12, 13, 14],
  },
  {
    id: 'world-cup-viewer',
    title: 'World Cup Viewer Track',
    description: 'Understand the decisions viewers argue about most during tournament matches.',
    lawNumbers: [10, 11, 12, 14, 3, 7],
  },
  {
    id: 'coach-track',
    title: 'Coach Track',
    description: 'Connect laws to training habits, substitutions, set pieces, and game management.',
    lawNumbers: [3, 4, 8, 11, 13, 15, 16, 17],
  },
];
