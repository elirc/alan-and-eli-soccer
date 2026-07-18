import { ReactNode } from 'react';
import { LawNavigation } from '@/components/law-page/LawNavigation';

interface LawPageLayoutProps {
  currentLawNumber: number;
  title: string;
  children: ReactNode;
}

export function LawPageLayout({ currentLawNumber, title, children }: LawPageLayoutProps) {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <LawNavigation currentLawNumber={currentLawNumber} position="top" />

        <header className="mt-6 rounded-xl border border-slate-700 bg-slate-800/70 p-4">
          <h1 className="text-xl font-bold sm:text-2xl">
            Law {currentLawNumber}: {title}
          </h1>
        </header>

        <section className="mt-6">{children}</section>

        <LawNavigation currentLawNumber={currentLawNumber} position="bottom" />
      </div>
    </main>
  );
}
