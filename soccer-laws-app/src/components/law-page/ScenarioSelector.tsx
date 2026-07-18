'use client';

import { OffsideScenario } from '@/types';

interface ScenarioSelectorProps {
  scenarios: OffsideScenario[];
  activeScenarioId: string;
  onSelect: (id: string) => void;
}

export function ScenarioSelector({ scenarios, activeScenarioId, onSelect }: ScenarioSelectorProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {scenarios.map((scenario, idx) => {
        const active = activeScenarioId === scenario.id;
        return (
          <button
            key={scenario.id}
            type="button"
            className={`rounded-full border px-3 py-1.5 text-xs font-semibold sm:text-sm ${
              active
                ? 'border-sky-400 bg-sky-500/20 text-sky-200'
                : 'border-slate-600 bg-slate-800 text-slate-200 hover:bg-slate-700'
            }`}
            onClick={() => onSelect(scenario.id)}
            title={scenario.title}
          >
            {idx + 1}. {scenario.title}
          </button>
        );
      })}
    </div>
  );
}
