import { HelpCircle } from 'lucide-react';
import { QuizEngine } from '../components/QuizEngine';
import { QUIZ_QUESTIONS } from '../data/modules/quizData';

export function ConceptQuizView() {
  return (
    <div className="w-full min-w-0 space-y-8 pb-16">
      <div className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#111114] p-6 sm:p-7 space-y-2.5">
        <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-xs font-mono uppercase tracking-wider">
          <HelpCircle className="w-4 h-4" />
          {QUIZ_QUESTIONS.length} Conceptual &amp; Formula Questions
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-zinc-100">
          Concept &amp; Manual Formula Quiz
        </h2>
        <p className="text-base text-slate-600 dark:text-zinc-300 leading-[1.7] max-w-4xl">
          Taken from Brigham &amp; Houston 15e: test your conceptual understanding and manual formula reasoning across TVM (Ch 5), Risk &amp; CAPM (Ch 8), Stocks &amp; FCF (Ch 9), Cost of Capital / WACC (Ch 10), Capital Budgeting (Ch 11 + Sec 12-7), and Financial Statements, 2017 Taxes, FCF &amp; Ratios (Ch 3–4 &amp; App. 12A).
        </p>
      </div>

      <QuizEngine questions={QUIZ_QUESTIONS} />
    </div>
  );
}
