# Soccer Laws and World Cup Feature Expansion

## What Changed

This project grew from a single interactive Offside lesson into a broader soccer learning and tournament toolkit. The app now has three major surfaces:

- `/` is a dashboard for exploring the 17 Laws, study progress, saved laws, learning paths, and pitch-based navigation.
- `/laws/[lawNumber]` renders a full lesson for every law, with explanations, misconceptions, match scenarios, quizzes, World Cup context, and related laws.
- `/world-cup` and `/tools` add tournament planning and practical match-day utilities.

The expansion intentionally keeps the app data-driven. Most new UI reads from typed objects in `src/data`, so future changes should usually start by updating structured data rather than rewriting components.

## Feature Inventory

1. All 17 laws now have implemented lesson pages.
2. Every law has a structured rule explanation.
3. Every law has key points and exceptions.
4. Every law has misconception cards with true, false, or partial verdicts.
5. Every law has a practical match scenario.
6. Every law has a quick quiz.
7. Every law has match application guidance.
8. Every law has referee signal guidance.
9. Every law has a coaching cue.
10. Every law has a World Cup connection.
11. Every law links to related laws.
12. Users can mark laws as studied with local storage.
13. The home page includes law search.
14. The home page includes category filtering.
15. The home page includes difficulty filtering.
16. Users can save laws for quick return.
17. The home page includes guided learning paths.
18. The pitch now links to laws plus World Cup and tools features.
19. The Offside lesson now has nine animated scenarios.
20. The World Cup hub includes tournament facts.
21. The World Cup hub includes countdown cards.
22. The World Cup hub explains the expanded tournament format.
23. The World Cup hub includes a host-city explorer.
24. The World Cup hub includes an editable group advancement calculator.
25. The World Cup hub includes a knockout path planner.
26. The World Cup hub includes a matchday checklist.
27. The tools page includes a formation board.
28. The tools page includes a penalty shootout tracker.
29. The tools page includes a set-piece planner.
30. The tools page includes a referee notebook.
31. The Next/Turbopack root is pinned so dev mode works inside the larger enclosing Git workspace.

## Data Model

The most important implementation choice is in `src/types/index.ts`. The `Law` type was expanded from basic title metadata into a lesson contract:

```ts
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
```

This is the difference between junior and mid-senior implementation style: the UI is not the source of truth. The UI renders a stable domain model. That means a future engineer can add a law scenario, change a quiz, or tune a World Cup note without touching rendering logic.

The same pattern is used for World Cup data in `src/data/worldCup.ts`. Host cities, milestones, facts, and checklist items are plain data, while components like `HostCityExplorer` and `CountdownCard` focus on interaction and presentation.

## Component Architecture

`LawLearningPage` is the central lesson renderer. It composes:

- `ExplanationPanel` for rule text, key points, exceptions, and misconceptions.
- `LawProgressToggle` for local study state.
- `LawQuiz` for answer checking and explanation.
- `ScenarioLab` for match situations.
- `RelatedLaws` for cross-navigation.
- `OffsideDiagram` only for Law 11, where the animated visual is uniquely useful.

This is a good pattern for conditional richness. The common lesson page stays consistent, while Offside gets its specialized diagram without forcing every law to pretend it needs an animation.

## State Choices

State is intentionally local and low-risk:

- Study progress uses `localStorage` under `soccer-laws-progress`.
- Saved laws use `localStorage` under `soccer-laws-saved`.
- Quiz answers, formation selection, group table edits, shootout results, and referee notebook values live in component state.

No backend was added because these features do not need shared persistence yet. A backend would add authentication, database migrations, loading states, failure states, and privacy considerations. For a learning app at this stage, local state is the better tradeoff.

React 19 lint rules warn against synchronous `setState` inside effects, so local storage hydration is deferred with `window.setTimeout(..., 0)`. That keeps the server-rendered HTML stable and avoids weakening lint.

## Routing

The App Router now has these main routes:

