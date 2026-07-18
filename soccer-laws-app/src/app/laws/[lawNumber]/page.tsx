import Link from 'next/link';
import { LawLearningPage } from '@/components/law-page/LawLearningPage';
import { LawPageLayout } from '@/components/law-page/LawPageLayout';
import { laws } from '@/data/laws';

interface LawPageProps {
  params: Promise<{ lawNumber: string }>;
}

export default async function LawPage({ params }: LawPageProps) {
  const resolvedParams = await params;
  const lawNumber = Number.parseInt(resolvedParams.lawNumber, 10);

  if (Number.isNaN(lawNumber) || lawNumber < 1 || lawNumber > 17) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-slate-50">
        <div className="w-full max-w-lg rounded-xl border border-slate-700 bg-slate-800 p-6 text-center">
          <h1 className="text-2xl font-bold">Invalid Law Number</h1>
          <p className="mt-3 text-slate-300">Choose a law from 1 to 17.</p>
          <Link href="/" className="mt-4 inline-block rounded-md border border-slate-600 bg-slate-900 px-4 py-2 text-sm hover:bg-slate-700">
            Back to Field
          </Link>
        </div>
      </main>
    );
  }

  const law = laws.find((item) => item.number === lawNumber);
  if (!law) {
    return null;
  }

  return (
    <LawPageLayout currentLawNumber={law.number} title={law.title}>
      <LawLearningPage law={law} />
    </LawPageLayout>
  );
}
