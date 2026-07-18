import Link from 'next/link';
import { laws } from '@/data/laws';

interface LawNavigationProps {
  currentLawNumber: number;
  position?: 'top' | 'bottom';
}

export function LawNavigation({ currentLawNumber, position = 'top' }: LawNavigationProps) {
  const lawIndex = laws.findIndex((law) => law.number === currentLawNumber);
  const prev = laws[(lawIndex - 1 + laws.length) % laws.length];
  const next = laws[(lawIndex + 1) % laws.length];

  if (position === 'bottom') {
    return (
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-700 pt-4 text-sm">
        <Link className="rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-slate-100 hover:bg-slate-700" href={`/laws/${prev.number}`}>
          {'<-'} Previous: Law {prev.number} ({prev.shortLabel})
        </Link>
        <Link className="rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-slate-100 hover:bg-slate-700" href={`/laws/${next.number}`}>
          Next: Law {next.number} ({next.shortLabel}) {'->'}
        </Link>
      </div>
    );
  }

  return (
    <div className="grid items-center gap-2 border-b border-slate-700 pb-4 lg:grid-cols-[1fr_auto_1fr]">
      <div className="flex flex-wrap gap-2 text-left">
        <Link className="rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-slate-100 hover:bg-slate-700" href="/">
          {'<-'} Back to Field
        </Link>
        <Link className="rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-slate-100 hover:bg-slate-700" href="/world-cup">
          World Cup
        </Link>
      </div>
      <div className="text-center text-sm font-semibold text-slate-100">Law {currentLawNumber}</div>
      <div className="flex flex-wrap gap-2 text-left lg:justify-end">
        <Link className="rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-slate-100 hover:bg-slate-700" href="/tools">
          Tools
        </Link>
        <Link className="rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-slate-100 hover:bg-slate-700" href={`/laws/${next.number}`}>
          Next Law {'->'}
        </Link>
      </div>
    </div>
  );
}
