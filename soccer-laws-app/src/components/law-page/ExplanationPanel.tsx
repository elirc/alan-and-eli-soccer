import { LawExplanation } from '@/types';

interface ExplanationPanelProps {
  explanation: LawExplanation;
}

const verdictStyles: Record<'true' | 'false' | 'partial', string> = {
  true: 'bg-emerald-600/20 text-emerald-300 border-emerald-500/60',
  false: 'bg-rose-600/20 text-rose-300 border-rose-500/60',
  partial: 'bg-amber-600/20 text-amber-300 border-amber-500/60',
};

export function ExplanationPanel({ explanation }: ExplanationPanelProps) {
  return (
    <section className="rounded-xl border border-slate-700 bg-slate-800 p-5">
      <h2 className="text-lg font-bold">The Rule</h2>
      <p className="mt-2 text-sm leading-6 text-slate-200">{explanation.ruleText}</p>

      <h3 className="mt-6 text-base font-semibold">Key Points</h3>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-slate-200">
        {explanation.keyPoints.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>

      <h3 className="mt-6 text-base font-semibold">Exceptions</h3>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-slate-200">
        {explanation.exceptions.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h3 className="mt-6 text-base font-semibold">Common Misconceptions</h3>
      <div className="mt-2 space-y-3">
        {explanation.misconceptions.map((item) => (
          <article key={item.claim} className="rounded-lg border border-slate-700 bg-slate-900 p-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-medium text-slate-100">{item.claim}</p>
              <span className={`rounded-full border px-2 py-1 text-xs font-semibold uppercase ${verdictStyles[item.verdict]}`}>
                {item.verdict}
              </span>
            </div>
            <p className="mt-2 text-xs leading-5 text-slate-300">{item.explanation}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
