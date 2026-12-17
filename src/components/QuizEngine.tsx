import { useMemo, useState } from 'react';
import {
  Award,
  Calculator,
  CheckCircle2,
  KeyRound,
  ListOrdered,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { useProgress } from '../hooks/useProgress';
import type { QuizQuestion, QuizTopic } from '../types';
import { GlossaryText, InlineQuickTips } from './GlossaryText';
import { MathBlock } from './MathBlock';

interface QuizEngineProps {
  questions: QuizQuestion[];
}

type TopicFilter = 'All' | QuizTopic;
type QuizCardTab = 'solve' | 'answer' | 'working';

const TOPICS: TopicFilter[] = [
  'All',
  'TVM',
  'Tax, FCF & Ratios',
  'Risk & Return',
  'Stocks & FCF',
  'Cost of Capital',
  'Capital Budgeting',
];

export function QuizEngine({ questions }: QuizEngineProps) {
  const { progress, recordQuizCorrect } = useProgress();
  const [topicFilter, setTopicFilter] = useState<TopicFilter>('All');
  const [unmasteredOnly, setUnmasteredOnly] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [tabs, setTabs] = useState<Record<string, QuizCardTab>>({});

  const visibleQuestions = useMemo(
    () =>
      questions.filter((q) => {
        if (topicFilter !== 'All' && q.topic !== topicFilter) return false;
        if (unmasteredOnly && progress.quizCorrectIds.includes(q.id)) return false;
        return true;
      }),
    [questions, topicFilter, unmasteredOnly, progress.quizCorrectIds]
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

  const setCardTab = (qId: string, tab: QuizCardTab) => {
    setTabs((prev) => ({ ...prev, [qId]: tab }));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header Stats & Topic Filters */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#181C25] border border-[#E6E1D6] dark:border-[#282E3D] space-y-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {TOPICS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTopicFilter(t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                topicFilter === t
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-[#FBF9F5] dark:bg-[#13161E] text-[#57534E] dark:text-[#A1A7B5] border-[#E6E1D6] dark:border-[#282E3D] hover:text-[#1C1917] dark:hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-[#EDE9DF] dark:border-[#242938]">
          <button
            type="button"
            onClick={() => setUnmasteredOnly((u) => !u)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              unmasteredOnly
                ? 'bg-indigo-600 border-indigo-600 text-white'
                : 'bg-[#FBF9F5] dark:bg-[#13161E] border-[#E6E1D6] dark:border-[#282E3D] text-[#57534E] dark:text-[#A1A7B5]'
            }`}
          >
            {unmasteredOnly ? 'Showing Unmastered' : 'Hide Mastered'} ({progress.quizCorrectIds.length}/{questions.length})
          </button>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 text-xs font-mono px-3 py-1.5 rounded-lg bg-[#FBF9F5] dark:bg-[#13161E] border border-[#E6E1D6] dark:border-[#282E3D] text-[#1C1917] dark:text-[#EAEDF3] tabular-nums">
              <Award className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>
                Score: <strong>{correctCount}</strong> / {answeredCount} answered
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                setAnswers({});
                setTabs({});
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-[#13161E] hover:bg-[#F7F5F0] dark:hover:bg-[#1F2430] border border-[#E6E1D6] dark:border-[#282E3D] text-xs text-[#57534E] dark:text-[#A1A7B5] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>

      {/* Questions List (Comfortable Single-Column Study Flow) */}
      <div className="space-y-5">
        {visibleQuestions.length === 0 ? (
          <div className="p-10 rounded-2xl border border-[#E6E1D6] dark:border-[#282E3D] bg-white dark:bg-[#181C25] text-center text-sm text-[#57534E] dark:text-[#A1A7B5]">
            All questions in this topic are already mastered! Turn off &ldquo;Hide Mastered&rdquo; to review them again.
          </div>
        ) : (
          visibleQuestions.map((q, idx) => {
            const picked = answers[q.id];
            const isAnswered = picked !== undefined;
            const isCorrect = picked === q.correctIndex;
            const previouslyMastered = progress.quizCorrectIds.includes(q.id);
            const tab: QuizCardTab = tabs[q.id] ?? 'solve';

            return (
              <div
                key={q.id}
                className="rounded-2xl border border-[#E6E1D6] dark:border-[#282E3D] bg-white dark:bg-[#181C25] overflow-hidden shadow-2xs"
              >
                {/* Header with Tabs */}
                <div className="px-5 py-3.5 bg-[#FBF9F5] dark:bg-[#14171F] border-b border-[#E6E1D6] dark:border-[#282E3D] flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-[#EFECE4] dark:bg-[#232836] text-xs font-mono font-semibold text-[#44403C] dark:text-[#C8CDD8]">
                      Q{idx + 1}
                    </span>
                    <span className="text-xs font-medium px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-500/15 text-indigo-800 dark:text-indigo-300">
                      {q.topic}
                    </span>
                    <span
                      className={`text-[11px] font-mono px-2 py-0.5 rounded ${
                        q.difficulty === 'Exam Trap'
                          ? 'bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300'
                          : q.difficulty === 'Calculation'
                            ? 'bg-teal-50 dark:bg-teal-500/15 text-teal-800 dark:text-teal-300'
                            : 'bg-[#EDEAE2] dark:bg-[#232836] text-[#57534E] dark:text-[#A1A7B5]'
                      }`}
                    >
                      {q.difficulty}
                    </span>
                    {isAnswered ? (
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-semibold ${
                          isCorrect
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-rose-700 dark:text-rose-400'
                        }`}
                      >
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" /> Correct
                          </>
                        ) : (
                          <>
                            <XCircle className="w-3.5 h-3.5" /> Incorrect
                          </>
                        )}
                      </span>
                    ) : previouslyMastered ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Mastered
                      </span>
                    ) : null}
                  </div>

                  {/* Solve | Know Answer | Show Working */}
                  <div className="inline-flex items-center p-0.5 rounded-xl bg-[#EFECE4] dark:bg-[#11141B] border border-[#E6E1D6] dark:border-[#282E3D] gap-0.5">
                    <button
                      type="button"
                      onClick={() => setCardTab(q.id, 'solve')}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                        tab === 'solve'
                          ? 'bg-white dark:bg-[#232836] text-[#1C1917] dark:text-white shadow-2xs'
                          : 'text-[#57534E] dark:text-[#9CA3B2]'
                      }`}
                    >
                      <Calculator className="w-3 h-3" />
                      <span>Solve</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setCardTab(q.id, 'answer')}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                        tab === 'answer'
                          ? 'bg-amber-600 text-white shadow-2xs'
                          : 'text-[#57534E] dark:text-[#9CA3B2]'
                      }`}
                    >
                      <KeyRound className="w-3 h-3" />
                      <span>Know Answer</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setCardTab(q.id, 'working')}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                        tab === 'working'
                          ? 'bg-indigo-600 text-white shadow-2xs'
                          : 'text-[#57534E] dark:text-[#9CA3B2]'
                      }`}
                    >
                      <ListOrdered className="w-3 h-3" />
                      <span>Show Working</span>
                    </button>
                  </div>
                </div>

                <div className="p-5 sm:p-6 space-y-4">
                  <h4 className="text-[15.5px] font-medium text-[#1C1917] dark:text-[#EAEDF3] leading-[1.75]">
                    <GlossaryText text={q.question} />
                  </h4>
                  <InlineQuickTips text={q.question} excludeLatex={q.formulaLatex} />

                  {q.formulaLatex && (
                    <div className="p-3.5 rounded-xl bg-[#FBF9F5] dark:bg-[#13161E] border border-[#E6E1D6] dark:border-[#282E3D] overflow-x-auto">
                      <MathBlock latex={q.formulaLatex} display />
                    </div>
                  )}

                  {tab === 'solve' && (
                    <div className="space-y-3">
                      <div className="space-y-2">
                        {q.options.map((opt, optIdx) => {
                          const isThisPicked = picked === optIdx;
                          const isThisCorrect = optIdx === q.correctIndex;

                          let style =
                            'bg-[#FBF9F5] dark:bg-[#13161E] border-[#E6E1D6] dark:border-[#282E3D] text-[#1C1917] dark:text-[#D9DEE8] hover:border-indigo-300 dark:hover:border-indigo-500/40';
                          if (isAnswered) {
                            if (isThisCorrect) {
                              style =
                                'bg-emerald-50/80 dark:bg-emerald-950/25 border-emerald-400 dark:border-emerald-500/50 text-emerald-950 dark:text-emerald-100';
                            } else if (isThisPicked) {
                              style =
                                'bg-rose-50/80 dark:bg-rose-950/25 border-rose-400 dark:border-rose-500/50 text-rose-950 dark:text-rose-100';
                            } else {
                              style =
                                'bg-[#FBF9F5]/60 dark:bg-[#13161E]/60 border-[#EDE9DF] dark:border-[#242938] text-[#78716C] dark:text-[#7D8596]';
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
                              <span className="font-mono font-bold text-[#78716C] dark:text-[#8E95A5] shrink-0">
                                {String.fromCharCode(65 + optIdx)}.
                              </span>
                              <span className="leading-[1.6]">
                                <GlossaryText text={opt} interactiveClick={false} />
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {isAnswered && (
                        <div className="p-4 rounded-xl bg-[#FBF9F5] dark:bg-[#13161E] border border-[#E6E1D6] dark:border-[#282E3D] text-sm text-[#44403C] dark:text-[#C8CDD8] leading-[1.7]">
                          <strong className="text-indigo-700 dark:text-indigo-300">
                            Working / Explanation:
                          </strong>{' '}
                          <GlossaryText text={q.explanation} />
                        </div>
                      )}
                    </div>
                  )}

                  {tab === 'answer' && (
                    <div className="rounded-xl bg-[#FFFBEB]/85 dark:bg-[#1C1912] border border-amber-200 dark:border-amber-500/30 p-4 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                          <KeyRound className="w-3.5 h-3.5" />
                          Exact Answer Key
                        </span>
                        <button
                          type="button"
                          onClick={() => setCardTab(q.id, 'working')}
                          className="text-xs font-semibold text-indigo-700 dark:text-indigo-300 hover:underline cursor-pointer"
                        >
                          Show Working →
                        </button>
                      </div>
                      <div className="p-3.5 rounded-lg bg-white dark:bg-[#14171F] border border-amber-200/80 dark:border-amber-500/25 flex items-start gap-2.5">
                        <span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-500/20 font-mono text-xs font-bold text-emerald-800 dark:text-emerald-300 shrink-0">
                          {String.fromCharCode(65 + q.correctIndex)}
                        </span>
                        <span className="text-sm font-medium text-[#1C1917] dark:text-[#EAEDF3] leading-relaxed">
                          {q.options[q.correctIndex]}
                        </span>
                      </div>
                    </div>
                  )}

                  {tab === 'working' && (
                    <div className="rounded-xl bg-[#FBF9F5] dark:bg-[#13161E] border border-indigo-200/90 dark:border-indigo-500/30 p-4 space-y-2.5">
                      <div className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300 flex items-center gap-1.5">
                        <ListOrdered className="w-4 h-4" />
                        <span>Step-by-Step Working &amp; Logic</span>
                      </div>
                      <div className="p-3.5 rounded-lg bg-white dark:bg-[#181C25] border border-[#E6E1D6] dark:border-[#282E3D] space-y-2">
                        <div className="text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                          Answer: Option {String.fromCharCode(65 + q.correctIndex)} — {q.options[q.correctIndex]}
                        </div>
                        <p className="text-sm text-[#44403C] dark:text-[#C8CDD8] leading-[1.75]">
                          <GlossaryText text={q.explanation} />
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
