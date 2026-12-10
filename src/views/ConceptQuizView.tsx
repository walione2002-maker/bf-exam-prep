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
          Test your conceptual understanding and quick manual formula reasoning across TVM, Risk &amp; CAPM, Stocks &amp; FCF, Cost of Capital (WACC), Capital Budgeting, and 2017 TCJA textbook rules.
        </p>
      </div>

      <QuizEngine questions={QUIZ_QUESTIONS} />
    </div>
  );
}
