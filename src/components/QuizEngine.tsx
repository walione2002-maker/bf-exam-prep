import { useMemo, useState } from 'react';
import { Award, CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import { useProgress } from '../hooks/useProgress';
import type { QuizQuestion, QuizTopic } from '../types';
import { MathBlock } from './MathBlock';

interface QuizEngineProps {
  questions: QuizQuestion[];
}

type TopicFilter = 'All' | QuizTopic;

const TOPICS: TopicFilter[] = [
  'All',
  'TVM',
  'Risk & Return',
  'Stocks & FCF',
  'Cost of Capital',
  'Capital Budgeting',
  'Tax, FCF & Ratios',
];

export function QuizEngine({ questions }: QuizEngineProps) {
  const { recordQuizCorrect } = useProgress();
  const [topicFilter, setTopicFilter] = useState<TopicFilter>('All');
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const visibleQuestions = useMemo(
    () =>
      topicFilter === 'All'
        ? questions
        : questions.filter((q) => q.topic === topicFilter),
    [questions, topicFilter]
  );

  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.filter((q) => answers[q.id] === q.correctIndex).length;

  const selectAnswer = (q: QuizQuestion, optionIdx: number) => {
    if (answers[q.id] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [q.id]: optionIdx }));
    if (optionIdx === q.correctIndex) {
      recordQuizCorrect([q.id]);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header Stats & Topic Filters */}
      <div className="p-4 rounded-xl bg-white dark:bg-[#111114] border border-slate-200 dark:border-[#27272A] flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {TOPICS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTopicFilter(t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                topicFilter === t
                  ? 'bg-emerald-50 dark:bg-emerald-600/20 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-500/40'
                  : 'bg-slate-50 dark:bg-[#09090B] text-slate-600 dark:text-zinc-400 border-slate-200 dark:border-[#27272A] hover:text-slate-900 dark:hover:text-zinc-200'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-xs font-mono px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A] text-slate-700 dark:text-zinc-200 tabular-nums">
            <Award className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>
              Score:{' '}
              <strong className="text-emerald-700 dark:text-emerald-400">
                {correctCount}
              </strong>{' '}
              / {answeredCount} answered ({questions.length} total)
            </span>
          </div>

          <button
            type="button"
            onClick={() => setAnswers({})}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-[#18181D] dark:hover:bg-zinc-800 border border-slate-200 dark:border-[#27272A] text-xs text-slate-700 dark:text-zinc-300 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Session</span>
          </button>
        </div>
      </div>

      {/* Questions List */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {visibleQuestions.map((q, idx) => {
          const picked = answers[q.id];
          const isAnswered = picked !== undefined;
          const isCorrect = picked === q.correctIndex;

          return (
            <div
              key={q.id}
              className="rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#111114] p-5 sm:p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-[#18181D] text-xs font-mono text-slate-600 dark:text-zinc-400">
                    Q{idx + 1}
                  </span>
                  <span className="text-xs font-medium px-2 py-0.5 rounded bg-cyan-50 dark:bg-cyan-500/10 text-cyan-700 dark:text-cyan-300">
                    {q.topic}
                  </span>
                  <span
                    className={`text-[11px] font-mono px-2 py-0.5 rounded ${
                      q.difficulty === 'Exam Trap'
                        ? 'bg-amber-50 dark:bg-amber-500/10 text-amber-800 dark:text-amber-300'
                        : q.difficulty === 'Calculation'
                          ? 'bg-violet-50 dark:bg-violet-500/10 text-violet-700 dark:text-violet-300'
                          : 'bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-300'
                    }`}
                  >
                    {q.difficulty}
                  </span>
                </div>

                {isAnswered && (
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-semibold ${
                      isCorrect
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-rose-700 dark:text-rose-400'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" /> Correct
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" /> Incorrect
                      </>
                    )}
                  </span>
                )}
              </div>

              <h4 className="text-[15.5px] font-medium text-slate-900 dark:text-[#F4F4F5] leading-[1.7]">
                {q.question}
              </h4>

              {q.formulaLatex && (
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A] overflow-x-auto">
                  <MathBlock latex={q.formulaLatex} display />
                </div>
              )}

              <div className="space-y-2.5">
                {q.options.map((opt, optIdx) => {
                  const isThisPicked = picked === optIdx;
                  const isThisCorrect = optIdx === q.correctIndex;

                  let style =
                    'bg-slate-50 dark:bg-[#09090B] border-slate-200 dark:border-[#27272A] text-slate-700 dark:text-zinc-300 hover:border-slate-400 dark:hover:border-zinc-600 hover:text-slate-900 dark:hover:text-[#F4F4F5]';
                  if (isAnswered) {
                    if (isThisCorrect) {
                      style =
                        'bg-emerald-50 dark:bg-emerald-950/35 border-emerald-400 dark:border-emerald-500/60 text-emerald-900 dark:text-emerald-200';
                    } else if (isThisPicked) {
                      style =
                        'bg-rose-50 dark:bg-rose-950/35 border-rose-400 dark:border-rose-500/60 text-rose-900 dark:text-rose-200';
                    } else {
                      style =
                        'bg-slate-50/50 dark:bg-[#09090B] border-slate-200/70 dark:border-[#27272A]/60 text-slate-400 dark:text-zinc-500';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => selectAnswer(q, optIdx)}
                      className={`w-full min-h-[44px] p-3.5 rounded-xl border text-left text-sm transition-colors flex items-start gap-3 ${
                        isAnswered ? 'cursor-default' : 'cursor-pointer'
                      } ${style}`}
                    >
                      <span className="font-mono font-bold text-slate-400 dark:text-zinc-500 shrink-0">
                        {String.fromCharCode(65 + optIdx)}.
                      </span>
                      <span className="leading-[1.6]">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div className="p-4 rounded-xl bg-cyan-50/70 dark:bg-[#0E1318] border border-cyan-200 dark:border-cyan-500/30 text-[15px] text-slate-700 dark:text-zinc-200 flex items-start gap-3 leading-[1.7]">
                  <HelpCircle className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0 mt-1" />
                  <div>
                    <strong className="text-cyan-800 dark:text-cyan-300">
                      Explanation:
                    </strong>{' '}
                    {q.explanation}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
