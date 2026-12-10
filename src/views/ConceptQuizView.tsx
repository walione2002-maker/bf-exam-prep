import { HelpCircle } from 'lucide-react';
import { QuizEngine } from '../components/QuizEngine';
import { QUIZ_QUESTIONS } from '../data/modules/quizData';

export function ConceptQuizView() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      <div className="rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#111114] p-6 sm:p-7 space-y-2.5">
        <div className="flex items-center gap-2 text-cyan-700 dark:text-cyan-400 text-xs font-mono uppercase tracking-wider">
          <HelpCircle className="w-4 h-4" />
          {QUIZ_QUESTIONS.length} Conceptual &amp; Formula Questions
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-[#F4F4F5]">
          Concept &amp; Formula Rapid-Fire Quiz
        </h2>
        <p className="text-[15.5px] text-slate-600 dark:text-zinc-300 leading-[1.7] max-w-3xl">
          Test your conceptual accuracy and quick numerical intuition across TVM, Risk &amp; CAPM, Stocks &amp; FCF, Cost of Capital (WACC), Capital Budgeting, and 2017 TCJA textbook rules.
        </p>
      </div>

      <QuizEngine questions={QUIZ_QUESTIONS} />
    </div>
  );
}
