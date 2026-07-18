import Link from 'next/link';
import { CountdownCard } from '@/components/world-cup/CountdownCard';
import { GroupCalculator } from '@/components/world-cup/GroupCalculator';
import { HostCityExplorer } from '@/components/world-cup/HostCityExplorer';
import { KnockoutPath } from '@/components/world-cup/KnockoutPath';
import { laws } from '@/data/laws';
import { matchdayChecklist, worldCupFacts, worldCupFormatStages, worldCupMilestones } from '@/data/worldCup';

export function WorldCupHub() {
  const tournamentLaws = laws.filter((law) => [3, 7, 10, 11, 12, 14].includes(law.number));

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-slate-50 sm:px-6">
      <div className="mx-auto w-full max-w-7xl">
        <header className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-emerald-200">Tournament mode</p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">World Cup Hub</h1>
            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-300">
              Plan the expanded tournament format, inspect host-city conditions, model group outcomes, and connect laws to match moments.
            </p>
          </div>
          <nav className="flex flex-wrap gap-2">
            <Link className="rounded-md border border-slate-600 bg-slate-800 px-4 py-2 text-sm font-semibold text-slate-100 hover:bg-slate-700" href="/">
              Back to Laws
            </Link>
            <Link className="rounded-md border border-emerald-400 bg-emerald-500/15 px-4 py-2 text-sm font-semibold text-emerald-100 hover:bg-emerald-500/25" href="/tools">
              Match Tools
            </Link>
          </nav>
        </header>

        <section className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {worldCupFacts.map((fact) => (
            <article key={fact.label} className="rounded-xl border border-slate-700 bg-slate-800 p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-400">{fact.label}</p>
              <p className="mt-2 text-3xl font-extrabold text-slate-50">{fact.value}</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">{fact.note}</p>
            </article>
          ))}
        </section>

        <section className="mt-6 grid gap-3 md:grid-cols-3">
          {worldCupMilestones.map((milestone) => (
            <CountdownCard key={milestone.label} label={milestone.label} date={milestone.date} description={milestone.description} />
          ))}
        </section>

        <section className="mt-6 rounded-xl border border-slate-700 bg-slate-800 p-5">
          <h2 className="text-xl font-bold">Expanded Format</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-4">
            {worldCupFormatStages.map((stage, index) => (
              <article key={stage.label} className="rounded-lg border border-slate-700 bg-slate-900 p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-sky-200">Step {index + 1}</p>
                <h3 className="mt-2 text-sm font-bold text-slate-100">{stage.label}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{stage.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-6 grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <GroupCalculator />
          <section className="min-w-0 rounded-xl border border-slate-700 bg-slate-800 p-5">
            <h2 className="text-xl font-bold">Matchday Checklist</h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-200">
              {matchdayChecklist.map((item) => (
                <li key={item} className="rounded-lg border border-slate-700 bg-slate-900 p-3">{item}</li>
              ))}
            </ul>
          </section>
        </section>

        <section className="mt-6">
          <KnockoutPath />
        </section>

        <section className="mt-6 rounded-xl border border-slate-700 bg-slate-800 p-5">
          <h2 className="text-xl font-bold">Tournament Laws To Watch</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {tournamentLaws.map((law) => (
              <Link key={law.number} href={`/laws/${law.number}`} className="rounded-lg border border-slate-700 bg-slate-900 p-4 hover:border-sky-400 hover:bg-slate-800">
                <p className="text-xs font-bold uppercase tracking-wide text-sky-200">Law {law.number}</p>
                <h3 className="mt-2 text-base font-bold text-slate-100">{law.shortLabel}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{law.worldCupConnection}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <HostCityExplorer />
        </section>
      </div>
    </main>
  );
}
