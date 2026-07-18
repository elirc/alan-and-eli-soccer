import Link from 'next/link';
import { ExplanationPanel } from '@/components/law-page/ExplanationPanel';
import { LawProgressToggle } from '@/components/law-page/LawProgressToggle';
import { LawQuiz } from '@/components/law-page/LawQuiz';
import { OffsideDiagram } from '@/components/offside/OffsideDiagram';
import { laws } from '@/data/laws';
import { Law } from '@/types';

interface LawLearningPageProps {
  law: Law;
}

function RelatedLaws({ law }: { law: Law }) {
  const related = law.relatedLawNumbers
    .map((number) => laws.find((item) => item.number === number))
    .filter((item): item is Law => Boolean(item));

  return (
    <section className="rounded-xl border border-slate-700 bg-slate-800 p-5">
      <h2 className="text-lg font-bold">Related Laws</h2>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {related.map((item) => (
          <Link
            key={item.number}
            href={`/laws/${item.number}`}
            className="rounded-lg border border-slate-700 bg-slate-900 p-3 text-sm hover:border-sky-400 hover:bg-slate-800"
          >
            <span className="font-semibold text-slate-100">Law {item.number}</span>
            <span className="block text-slate-300">{item.shortLabel}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function ScenarioLab({ law }: { law: Law }) {
  return (
    <section className="rounded-xl border border-slate-700 bg-slate-800 p-5">
      <h2 className="text-lg font-bold">Scenario Lab</h2>
      <div className="mt-3 space-y-3">
        {law.scenarios.map((scenario) => (
          <article key={scenario.title} className="rounded-lg border border-slate-700 bg-slate-900 p-4">
            <h3 className="text-sm font-semibold text-slate-100">{scenario.title}</h3>
            <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
              <div>
                <dt className="font-semibold text-slate-400">Setup</dt>
                <dd className="mt-1 leading-6 text-slate-200">{scenario.setup}</dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-400">Decision</dt>
                <dd className="mt-1 leading-6 text-slate-200">{scenario.decision}</dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-400">Why</dt>
                <dd className="mt-1 leading-6 text-slate-200">{scenario.why}</dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-400">World Cup Lens</dt>
                <dd className="mt-1 leading-6 text-slate-200">{scenario.worldCupContext}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}

function MatchApplication({ law }: { law: Law }) {
  const items = [
    { label: 'Match Moment', value: law.matchMoment },
    { label: 'Referee Signal', value: law.refereeSignal },
    { label: 'Coach Cue', value: law.coachCue },
    { label: 'World Cup Connection', value: law.worldCupConnection },
  ];

  return (
    <section className="rounded-xl border border-slate-700 bg-slate-800 p-5">
      <h2 className="text-lg font-bold">Match Application</h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <article key={item.label} className="rounded-lg border border-slate-700 bg-slate-900 p-4">
            <h3 className="text-xs font-bold uppercase tracking-wide text-sky-200">{item.label}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-200">{item.value}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function LawLearningPage({ law }: LawLearningPageProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3 rounded-xl border border-slate-700 bg-slate-800 p-5">
        <div>
          <div className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-wide">
            <span className="rounded-full border border-sky-400/60 bg-sky-500/10 px-2 py-1 text-sky-200">{law.category}</span>
            <span className="rounded-full border border-amber-400/60 bg-amber-500/10 px-2 py-1 text-amber-200">{law.skillLevel}</span>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-200">{law.summary}</p>
        </div>
        <LawProgressToggle lawNumber={law.number} />
      </div>

      {law.number === 11 ? (
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <OffsideDiagram />
          <ExplanationPanel explanation={law.explanation} />
        </div>
      ) : (
        <ExplanationPanel explanation={law.explanation} />
      )}

      <MatchApplication law={law} />

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <ScenarioLab law={law} />
        <LawQuiz questions={law.quiz} />
      </div>

      <RelatedLaws law={law} />
    </div>
  );
}
