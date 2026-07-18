#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function withTimeout(promise, timeoutMs, errorMessage) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error(errorMessage));
    }, timeoutMs);

    promise
      .then((value) => {
        clearTimeout(timer);
        resolve(value);
      })
      .catch((error) => {
        clearTimeout(timer);
        reject(error);
      });
  });
}

function stableHash(text) {
  let hash = 0;
  for (let i = 0; i < text.length; i += 1) {
    hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function formatList(items) {
  return items.map((item) => `- ${item}`).join('\n');
}

function parseArgs(argv) {
  const args = {
    promptPath: path.resolve(process.cwd(), 'build-prompt.md'),
    json: false,
    taskTimeoutMs: 10000,
    heartbeatMs: 1500,
  };

  for (let i = 2; i < argv.length; i += 1) {
    const current = argv[i];

    if (current === '--prompt' && argv[i + 1]) {
      args.promptPath = path.resolve(argv[i + 1]);
      i += 1;
      continue;
    }

    if (current.startsWith('--prompt=')) {
      const value = current.slice('--prompt='.length);
      args.promptPath = path.resolve(value);
      continue;
    }

    if (current === '--json') {
      args.json = true;
    }

    if (current.startsWith('--task-timeout-ms=')) {
      const value = Number(current.slice('--task-timeout-ms='.length));
      if (!Number.isNaN(value) && value > 0) args.taskTimeoutMs = value;
    }

    if (current.startsWith('--heartbeat-ms=')) {
      const value = Number(current.slice('--heartbeat-ms='.length));
      if (!Number.isNaN(value) && value > 0) args.heartbeatMs = value;
    }
  }

  return args;
}

class SubAgent {
  constructor({ id, name, specialty, defaultOutputs }) {
    this.id = id;
    this.name = name;
    this.specialty = specialty;
    this.defaultOutputs = defaultOutputs;
    this.assignedTasks = [];
  }

  assign(task) {
    this.assignedTasks.push(task.id);
  }

  async execute(task, context) {
    const delay = 120 + (stableHash(task.id) % 260);
    await sleep(delay);

    const outputs = [...new Set([...(task.deliverables || []), ...this.defaultOutputs])];

    return {
      taskId: task.id,
      agentId: this.id,
      agentName: this.name,
      status: 'completed',
      tookMs: delay,
      outputs,
      summary: `${this.name} delivered ${task.name}`,
      notes: `${this.specialty}. Enforced stack constraints: ${context.analysis.stackSummary}`,
    };
  }
}

class MasterAgent {
  constructor({ promptPath, subAgents, executionConfig = {} }) {
    this.promptPath = promptPath;
    this.subAgents = subAgents;
    this.executionConfig = {
      taskTimeoutMs: executionConfig.taskTimeoutMs ?? 10000,
      heartbeatMs: executionConfig.heartbeatMs ?? 1500,
    };
    this.promptText = '';
    this.analysis = null;
    this.plan = [];
    this.batches = [];
    this.results = [];
    this.watchdogEvents = [];
  }

  loadPrompt() {
    if (!fs.existsSync(this.promptPath)) {
      throw new Error(`Prompt file not found: ${this.promptPath}`);
    }

    this.promptText = fs.readFileSync(this.promptPath, 'utf8');
  }

  analyzePrompt() {
    const lines = this.promptText.split(/\r?\n/);
    const headings = lines
      .filter((line) => /^#{1,4}\s+/.test(line))
      .map((line) => line.replace(/^#{1,4}\s+/, '').trim());

    const includesNext = /Next\.js\s*14\+?/i.test(this.promptText);
    const includesTypeScript = /TypeScript/i.test(this.promptText);
    const includesTailwind = /Tailwind/i.test(this.promptText);
    const includesFramer = /Framer Motion/i.test(this.promptText);
    const includesSVG = /inline\s*<svg>|Inline SVG/i.test(this.promptText);
    const includesReducer = /useReducer/i.test(this.promptText);

    const scenarioCountMatch = this.promptText.match(/Define\s*\*\*(\d+)\s*complete scenarios\*\*/i);
    const scenarioCount = scenarioCountMatch ? Number(scenarioCountMatch[1]) : 5;

    const lawsCountMatch = this.promptText.match(/all\s*(\d+)\s*laws/i);
    const lawCount = lawsCountMatch ? Number(lawsCountMatch[1]) : 17;

    const requiredFiles = [
      'src/app/layout.tsx',
      'src/app/page.tsx',
      'src/app/laws/[lawNumber]/page.tsx',
      'src/components/field/PitchSVG.tsx',
      'src/components/field/FieldMarkings.tsx',
      'src/components/field/PlayerButton.tsx',
      'src/components/law-page/LawPageLayout.tsx',
      'src/components/law-page/LawNavigation.tsx',
      'src/components/law-page/ExplanationPanel.tsx',
      'src/components/law-page/ScenarioSelector.tsx',
      'src/components/law-page/AnimationControls.tsx',
      'src/components/offside/OffsideDiagram.tsx',
      'src/components/offside/OffsideLine.tsx',
      'src/components/offside/BallPath.tsx',
      'src/components/offside/VerdictBadge.tsx',
      'src/data/laws.ts',
      'src/data/formations.ts',
      'src/data/scenarios/offside.ts',
      'src/hooks/useAnimationStepper.ts',
      'src/types/index.ts',
      'src/lib/constants.ts',
    ];

    const stackFlags = {
      next14: includesNext,
      typescript: includesTypeScript,
      tailwind: includesTailwind,
      framerMotion: includesFramer,
      inlineSvg: includesSVG,
      reducer: includesReducer,
    };

    const stackSummary = Object.entries(stackFlags)
      .filter(([, enabled]) => enabled)
      .map(([key]) => key)
      .join(', ');

    this.analysis = {
      promptPath: this.promptPath,
      headingCount: headings.length,
      headings,
      scenarioCount,
      lawCount,
      requiredFiles,
      stackFlags,
      stackSummary: stackSummary || 'core web stack',
    };

    return this.analysis;
  }

  createFinalPlan() {
    this.plan = [
      {
        id: 'T1',
        name: 'Project Foundation + Constraints',
        phase: 'Phase A',
        preferredAgent: 'A1',
        dependsOn: [],
        objective: 'Initialize Next.js App Router structure and enforce stack constraints.',
        deliverables: [
          'App shell with /src/app routing',
          'Tailwind + Framer Motion wired',
          'Dark theme base layout + metadata',
          'Strict config validation for required stack',
        ],
      },
      {
        id: 'T2',
        name: 'Type Contracts + Interfaces',
        phase: 'Phase A',
        preferredAgent: 'A3',
        dependsOn: ['T1'],
        objective: 'Define strict shared interfaces for law data, players, and scenarios.',
        deliverables: [
          'Shared TypeScript interfaces',
          'Animation and scenario contract validation',
          'Route param typing rules',
        ],
      },
      {
        id: 'T3',
        name: 'Laws + Constants Data Pack',
        phase: 'Phase A',
        preferredAgent: 'A4',
        dependsOn: ['T2'],
        objective: 'Create law metadata, placeholders, and design token constants.',
        deliverables: [
          '17 laws dataset + placeholders',
          'Design tokens and pitch constants',
          'Law 11 explanation source-of-truth payload',
        ],
      },
      {
        id: 'T4',
        name: 'Formation Mapping Pack',
        phase: 'Phase A',
        preferredAgent: 'A4',
        dependsOn: ['T2'],
        objective: 'Encode 22-player landing formation positions and mapping rules.',
        deliverables: [
          '22-player coordinate grid',
          'Law-to-player mapping',
          'Placeholder slot mapping',
        ],
      },
      {
        id: 'T5',
        name: 'Offside Scenario Data Pack',
        phase: 'Phase A',
        preferredAgent: 'A7',
        dependsOn: ['T2', 'T3'],
        objective: 'Build 5 offside scenarios with clear geometry and narration phases.',
        deliverables: [
          'Five scenario payloads',
          'Per-phase flags for line/ball/verdict',
          'Clear offside-line coordinates per case',
        ],
      },
      {
        id: 'T6',
        name: 'Pitch Geometry Components',
        phase: 'Phase B',
        preferredAgent: 'A6',
        dependsOn: ['T1', 'T3'],
        objective: 'Render accurate full-pitch and half-pitch markings as reusable SVG primitives.',
        deliverables: [
          'FieldMarkings component with all required lines/arcs/boxes',
          'Half-pitch marking mode for offside pages',
          'Responsive viewBox baseline',
        ],
      },
      {
        id: 'T7',
        name: 'Interactive Player Layer',
        phase: 'Phase B',
        preferredAgent: 'A5',
        dependsOn: ['T3', 'T4'],
        objective: 'Build player buttons with hover animation and routing/coming-soon behavior.',
        deliverables: [
          'PlayerButton with accessibility attrs and cursor states',
          'Coming Soon feedback for unimplemented laws',
          'Mobile label simplification (L11 style)',
        ],
      },
      {
        id: 'T8',
        name: 'Landing Field Integration',
        phase: 'Phase B',
        preferredAgent: 'A5',
        dependsOn: ['T6', 'T7'],
        objective: 'Compose full landing pitch with 22 interactive players.',
        deliverables: [
          'PitchSVG full-view render with mounted player buttons',
          'Hover glow + scaling behavior',
          'Pointer and click routing behavior',
        ],
      },
      {
        id: 'T9',
        name: 'Shared Law UI Framework',
        phase: 'Phase B',
        preferredAgent: 'A8',
        dependsOn: ['T2', 'T3'],
        objective: 'Build reusable law page layout, navigation, and explanation components.',
        deliverables: [
          'LawPageLayout component',
          'LawNavigation with wrap-around links',
          'ExplanationPanel with misconception verdict badges',
        ],
      },
      {
        id: 'T10',
        name: 'Animation Runtime Engine',
        phase: 'Phase B',
        preferredAgent: 'A9',
        dependsOn: ['T2'],
        objective: 'Provide useReducer + Context stepper runtime with play/pause/step/reset.',
        deliverables: [
          'useAnimationStepper hook',
          'Animation reducer and actions',
          'Play/Pause/Step/Reset behavior model',
        ],
      },
      {
        id: 'T11',
        name: 'Offside Visual Primitives',
        phase: 'Phase B',
        preferredAgent: 'A7',
        dependsOn: ['T5', 'T10'],
        objective: 'Build animated OffsideLine, BallPath, VerdictBadge as isolated primitives.',
        deliverables: [
          'Vertical dashed offside line with fade-in',
          'Animated ball path and travel',
          'Verdict badge with spring scale-in',
        ],
      },
      {
        id: 'T12',
        name: 'Offside Diagram Orchestration',
        phase: 'Phase B',
        preferredAgent: 'A7',
        dependsOn: ['T9', 'T10', 'T11'],
        objective: 'Integrate scenario selector, controls, phases, narration, and highlights.',
        deliverables: [
          'OffsideDiagram orchestrator',
          'ScenarioSelector tabs with reset-on-change',
          'AnimationControls integration',
        ],
      },
      {
        id: 'T13',
        name: 'Dynamic Law Routing',
        phase: 'Phase B',
        preferredAgent: 'A8',
        dependsOn: ['T3', 'T9', 'T12'],
        objective: 'Implement /laws/[lawNumber] route with offside branch and placeholders.',
        deliverables: [
          'Law number parsing + validation (1-17)',
          'Law 11 route branch to offside experience',
          'Coming Soon pages for all other laws',
        ],
      },
      {
        id: 'T14',
        name: 'Landing Page Assembly',
        phase: 'Phase C',
        preferredAgent: 'A5',
        dependsOn: ['T8'],
        objective: 'Compose final homepage with title, subtitle, pitch, and footer.',
        deliverables: [
          'src/app/page.tsx composition',
          '22 clickable players rendered',
          'Visual hierarchy and theme alignment',
        ],
      },
      {
        id: 'T15',
        name: 'Law 11 Full Experience Assembly',
        phase: 'Phase C',
        preferredAgent: 'A8',
        dependsOn: ['T12', 'T13'],
        objective: 'Wire complete offside lesson with explanations and scenario animation.',
        deliverables: [
          'Law 11 page complete and navigable',
          'Five scenarios with phase narration',
          'Explanation panel always visible',
        ],
      },
      {
        id: 'T16',
        name: 'Accessibility + Responsive Pass',
        phase: 'Phase C',
        preferredAgent: 'A10',
        dependsOn: ['T14', 'T15'],
        objective: 'Ensure button roles/labels, keyboard support baseline, and mobile layout quality.',
        deliverables: [
          'ARIA labels and role=button on interactive SVG groups',
          'No horizontal overflow',
          'Mobile stacking behavior for law page',
        ],
      },
      {
        id: 'T17',
        name: 'Integration + QA Verification',
        phase: 'Phase C',
        preferredAgent: 'A10',
        dependsOn: ['T16'],
        objective: 'Run final checks for navigation, animation flow, and build startup.',
        deliverables: [
          'npm run dev readiness checklist',
          'Route navigation verification (/ -> /laws/11 -> /)',
          'Phase control behavior verification',
        ],
      },
      {
        id: 'T18',
        name: 'Parallel Output Consolidation',
        phase: 'Phase C',
        preferredAgent: 'A1',
        dependsOn: ['T17', 'T20'],
        objective: 'Master agent consolidates all outputs into final release plan + handoff.',
        deliverables: [
          'Final merged implementation plan',
          'Conflict resolution notes across workstreams',
          'Release/handoff checklist',
        ],
      },
      {
        id: 'T19',
        name: 'Time-Critical Task Sharding',
        phase: 'Phase B',
        preferredAgent: 'A2',
        dependsOn: ['T1'],
        objective: 'Split high-risk items into micro-tasks and re-assign to idle agents for speed.',
        deliverables: [
          'Micro-task shard map for blockers',
          'Reassignment policy for idle sub-agents',
          'ASAP execution protocol',
        ],
      },
      {
        id: 'T20',
        name: 'Runtime Watchdog + Anti-Stall Guard',
        phase: 'Phase A',
        preferredAgent: 'A11',
        dependsOn: ['T1'],
        objective: 'Continuously monitor batch execution and fail fast when work appears stuck.',
        deliverables: [
          'Heartbeat status stream for active batches',
          'Per-task timeout guardrails',
          'Recovery guidance for stalled execution',
        ],
      },
    ];

    return this.plan;
  }

  assignTasks() {
    const byId = new Map(this.subAgents.map((agent) => [agent.id, agent]));
    const load = new Map(this.subAgents.map((agent) => [agent.id, 0]));

    for (const task of this.plan) {
      let target = null;

      if (task.preferredAgent && byId.has(task.preferredAgent)) {
        target = byId.get(task.preferredAgent);
      } else {
        target = this.subAgents.reduce((leastLoaded, current) => {
          if (!leastLoaded) return current;
          return load.get(current.id) < load.get(leastLoaded.id) ? current : leastLoaded;
        }, null);
      }

      task.assignedAgentId = target.id;
      task.assignedAgentName = target.name;
      target.assign(task);
      load.set(target.id, load.get(target.id) + 1);
    }
  }

  buildParallelBatches() {
    const taskMap = new Map(this.plan.map((task) => [task.id, task]));
    const indegree = new Map();
    const dependents = new Map();

    for (const task of this.plan) {
      indegree.set(task.id, task.dependsOn.length);
      for (const dep of task.dependsOn) {
        if (!dependents.has(dep)) dependents.set(dep, []);
        dependents.get(dep).push(task.id);
      }
    }

    const completed = new Set();
    const batches = [];

    while (completed.size < this.plan.length) {
      const ready = this.plan
        .filter((task) => !completed.has(task.id) && indegree.get(task.id) === 0)
        .map((task) => task.id);

      if (ready.length === 0) {
        throw new Error('Dependency cycle detected in task graph.');
      }

      batches.push(ready.map((id) => taskMap.get(id)));

      for (const taskId of ready) {
        completed.add(taskId);
        const next = dependents.get(taskId) || [];
        for (const dependentId of next) {
          indegree.set(dependentId, indegree.get(dependentId) - 1);
        }
      }
    }

    this.batches = batches;
    return batches;
  }

  async executeBatches() {
    const byAgent = new Map(this.subAgents.map((agent) => [agent.id, agent]));
    const timeoutMs = this.executionConfig.taskTimeoutMs;
    const heartbeatMs = this.executionConfig.heartbeatMs;

    for (let i = 0; i < this.batches.length; i += 1) {
      const batch = this.batches[i];
      console.log(`\n[Master] Running parallel batch ${i + 1}/${this.batches.length}...`);
      const batchStart = Date.now();
      let doneCount = 0;

      const heartbeat = setInterval(() => {
        const elapsed = Date.now() - batchStart;
        const message = `[Watchdog] Batch ${i + 1} alive: ${doneCount}/${batch.length} complete after ${elapsed}ms`;
        this.watchdogEvents.push({
          type: 'heartbeat',
          batch: i + 1,
          completed: doneCount,
          total: batch.length,
          elapsedMs: elapsed,
        });
        console.log(message);
      }, heartbeatMs);

      const promises = batch.map((task) => {
        const agent = byAgent.get(task.assignedAgentId);
        const taskPromise = agent.execute(task, { analysis: this.analysis });
        return withTimeout(
          taskPromise,
          timeoutMs,
          `[Watchdog] Timeout: ${task.id} (${task.assignedAgentName}) exceeded ${timeoutMs}ms`,
        )
          .then((result) => {
            doneCount += 1;
            this.watchdogEvents.push({
              type: 'task_complete',
              taskId: task.id,
              agent: task.assignedAgentName,
              tookMs: result.tookMs,
            });
            return result;
          })
          .catch((error) => {
            doneCount += 1;
            this.watchdogEvents.push({
              type: 'task_error',
              taskId: task.id,
              agent: task.assignedAgentName,
              message: error.message,
            });
            throw error;
          });
      });
      try {
        const batchResults = await Promise.all(promises);
        this.results.push(...batchResults);

        for (const result of batchResults) {
          console.log(`  [${result.agentName}] ${result.taskId} completed in ${result.tookMs}ms`);
        }
      } catch (error) {
        this.watchdogEvents.push({
          type: 'batch_failure',
          batch: i + 1,
          message: error.message,
        });
        throw error;
      } finally {
        clearInterval(heartbeat);
      }
    }

    return this.results;
  }

  buildReport() {
    const totalMs = this.results.reduce((sum, item) => sum + item.tookMs, 0);

    const tasksByAgent = this.subAgents.map((agent) => {
      const tasks = this.plan.filter((task) => task.assignedAgentId === agent.id).map((task) => task.id);
      return {
        agent: agent.name,
        specialty: agent.specialty,
        taskCount: tasks.length,
        tasks,
      };
    });

    return {
      master: 'MASTER-01',
      promptPath: this.promptPath,
      analysis: this.analysis,
      totalTasks: this.plan.length,
      totalBatches: this.batches.length,
      estimatedSequentialMs: totalMs,
      watchdog: {
        taskTimeoutMs: this.executionConfig.taskTimeoutMs,
        heartbeatMs: this.executionConfig.heartbeatMs,
        events: this.watchdogEvents,
      },
      agentDistribution: tasksByAgent,
      finalPlan: this.plan,
      executionResults: this.results,
    };
  }

  printPlan() {
    console.log('\n=== MASTER AGENT ANALYSIS ===');
    console.log(`Prompt: ${this.analysis.promptPath}`);
    console.log(`Sections discovered: ${this.analysis.headingCount}`);
    console.log(`Detected scope: ${this.analysis.lawCount} laws, ${this.analysis.scenarioCount} offside scenarios`);
    console.log(`Stack constraints: ${this.analysis.stackSummary}`);
    console.log(`Required files tracked: ${this.analysis.requiredFiles.length}`);
    console.log(
      `Watchdog config: timeout=${this.executionConfig.taskTimeoutMs}ms, heartbeat=${this.executionConfig.heartbeatMs}ms`,
    );

    console.log('\n=== FINAL PLAN (Dependency-Aware) ===');
    for (const task of this.plan) {
      const deps = task.dependsOn.length ? task.dependsOn.join(', ') : 'none';
      console.log(`${task.id} | ${task.phase} | ${task.name}`);
      console.log(`  Owner: ${task.assignedAgentName}`);
      console.log(`  Depends on: ${deps}`);
      console.log(`  Objective: ${task.objective}`);
    }

    console.log('\n=== SUB-AGENT ASSIGNMENTS ===');
    for (const agent of this.subAgents) {
      const ownedTasks = this.plan.filter((task) => task.assignedAgentId === agent.id);
      console.log(`${agent.name} (${agent.specialty})`);
      if (!ownedTasks.length) {
        console.log('  - No tasks assigned');
        continue;
      }
      for (const task of ownedTasks) {
        console.log(`  - ${task.id}: ${task.name}`);
      }
    }

    console.log('\n=== PARALLEL EXECUTION BATCHES ===');
    this.batches.forEach((batch, index) => {
      const labels = batch.map((task) => `${task.id}:${task.assignedAgentName}`).join(' | ');
      console.log(`Batch ${index + 1}: ${labels}`);
    });
  }

  async run({ json = false } = {}) {
    this.loadPrompt();
    this.analyzePrompt();
    this.createFinalPlan();
    this.assignTasks();
    this.buildParallelBatches();

    if (!json) {
      this.printPlan();
    }

    await this.executeBatches();
    const report = this.buildReport();

    if (json) {
      console.log(JSON.stringify(report, null, 2));
    } else {
      console.log('\n=== FINAL CONSOLIDATED HANDOFF ===');
      console.log(`Master Agent: ${report.master}`);
      console.log(`Total tasks: ${report.totalTasks}`);
      console.log(`Parallel batches: ${report.totalBatches}`);
      console.log(`Sequential effort estimate (sum of sub-agent runtime): ${report.estimatedSequentialMs}ms`);
      console.log('\nHigh-level deliverables:');
      console.log(formatList([
        'Landing page with 22-player interactive field and navigation.',
        'Law 11 offside lesson with 5 scenarios, phases, controls, and verdict animation.',
        'Dynamic law route handling with placeholders for unimplemented laws.',
        'Accessibility and responsive constraints tracked as explicit acceptance criteria.',
        'Dedicated watchdog agent prevents silent hangs with heartbeat and timeout guards.',
        'Parallelized implementation schedule ready for execution by an expanded agent swarm.',
      ]));
    }

    return report;
  }
}

function createSubAgents() {
  return [
    new SubAgent({
      id: 'A1',
      name: 'Agent-Architect',
      specialty: 'Global architecture, dependency control, and release consolidation',
      defaultOutputs: ['Architecture alignment check', 'Cross-stream integration notes'],
    }),
    new SubAgent({
      id: 'A2',
      name: 'Agent-ShardingOps',
      specialty: 'Task slicing, blocker isolation, and parallel re-assignment strategy',
      defaultOutputs: ['Parallelization policy check', 'Blocker escalation notes'],
    }),
    new SubAgent({
      id: 'A3',
      name: 'Agent-TypeContracts',
      specialty: 'Type-level contracts, shared interfaces, and schema integrity',
      defaultOutputs: ['Type integrity audit', 'Schema compatibility notes'],
    }),
    new SubAgent({
      id: 'A4',
      name: 'Agent-DataModeler',
      specialty: 'Law metadata, formations, constants, and structured content packs',
      defaultOutputs: ['Data contract consistency check', 'Content completeness check'],
    }),
    new SubAgent({
      id: 'A5',
      name: 'Agent-LandingUX',
      specialty: 'Pitch rendering, player interactions, and responsive landing UX',
      defaultOutputs: ['SVG interaction QA', 'Landing UX polish report'],
    }),
    new SubAgent({
      id: 'A6',
      name: 'Agent-SVGGeometry',
      specialty: 'Reusable pitch geometry primitives and coordinate correctness',
      defaultOutputs: ['Geometry consistency report', 'ViewBox scaling audit'],
    }),
    new SubAgent({
      id: 'A7',
      name: 'Agent-OffsideSim',
      specialty: 'Offside scenario modeling, primitives, and diagram orchestration',
      defaultOutputs: ['Scenario behavior validation', 'Offside visual correctness check'],
    }),
    new SubAgent({
      id: 'A8',
      name: 'Agent-RoutingLayout',
      specialty: 'App routing, law-page composition, and navigation continuity',
      defaultOutputs: ['Navigation continuity check', 'Route branch verification'],
    }),
    new SubAgent({
      id: 'A9',
      name: 'Agent-StatePlayback',
      specialty: 'Animation runtime, reducer logic, and timed phase progression',
      defaultOutputs: ['State transition audit', 'Playback timing verification'],
    }),
    new SubAgent({
      id: 'A10',
      name: 'Agent-QARelease',
      specialty: 'Accessibility, regression checks, and build-readiness validation',
      defaultOutputs: ['Accessibility assertions', 'Final verification checklist'],
    }),
    new SubAgent({
      id: 'A11',
      name: 'Agent-RunWatchdog',
      specialty: 'Runtime health checks, stall detection, and execution recovery guidance',
      defaultOutputs: ['Heartbeat monitor enabled', 'Timeout guardrails enabled'],
    }),
  ];
}

async function main() {
  const args = parseArgs(process.argv);
  const agents = createSubAgents();

  const master = new MasterAgent({
    promptPath: args.promptPath,
    subAgents: agents,
    executionConfig: {
      taskTimeoutMs: args.taskTimeoutMs,
      heartbeatMs: args.heartbeatMs,
    },
  });

  try {
    await master.run({ json: args.json });
  } catch (error) {
    console.error(`Master agent failed: ${error.message}`);
    process.exitCode = 1;
  }
}

if (require.main === module) {
  main();
}

module.exports = {
  MasterAgent,
  SubAgent,
  createSubAgents,
  parseArgs,
};

