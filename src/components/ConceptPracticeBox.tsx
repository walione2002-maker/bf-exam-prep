import { memo, useState } from 'react';
import {
  ArrowUpRight,
  BookMarked,
  Calculator,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileText,
  KeyRound,
  Lightbulb,
  ListOrdered,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { useProgress } from '../hooks/useProgress';
import type { ConceptPractice, ConceptWalkthrough } from '../types';
import { formatPartValue } from '../utils/format';
import { GlossaryText, InlineQuickTips, MathOnlyText } from './GlossaryText';
import { MathBlock } from './MathBlock';

interface ConceptPracticeBoxProps {
  conceptId?: string;
  conceptTitle: string;
  practice: ConceptPractice;
  walkthroughs?: ConceptWalkthrough[];
  activeQuestionType?: 'mcq' | 'numerical';
  onSelectQuestionType?: (type: 'mcq' | 'numerical') => void;
  activeDrillIndex?: number;
  onSelectDrillIndex?: (index: number) => void;
  onJumpToExample?: (exampleIndex: number) => void;
}

type QuestionTab = 'solve' | 'answer' | 'working';

function parseNum(raw: string): number {
  const cleaned = raw.replace(/[$,%\s,]/g, '').trim();
  if (!cleaned) return NaN;
  return Number(cleaned);
}

export const ConceptPracticeBox = memo(function ConceptPracticeBox({
  conceptId,
  conceptTitle,
  practice,
  walkthroughs = [],
  activeQuestionType,
  onSelectQuestionType,
  activeDrillIndex,
  onSelectDrillIndex,
  onJumpToExample,
}: ConceptPracticeBoxProps) {
  const { solvedConceptCheckSet, recordConceptCheckPass } = useProgress();
  const [internalQuestionType, setInternalQuestionType] = useState<'mcq' | 'numerical'>('mcq');
  const [internalDrillIdx, setInternalDrillIdx] = useState(0);

  const questionType = activeQuestionType ?? internalQuestionType;
  const setQuestionType = (next: 'mcq' | 'numerical') => {
    if (onSelectQuestionType) onSelectQuestionType(next);
    else setInternalQuestionType(next);
  };

  const numericals = practice.numericals;
  const safeDrillIdx = Math.min(
    Math.max(0, activeDrillIndex ?? internalDrillIdx),
    Math.max(0, numericals.length - 1)
  );
  const setDrillIdx = (next: number) => {
    const clamped = Math.min(Math.max(0, next), Math.max(0, numericals.length - 1));
    if (onSelectDrillIndex) onSelectDrillIndex(clamped);
    else setInternalDrillIdx(clamped);
  };

  // MCQ state
  const [mcqTab, setMcqTab] = useState<QuestionTab>('solve');
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const { mcq } = practice;
  const numerical = numericals[safeDrillIdx];
  const mcqAnswered = selectedOption !== null;
  const mcqCorrect = selectedOption === mcq.correctIndex;
  const mcqSaved = solvedConceptCheckSet.has(mcq.id);

  // Per-drill state so switching between Drill 1..5 preserves student inputs
  const [numTabs, setNumTabs] = useState<Record<string, QuestionTab>>({});
  const [valuesByDrill, setValuesByDrill] = useState<Record<string, Record<string, string>>>({});
  const [checkedByDrill, setCheckedByDrill] = useState<Record<string, boolean>>({});
  const [hintsByDrill, setHintsByDrill] = useState<Record<string, boolean>>({});

  const solvedDrillsCount = numericals.filter((d) =>
    solvedConceptCheckSet.has(d.id)
  ).length;
  const allDrillsSolved = numericals.length > 0 && solvedDrillsCount === numericals.length;

  const numTab: QuestionTab = numerical ? (numTabs[numerical.id] ?? 'solve') : 'solve';
  const values = numerical ? (valuesByDrill[numerical.id] ?? {}) : {};
  const checked = numerical ? !!checkedByDrill[numerical.id] : false;
  const showHints = numerical ? !!hintsByDrill[numerical.id] : false;
  const numSaved = numerical ? solvedConceptCheckSet.has(numerical.id) : false;

  const handleSelectOption = (idx: number) => {
    setSelectedOption(idx);
    if (idx === mcq.correctIndex) {
      recordConceptCheckPass(mcq.id);
    }
  };

  const results = numerical
    ? numerical.parts.map((part) => {
        const num = parseNum(values[part.id] ?? '');
        const isCorrect =
          Number.isFinite(num) && Math.abs(num - part.expected) <= part.tolerance;
        return { part, isCorrect };
      })
    : [];

  const correctCount = results.filter((r) => r.isCorrect).length;
  const allCorrect =
    !!numerical &&
    correctCount === numerical.parts.length &&
    numerical.parts.length > 0;

  const handleCheckNumerical = () => {
    if (!numerical) return;
    setCheckedByDrill((prev) => ({ ...prev, [numerical.id]: true }));
    if (allCorrect) {
      recordConceptCheckPass(numerical.id);
    }
  };

  const handleResetNumerical = () => {
    if (!numerical) return;
    setValuesByDrill((prev) => ({ ...prev, [numerical.id]: {} }));
    setCheckedByDrill((prev) => ({ ...prev, [numerical.id]: false }));
  };

  const activeSubTab = questionType === 'mcq' ? mcqTab : numTab;
  const setActiveSubTab = (tab: QuestionTab) => {
    if (questionType === 'mcq') setMcqTab(tab);
    else if (numerical) setNumTabs((prev) => ({ ...prev, [numerical.id]: tab }));
  };

  const matchedExample =
    numerical &&
    numerical.matchedExampleIndex !== undefined &&
    numerical.matchedExampleIndex >= 0 &&
    numerical.matchedExampleIndex < walkthroughs.length
      ? {
          index: numerical.matchedExampleIndex,
          item: walkthroughs[numerical.matchedExampleIndex],
        }
      : null;

  return (
    <div
      id={conceptId ? `${conceptId}-practice` : undefined}
      className="scroll-mt-24 rounded-2xl border border-[#E6E1D6] dark:border-[#282E3D] bg-white dark:bg-[#181C25] shadow-2xs overflow-hidden"
    >
      {/* Top Switcher Bar: Question Type (Concept MCQ vs Numerical Drills) + Mode Tabs */}
      <div className="px-5 py-3.5 border-b border-[#E6E1D6] dark:border-[#282E3D] bg-[#FBF9F5] dark:bg-[#14171F] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono uppercase tracking-wider text-[#78716C] dark:text-[#8E95A5]">
            Practice · {conceptTitle.split('(')[0].trim()}
          </span>
          <div className="inline-flex items-center p-0.5 rounded-lg bg-[#EFECE4] dark:bg-[#11141B] border border-[#E6E1D6] dark:border-[#282E3D]">
            <button
              type="button"
              onClick={() => setQuestionType('mcq')}
              className={`px-3 py-1 rounded-md text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                questionType === 'mcq'
                  ? 'bg-white dark:bg-[#232836] text-[#1C1917] dark:text-white shadow-2xs'
                  : 'text-[#57534E] dark:text-[#9CA3B2] hover:text-[#1C1917] dark:hover:text-white'
              }`}
            >
              <span>Concept MCQ</span>
              {(mcqSaved || (mcqAnswered && mcqCorrect)) && (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setQuestionType('numerical')}
              className={`px-3 py-1 rounded-md text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                questionType === 'numerical'
                  ? 'bg-white dark:bg-[#232836] text-[#1C1917] dark:text-white shadow-2xs'
                  : 'text-[#57534E] dark:text-[#9CA3B2] hover:text-[#1C1917] dark:hover:text-white'
              }`}
            >
              <span>
                Numerical Drills ({solvedDrillsCount}/{numericals.length})
              </span>
              {allDrillsSolved && (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              )}
            </button>
          </div>
        </div>

        {/* Solve | Know Answer | Show Working Tabs */}
        <div
          role="tablist"
          aria-label="Practice mode tabs"
          className="inline-flex items-center p-1 rounded-xl bg-[#EFECE4] dark:bg-[#11141B] border border-[#E6E1D6] dark:border-[#282E3D] gap-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeSubTab === 'solve'}
            onClick={() => setActiveSubTab('solve')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              activeSubTab === 'solve'
                ? 'bg-white dark:bg-[#232836] text-[#1C1917] dark:text-white shadow-2xs'
                : 'text-[#57534E] dark:text-[#9CA3B2] hover:text-[#1C1917] dark:hover:text-white'
            }`}
          >
            <Calculator className="w-3.5 h-3.5" />
            <span>Solve</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeSubTab === 'answer'}
            onClick={() => setActiveSubTab('answer')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              activeSubTab === 'answer'
                ? 'bg-amber-600 text-white shadow-2xs'
                : 'text-[#57534E] dark:text-[#9CA3B2] hover:text-amber-700 dark:hover:text-amber-300'
            }`}
          >
            <KeyRound className="w-3.5 h-3.5" />
            <span>Know Answer</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeSubTab === 'working'}
            onClick={() => setActiveSubTab('working')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              activeSubTab === 'working'
                ? 'bg-indigo-600 text-white shadow-2xs'
                : 'text-[#57534E] dark:text-[#9CA3B2] hover:text-indigo-700 dark:hover:text-indigo-300'
            }`}
          >
            <ListOrdered className="w-3.5 h-3.5" />
            <span>Show Working</span>
          </button>
        </div>
      </div>

      {/* QUESTION TYPE 1: CONCEPT CHECK MCQ */}
      {questionType === 'mcq' && (
        <div className="p-5 sm:p-6 space-y-4">
          <div className="space-y-2 max-w-[74ch]">
            <p className="text-[15.5px] font-medium text-[#1C1917] dark:text-[#EAEDF3] leading-[1.7]">
              <GlossaryText text={mcq.question} />
            </p>
            <InlineQuickTips text={mcq.question} />
          </div>

          {mcqTab === 'solve' && (
            <div className="space-y-3">
              <div className="space-y-2">
                {mcq.options.map((opt, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrectChoice = idx === mcq.correctIndex;

                  let btnStyle =
                    'bg-[#FBF9F5] dark:bg-[#13161E] border-[#E6E1D6] dark:border-[#282E3D] hover:border-indigo-300 dark:hover:border-indigo-500/40 text-[#1C1917] dark:text-[#D9DEE8]';
                  if (mcqAnswered) {
                    if (isCorrectChoice) {
                      btnStyle =
                        'bg-emerald-50/80 dark:bg-emerald-950/25 border-emerald-400 dark:border-emerald-500/50 text-emerald-950 dark:text-emerald-100';
                    } else if (isSelected) {
                      btnStyle =
                        'bg-rose-50/80 dark:bg-rose-950/25 border-rose-400 dark:border-rose-500/50 text-rose-950 dark:text-rose-100';
                    } else {
                      btnStyle =
                        'bg-[#FBF9F5]/60 dark:bg-[#13161E]/60 border-[#EDE9DF] dark:border-[#242938] text-[#78716C] dark:text-[#7D8596]';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-colors flex items-start gap-3 cursor-pointer ${btnStyle}`}
                    >
                      <span className="font-mono text-xs font-bold mt-0.5 text-[#78716C] dark:text-[#8E95A5] shrink-0">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      <span className="flex-1 leading-relaxed">
                        <GlossaryText text={opt} interactiveClick={false} />
                      </span>
                      {mcqAnswered && isCorrectChoice && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      )}
                      {mcqAnswered && isSelected && !isCorrectChoice && (
                        <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>

              {mcqAnswered && (
                <div className="p-4 rounded-xl bg-[#FBF9F5] dark:bg-[#13161E] border border-[#E6E1D6] dark:border-[#282E3D] space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`text-xs font-semibold ${
                        mcqCorrect
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-rose-700 dark:text-rose-400'
                      }`}
                    >
                      {mcqCorrect ? 'Correct!' : 'Not quite — review the working:'}
                    </span>
                    <div className="flex items-center gap-3">
                      {!mcqCorrect && (
                        <button
                          type="button"
                          onClick={() => setSelectedOption(null)}
                          className="text-xs font-medium text-[#57534E] dark:text-[#A1A7B5] hover:text-[#1C1917] dark:hover:text-white cursor-pointer"
                        >
                          Try Again
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setQuestionType('numerical')}
                        className="text-xs font-semibold text-indigo-700 dark:text-indigo-300 hover:underline cursor-pointer"
                      >
                        Go to Numerical Drills ({numericals.length}) →
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-[#44403C] dark:text-[#C8CDD8] leading-[1.7]">
                    <GlossaryText text={mcq.explanation} />
                  </p>
                </div>
              )}
            </div>
          )}

          {mcqTab === 'answer' && (
            <div className="rounded-xl bg-[#FFFBEB]/85 dark:bg-[#1C1912] border border-amber-200 dark:border-amber-500/30 p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                  <KeyRound className="w-3.5 h-3.5" />
                  Correct Option
                </span>
                <button
                  type="button"
                  onClick={() => setMcqTab('working')}
                  className="text-xs font-semibold text-indigo-700 dark:text-indigo-300 hover:underline cursor-pointer"
                >
                  Show Working →
                </button>
              </div>
              <div className="p-3.5 rounded-lg bg-white dark:bg-[#14171F] border border-amber-200/80 dark:border-amber-500/25 flex items-start gap-2.5">
                <span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-500/20 font-mono text-xs font-bold text-emerald-800 dark:text-emerald-300 shrink-0">
                  {String.fromCharCode(65 + mcq.correctIndex)}
                </span>
                <span className="text-sm font-medium text-[#1C1917] dark:text-[#EAEDF3] leading-relaxed">
                  {mcq.options[mcq.correctIndex]}
                </span>
              </div>
            </div>
          )}

          {mcqTab === 'working' && (
            <div className="rounded-xl bg-[#FBF9F5] dark:bg-[#13161E] border border-indigo-200/90 dark:border-indigo-500/30 p-4 space-y-3">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300 flex items-center gap-1.5">
                <ListOrdered className="w-4 h-4" />
                <span>Step-by-Step Reasoning</span>
              </div>
              <div className="p-3.5 rounded-lg bg-white dark:bg-[#181C25] border border-[#E6E1D6] dark:border-[#282E3D] space-y-2">
                <div className="text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                  Correct Choice: Option {String.fromCharCode(65 + mcq.correctIndex)}
                </div>
                <p className="text-sm text-[#44403C] dark:text-[#C8CDD8] leading-[1.75]">
                  <GlossaryText text={mcq.explanation} />
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* QUESTION TYPE 2: NUMERICAL PRACTICE DRILLS (4-5 exact verbatim book problems) */}
      {questionType === 'numerical' && numerical && (
        <div>
          {/* Drill Selector Pills Bar */}
          {numericals.length > 1 && (
            <div className="px-5 py-3 bg-[#F6F3EC] dark:bg-[#12151D] border-b border-[#E6E1D6] dark:border-[#282E3D] flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Numerical drill selector">
                {numericals.map((drill, idx) => {
                  const isActive = idx === safeDrillIdx;
                  const isSolved = solvedConceptCheckSet.has(drill.id);
                  return (
                    <button
                      key={drill.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setDrillIdx(idx)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-indigo-600 border-indigo-600 text-white shadow-2xs'
                          : isSolved
                            ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-500/40 text-emerald-800 dark:text-emerald-300 hover:border-emerald-400'
                            : 'bg-white dark:bg-[#181C25] border-[#E6E1D6] dark:border-[#282E3D] text-[#44403C] dark:text-[#C8CDD8] hover:border-indigo-300'
                      }`}
                      title={drill.title}
                    >
                      <span className="font-mono">Drill {idx + 1}</span>
                      {isSolved && (
                        <CheckCircle2
                          className={`w-3.5 h-3.5 shrink-0 ${
                            isActive ? 'text-emerald-200' : 'text-emerald-600 dark:text-emerald-400'
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="inline-flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  disabled={safeDrillIdx === 0}
                  onClick={() => setDrillIdx(safeDrillIdx - 1)}
                  className="inline-flex items-center gap-0.5 px-2 py-1 rounded-md border border-[#E6E1D6] dark:border-[#282E3D] bg-white dark:bg-[#181C25] text-[11px] font-medium text-[#44403C] dark:text-[#C8CDD8] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  Prev
                </button>
                <span className="text-[11px] font-mono text-[#78716C] dark:text-[#8E95A5] tabular-nums px-0.5">
                  {safeDrillIdx + 1}/{numericals.length}
                </span>
                <button
                  type="button"
                  disabled={safeDrillIdx >= numericals.length - 1}
                  onClick={() => setDrillIdx(safeDrillIdx + 1)}
                  className="inline-flex items-center gap-0.5 px-2 py-1 rounded-md border border-[#E6E1D6] dark:border-[#282E3D] bg-white dark:bg-[#181C25] text-[11px] font-medium text-[#44403C] dark:text-[#C8CDD8] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  Next
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          <div className="p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-2.5">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono text-[#78716C] dark:text-[#8E95A5]">
                  <span>{numerical.sourceRef}</span>
                  <span>·</span>
                  <span
                    className={`px-1.5 py-0.5 rounded font-semibold text-[11px] ${
                      numerical.difficulty === 'Challenge'
                        ? 'bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300'
                        : numerical.difficulty === 'Exam Level'
                          ? 'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300'
                          : 'bg-[#EDEAE2] dark:bg-[#232836] text-[#44403C] dark:text-[#C8CDD8]'
                    }`}
                  >
                    {numerical.difficulty}
                  </span>
                  <span>·</span>
                  <span>{numerical.marks} Marks</span>
                  {numSaved && (
                    <span className="inline-flex items-center gap-1 font-sans font-semibold text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Done
                    </span>
                  )}
                </div>
                <h5 className="text-base font-semibold text-[#1C1917] dark:text-[#EAEDF3] mt-1">
                  {numerical.title}
                </h5>
              </div>

              {matchedExample && (
                <button
                  type="button"
                  onClick={() => onJumpToExample?.(matchedExample.index)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-300/80 dark:border-amber-500/35 text-[11px] font-semibold text-amber-900 dark:text-amber-200 hover:bg-amber-100/80 dark:hover:bg-amber-900/40 transition-colors cursor-pointer shrink-0"
                  title="Jump to the matching worked example above"
                >
                  <BookMarked className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    Matches Example {matchedExample.index + 1}
                    {matchedExample.item.patternTag
                      ? `: ${matchedExample.item.patternTag}`
                      : ''}
                  </span>
                  <ArrowUpRight className="w-3 h-3 shrink-0" />
                </button>
              )}
            </div>

            <div className="space-y-2 max-w-[76ch]">
              <p className="text-[15px] text-[#292524] dark:text-[#D9DEE8] leading-[1.75] whitespace-pre-line">
                <GlossaryText text={numerical.prompt} />
              </p>
              <InlineQuickTips text={numerical.prompt} />
            </div>

            {numerical.givenTable && (
              <div className="overflow-x-auto rounded-xl border border-[#E6E1D6] dark:border-[#282E3D]">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#FBF9F5] dark:bg-[#14171F] border-b border-[#E6E1D6] dark:border-[#282E3D] font-mono text-[#57534E] dark:text-[#A1A7B5]">
                      {numerical.givenTable.headers.map((h, i) => (
                        <th key={i} className="px-3.5 py-2.5 font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EDE9DF] dark:divide-[#242938] font-mono tabular-nums">
                    {numerical.givenTable.rows.map((row, ri) => (
                      <tr key={ri} className="bg-white dark:bg-[#181C25]">
                        {row.map((cell, ci) => (
                          <td
                            key={ci}
                            className="px-3.5 py-2.5 text-[#1C1917] dark:text-[#D9DEE8]"
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* SOLVE TAB */}
            {numTab === 'solve' && (
              <div className="space-y-4">
                <div className="space-y-2.5">
                  {results.map(({ part, isCorrect }) => (
                    <div
                      key={part.id}
                      className={`p-3.5 rounded-xl border transition-colors ${
                        checked
                          ? isCorrect
                            ? 'bg-emerald-50/70 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-500/40'
                            : 'bg-rose-50/70 dark:bg-rose-950/20 border-rose-300 dark:border-rose-500/40'
                          : 'bg-[#FBF9F5] dark:bg-[#13161E] border-[#E6E1D6] dark:border-[#282E3D]'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                        <label
                          htmlFor={`c_${numerical.id}_${part.id}`}
                          className="text-sm font-medium text-[#1C1917] dark:text-[#EAEDF3]"
                        >
                          <GlossaryText text={part.label} />
                        </label>
                        <div className="flex items-center gap-2 shrink-0">
                          {part.unit === '$' && (
                            <span className="text-xs font-mono text-[#78716C] dark:text-[#8E95A5]">
                              $
                            </span>
                          )}
                          <input
                            id={`c_${numerical.id}_${part.id}`}
                            type="text"
                            inputMode="decimal"
                            value={values[part.id] ?? ''}
                            onChange={(e) => {
                              const val = e.target.value;
                              setValuesByDrill((prev) => ({
                                ...prev,
                                [numerical.id]: {
                                  ...(prev[numerical.id] ?? {}),
                                  [part.id]: val,
                                },
                              }));
                              if (checked) {
                                setCheckedByDrill((prev) => ({
                                  ...prev,
                                  [numerical.id]: false,
                                }));
                              }
                            }}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                handleCheckNumerical();
                              }
                            }}
                            placeholder={part.placeholder ?? 'Enter value'}
                            className="w-36 px-3 py-1.5 rounded-lg bg-white dark:bg-[#11141B] border border-[#D6D0C4] dark:border-[#32394A] text-sm font-mono tabular-nums text-[#1C1917] dark:text-white focus:outline-none focus:border-indigo-500"
                          />
                          {part.unit && part.unit !== '$' && (
                            <span className="text-xs font-mono text-[#78716C] dark:text-[#8E95A5] min-w-[26px]">
                              {part.unit}
                            </span>
                          )}
                          {checked &&
                            (isCorrect ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                            ) : (
                              <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                            ))}
                        </div>
                      </div>
                      {checked && !isCorrect && (
                        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-rose-700 dark:text-rose-300">
                          <span>
                            Expected: {formatPartValue(part)} (±{part.tolerance})
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setNumTabs((prev) => ({
                                ...prev,
                                [numerical.id]: 'working',
                              }))
                            }
                            className="font-sans font-semibold text-indigo-700 dark:text-indigo-300 hover:underline cursor-pointer"
                          >
                            See Step-by-Step Working →
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCheckNumerical}
                      className="min-h-[38px] inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-xs font-semibold text-white transition-colors cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Check Answer</span>
                    </button>

                    {numerical.hints.length > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          setHintsByDrill((prev) => ({
                            ...prev,
                            [numerical.id]: !prev[numerical.id],
                          }))
                        }
                        className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FBF9F5] dark:bg-[#14171F] border border-[#E6E1D6] dark:border-[#282E3D] text-xs font-medium text-amber-800 dark:text-amber-300 cursor-pointer"
                      >
                        <Lightbulb className="w-3.5 h-3.5" />
                        <span>{showHints ? 'Hide Hints' : 'Hint'}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={handleResetNumerical}
                      className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-[#14171F] border border-[#E6E1D6] dark:border-[#282E3D] text-xs font-medium text-[#57534E] dark:text-[#A1A7B5] cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Clear</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    {checked && (
                      <span
                        className={`text-xs font-mono font-semibold ${
                          allCorrect
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-amber-700 dark:text-amber-400'
                        }`}
                      >
                        {correctCount}/{numerical.parts.length} correct
                      </span>
                    )}
                    {checked && allCorrect && safeDrillIdx < numericals.length - 1 && (
                      <button
                        type="button"
                        onClick={() => setDrillIdx(safeDrillIdx + 1)}
                        className="min-h-[36px] inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-xs font-semibold text-white cursor-pointer"
                      >
                        <span>Next Drill</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {showHints && (
                  <div className="p-3.5 rounded-xl bg-amber-50/75 dark:bg-[#1D1A13] border border-amber-200 dark:border-amber-500/30 space-y-1 text-sm text-amber-950 dark:text-amber-100/90">
                    {numerical.hints.map((h, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <span className="font-mono text-xs text-amber-600 mt-0.5">•</span>
                        <span>
                          <GlossaryText text={h} />
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* KNOW ANSWER TAB */}
            {numTab === 'answer' && (
              <div className="rounded-xl bg-[#FFFBEB]/85 dark:bg-[#1C1912] border border-amber-200 dark:border-amber-500/30 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                    <KeyRound className="w-3.5 h-3.5" />
                    <span>Exact Answer Key</span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setNumTabs((prev) => ({
                        ...prev,
                        [numerical.id]: 'working',
                      }))
                    }
                    className="text-xs font-semibold text-indigo-700 dark:text-indigo-300 hover:underline cursor-pointer"
                  >
                    Show Step-by-Step Working →
                  </button>
                </div>
                <div className="divide-y divide-amber-200/70 dark:divide-amber-500/20 rounded-lg border border-amber-200/80 dark:border-amber-500/25 bg-white dark:bg-[#14171F] overflow-hidden">
                  {numerical.parts.map((part) => (
                    <div
                      key={part.id}
                      className="px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <span className="text-sm font-medium text-[#1C1917] dark:text-[#EAEDF3]">
                        <GlossaryText text={part.label} />
                      </span>
                      <span className="px-2.5 py-1 rounded-md bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 font-mono text-xs sm:text-sm font-bold text-emerald-800 dark:text-emerald-300 tabular-nums shrink-0">
                        {formatPartValue(part)}
                      </span>
                    </div>
                  ))}
                </div>
                {numerical.manualFormula && (
                  <div className="p-2.5 rounded-lg bg-white/80 dark:bg-[#14171F] border border-amber-200/70 dark:border-amber-500/20 flex items-start gap-2 text-xs font-mono text-[#44403C] dark:text-[#C8CDD8]">
                    <FileText className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
                    <span>{numerical.manualFormula}</span>
                  </div>
                )}
              </div>
            )}

            {/* SHOW WORKING TAB */}
            {numTab === 'working' && (
              <div className="rounded-xl bg-[#FBF9F5] dark:bg-[#13161E] border border-indigo-200/90 dark:border-indigo-500/30 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
                    <ListOrdered className="w-4 h-4" />
                    Complete Step-by-Step Working
                  </span>
                  {numerical.manualFormula && (
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#44403C] dark:text-[#C8CDD8]">
                      <FileText className="w-3 h-3 text-indigo-600 dark:text-indigo-400" />
                      {numerical.manualFormula}
                    </span>
                  )}
                </div>

                <div className="space-y-2.5">
                  {numerical.solutionSteps.map((st, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-white dark:bg-[#181C25] border border-[#E6E1D6] dark:border-[#282E3D] space-y-1.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-500/15 text-[11px] font-mono font-bold text-indigo-700 dark:text-indigo-300">
                            Step {idx + 1}
                          </span>
                          <span className="text-xs sm:text-sm font-semibold text-[#1C1917] dark:text-[#EAEDF3]">
                            <MathOnlyText text={st.label} />
                          </span>
                        </div>
                        {st.result && (
                          <span className="px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 text-xs font-mono font-bold text-emerald-800 dark:text-emerald-300">
                            = <MathOnlyText text={st.result} />
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-[#44403C] dark:text-[#C8CDD8] leading-[1.7]">
                        <GlossaryText text={st.detail} />
                      </p>
                      {st.formulaLatex && (
                        <div className="pt-1 rounded-lg bg-[#FBF9F5] dark:bg-[#12151C] px-3 py-2 border border-[#EDE9DF] dark:border-[#242938]">
                          <MathBlock latex={st.formulaLatex} display />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
});