- `src/app/page.tsx`
- `src/app/laws/[lawNumber]/page.tsx`
- `src/app/world-cup/page.tsx`
- `src/app/tools/page.tsx`

The route files are intentionally thin. They import page-level components such as `HomeExperience`, `WorldCupHub`, and `MatchToolsPage`. This keeps routing concerns separate from feature complexity.

## Responsive Design Notes

The table-heavy tools initially created horizontal overflow on mobile. The fix was to combine:

- `min-w-0` on grid children that need to shrink.
- `minmax(0, ...)` in custom grid templates.
- `max-w-full overflow-x-auto` around tables.

This is a common CSS Grid lesson. A grid child has `min-width: auto` by default, so a wide table can force the whole page wider than the viewport even if the table is inside an overflow container. Mid-senior engineers recognize this pattern quickly and fix the parent shrink behavior, not just the table.

## World Cup Facts

The World Cup data intentionally uses stable, high-level tournament facts rather than pretending to be a live fixture feed. Current facts referenced:

- 2026 tournament dates, host countries, and 16 host cities.
- 48 teams, 12 groups of four, 104 matches.
- Top two teams in each group plus eight best third-place teams advance.
- Opening match and final milestone dates.

Primary references:

- [FIFA 2026 groups, qualification rules, and tie-breakers](https://www.fifa.com/en/articles/groups-how-teams-qualify-tie-breakers)
- [FIFA host city announcement](https://publications.fifa.com/en/annual-report-2022/2022-at-a-glance/fifa-world-cup-2026-host-city-announcement/)
- [FIFA World Cup 2026 tournament information](https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/articles/fifa-world-cup-2026-hosts-cities-dates-usa-mexico-canada)

If the app later needs live groups, kickoff times, or results, do not hand-edit static data. Add a data ingestion boundary with clear freshness rules, source attribution, loading states, and stale-data handling.

## Implementation Choices

### Why Not Add A Database?

Local storage is enough for personal progress and saved laws. A database becomes worthwhile when users need accounts, cross-device sync, classrooms, shared teams, or analytics.

### Why Keep Offside As The Only Animated Law?

Animation is expensive to design well. Offside benefits because the law depends on a freeze-frame moment and spatial comparison. Many other laws are better taught through scenarios, quizzes, and checklists. This keeps effort aligned with learning value.

### Why Use Generic Venue Labels?

The World Cup uses official host-city venue labels in many public contexts. The app avoids overfitting to stadium naming details and focuses on city, climate, travel, and tactical implications. If exact stadium metadata becomes a product requirement, add a dedicated `venue` object with source and update date.

### Why Add `next.config.ts` Root Settings?

This project sits inside a larger Git workspace. Turbopack inferred a parent directory as the root during development and tried to resolve Tailwind from the wrong place. Setting `turbopack.root` and `outputFileTracingRoot` to this app directory makes dev behavior deterministic.

## How To Extend This Well

When adding a new law feature:

1. Start in `src/types/index.ts` only if the data model truly needs a new concept.
2. Add or update data in `src/data/laws.ts`.
3. Prefer extending `LawLearningPage` if the feature applies to every law.
4. Create a specialized component only when a law needs unique behavior.
5. Run `npm run lint` and `npm run build`.
6. Check desktop and mobile in the browser, especially custom grids and tables.

When adding a new World Cup feature:

1. Put stable facts in `src/data/worldCup.ts`.
2. Keep calculations in small client components.
3. Avoid mixing source data with derived UI state.
4. Make freshness visible if the data can expire.
5. Prefer official FIFA sources for tournament facts.

## Verification Performed

- `npm run lint`
- `npm run build`
- Browser route checks for `/`, `/laws/11`, `/world-cup`, and `/tools`
- Interaction checks for Offside scenario switching, knockout seed switching, formation switching, and shootout kick cycling
- Desktop overflow checks
- Mobile overflow checks at `390x844`

The dev server was started at `http://127.0.0.1:3000`.
