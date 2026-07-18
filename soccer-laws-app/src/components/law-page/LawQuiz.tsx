'use client';

import { useMemo, useState } from 'react';
import { QuizQuestion } from '@/types';

interface LawQuizProps {
  questions: QuizQuestion[];
}

export function LawQuiz({ questions }: LawQuizProps) {
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const score = useMemo(() => {
    return questions.reduce((total, question, index) => {
      return answers[index] === question.answerIndex ? total + 1 : total;
    }, 0);
  }, [answers, questions]);

  const answeredCount = Object.keys(answers).length;

  return (
    <section className="rounded-xl border border-slate-700 bg-slate-800 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold">Quick Check</h2>
          <p className="mt-1 text-sm text-slate-300">Answer the match-control question, then read the explanation.</p>
        </div>
        <div className="rounded-md border border-slate-600 bg-slate-900 px-3 py-2 text-sm text-slate-200">
          Score {score}/{questions.length}
        </div>
      </div>

      <div className="mt-4 space-y-4">
        {questions.map((question, questionIndex) => {
          const selected = answers[questionIndex];
          const isAnswered = selected !== undefined;

          return (
            <article key={question.question} className="rounded-lg border border-slate-700 bg-slate-900 p-4">
              <h3 className="text-sm font-semibold text-slate-100">{question.question}</h3>
              <div className="mt-3 grid gap-2">
                {question.options.map((option, optionIndex) => {
                  const correct = optionIndex === question.answerIndex;
                  const chosen = selected === optionIndex;
                  const revealedClass = !isAnswered
                    ? 'border-slate-700 bg-slate-800 text-slate-100 hover:bg-slate-700'
                    : correct
                      ? 'border-emerald-400 bg-emerald-500/15 text-emerald-100'
                      : chosen
                        ? 'border-rose-400 bg-rose-500/15 text-rose-100'
                        : 'border-slate-700 bg-slate-800 text-slate-400';

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setAnswers((current) => ({ ...current, [questionIndex]: optionIndex }))}
                      className={`rounded-md border px-3 py-2 text-left text-sm ${revealedClass}`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
              {isAnswered ? <p className="mt-3 text-sm leading-6 text-slate-300">{question.explanation}</p> : null}
            </article>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-700 pt-4">
        <p className="text-sm text-slate-300">
          {answeredCount === questions.length ? 'Complete. Revisit it after watching a match.' : `${answeredCount} answered`}
        </p>
        <button
          type="button"
          onClick={() => setAnswers({})}
          className="rounded-md border border-slate-600 bg-slate-900 px-3 py-2 text-sm text-slate-100 hover:bg-slate-800"
        >
          Reset
        </button>
      </div>
    </section>
  );
}
