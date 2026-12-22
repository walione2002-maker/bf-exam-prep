import { HelpCircle } from 'lucide-react';
import { QuizEngine } from '../components/QuizEngine';
import { QUIZ_QUESTIONS } from '../data/modules/quizData';

export function ConceptQuizView() {
  return (
    <div className="w-full min-w-0 space-y-8 pb-16">
      <div className="rounded-xl border border-indigo-200/80 dark:border-indigo-500/25 border-t-4 border-t-indigo-500 bg-white dark:bg-[#111520] p-6 sm:p-7 space-y-2.5">
        <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-400 text-xs font-mono font-semibold uppercase tracking-wider">
          <HelpCircle className="w-4 h-4" />
          {QUIZ_QUESTIONS.length} Conceptual &amp; Formula Questions
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-zinc-100">
          Concept &amp; Manual Formula Quiz
        </h2>
        <p className="text-base text-slate-600 dark:text-zinc-300 leading-[1.7] max-w-4xl">
          Strictly from <strong className="text-slate-900 dark:text-zinc-100">Brigham &amp; Houston 15e</strong>: test your conceptual understanding and manual formula reasoning across Ch 5 (TVM), Ch 8 (Risk &amp; Rates of Return), Ch 9 (Stocks &amp; Valuation incl. Sec. 9-7 &amp; App. 9A), Ch 10 (Cost of Capital), and Ch 11 (Basics of Capital Budgeting).
        </p>
      </div>

      <QuizEngine questions={QUIZ_QUESTIONS} />
    </div>
  );
}
