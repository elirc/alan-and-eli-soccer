import Link from 'next/link';
import { FormationBuilder } from '@/components/tools/FormationBuilder';
import { PenaltyShootoutTracker } from '@/components/tools/PenaltyShootoutTracker';
import { RefereeNotebook } from '@/components/tools/RefereeNotebook';
import { SetPiecePlanner } from '@/components/tools/SetPiecePlanner';

export function MatchToolsPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-slate-50 sm:px-6">
      <div className="mx-auto w-full max-w-7xl">
        <header className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-amber-200">Practical tools</p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">Match Tools</h1>
            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-300">
              Use these boards to connect law knowledge with coaching, refereeing, and tournament decision-making.
            </p>
          </div>
          <nav className="flex flex-wrap gap-2">
            <Link className="rounded-md border border-slate-600 bg-slate-800 px-4 py-2 text-sm font-semibold text-slate-100 hover:bg-slate-700" href="/">
              Back to Laws
            </Link>
            <Link className="rounded-md border border-sky-400 bg-sky-500/15 px-4 py-2 text-sm font-semibold text-sky-100 hover:bg-sky-500/25" href="/world-cup">
              World Cup Hub
            </Link>
          </nav>
        </header>

        <section className="mt-6">
          <FormationBuilder />
        </section>

        <section className="mt-6 grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <PenaltyShootoutTracker />
          <RefereeNotebook />
        </section>

        <section className="mt-6">
          <SetPiecePlanner />
        </section>
      </div>
    </main>
  );
}
