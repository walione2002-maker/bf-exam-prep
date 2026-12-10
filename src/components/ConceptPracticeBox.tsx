import { useState } from 'react';
import {
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { useProgress } from '../hooks/useProgress';
import type { ConceptPractice } from '../types';
import { MathBlock } from './MathBlock';

interface ConceptPracticeBoxProps {
  conceptTitle: string;
  practice: ConceptPractice;
}

function parseNum(raw: string): number {
  const cleaned = raw.replace(/[$,%\s,]/g, '').trim();
  if (!cleaned) return NaN;
  return Number(cleaned);
}

export function ConceptPracticeBox({
  conceptTitle,
  practice,
}: ConceptPracticeBoxProps) {
  const { progress, recordConceptCheckPass } = useProgress();
  const [activeTab, setActiveTab] = useState<'mcq' | 'numerical'>('mcq');

  // MCQ state
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const { mcq, numerical } = practice;
  const mcqAnswered = selectedOption !== null;
  const mcqCorrect = selectedOption === mcq.correctIndex;
  const mcqSaved = (progress.solvedConceptChecks ?? []).includes(mcq.id);

  // Numerical state
  const [values, setValues] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  const [showHints, setShowHints] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  const numSaved = (progress.solvedConceptChecks ?? []).includes(numerical.id);

  const handleSelectOption = (idx: number) => {
    setSelectedOption(idx);
    if (idx === mcq.correctIndex) {
      recordConceptCheckPass(mcq.id);
    }
  };

  const results = numerical.parts.map((part) => {
    const num = parseNum(values[part.id] ?? '');
    const isCorrect =
      Number.isFinite(num) && Math.abs(num - part.expected) <= part.tolerance;
    return { part, isCorrect };
  });

  const correctCount = results.filter((r) => r.isCorrect).length;
  const allCorrect = correctCount === numerical.parts.length && numerical.parts.length > 0;

  const handleCheckNumerical = () => {
    setChecked(true);
    if (allCorrect) {
      recordConceptCheckPass(numerical.id);
    }
  };

  const handleResetNumerical = () => {
    setValues({});
    setChecked(false);
  };

  return (
    <div className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50/60 dark:bg-[#0D0D10] overflow-hidden">
      {/* Header Bar with Clean Switcher */}
      <div className="px-4 sm:px-5 py-3 border-b border-slate-200 dark:border-zinc-800/80 bg-white dark:bg-[#111114] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
          <span className="text-xs font-semibold text-slate-800 dark:text-zinc-200 truncate">
            Practice After Concept: {conceptTitle}
          </span>
        </div>

        <div className="flex items-center gap-1 p-0.5 rounded-lg bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800">
          <button
            type="button"
            onClick={() => setActiveTab('mcq')}
            className={`px-2.5 py-1 rounded-md text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'mcq'
                ? 'bg-white dark:bg-[#18181D] text-slate-900 dark:text-white shadow-2xs'
                : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200'
            }`}
          >
            <span>1. Concept Check</span>
            {(mcqSaved || (mcqAnswered && mcqCorrect)) && (
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('numerical')}
            className={`px-2.5 py-1 rounded-md text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'numerical'
                ? 'bg-white dark:bg-[#18181D] text-slate-900 dark:text-white shadow-2xs'
                : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200'
            }`}
          >
            <span>2. Numerical Drill</span>
            {(numSaved || (checked && allCorrect)) && (
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            )}
          </button>
        </div>
      </div>

      {/* Tab 1: Quick Concept MCQ */}
      {activeTab === 'mcq' && (
        <div className="p-4 sm:p-5 space-y-4">
          <p className="text-[15px] font-medium text-slate-900 dark:text-zinc-100 leading-relaxed">
            {mcq.question}
          </p>

          <div className="space-y-2">
            {mcq.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrectChoice = idx === mcq.correctIndex;

              let btnStyle =
                'bg-white dark:bg-[#141418] border-slate-200 dark:border-zinc-800 hover:border-slate-300 dark:hover:border-zinc-700 text-slate-800 dark:text-zinc-200';
              if (mcqAnswered) {
                if (isCorrectChoice) {
                  btnStyle =
                    'bg-emerald-50/70 dark:bg-emerald-950/25 border-emerald-400 dark:border-emerald-500/50 text-emerald-950 dark:text-emerald-100';
                } else if (isSelected) {
                  btnStyle =
                    'bg-rose-50/70 dark:bg-rose-950/25 border-rose-400 dark:border-rose-500/50 text-rose-950 dark:text-rose-100';
                } else {
                  btnStyle =
                    'bg-white/60 dark:bg-[#111114] border-slate-200 dark:border-zinc-800/60 text-slate-500 dark:text-zinc-500';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-sm transition-colors flex items-start gap-2.5 cursor-pointer ${btnStyle}`}
                >
                  <span className="font-mono text-xs font-semibold mt-0.5 text-slate-400 dark:text-zinc-500 shrink-0">
                    {String.fromCharCode(65 + idx)}.
                  </span>
                  <span className="flex-1 leading-relaxed">{opt}</span>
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
            <div className="p-3.5 rounded-lg bg-white dark:bg-[#141418] border border-slate-200 dark:border-zinc-800 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-xs font-semibold ${
                    mcqCorrect
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-rose-700 dark:text-rose-400'
                  }`}
                >
                  {mcqCorrect ? 'Spot on!' : 'Review the logic:'}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveTab('numerical')}
                  className="text-xs font-medium text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
                >
                  Continue to Numerical Drill →
                </button>
              </div>
              <p className="text-sm text-slate-700 dark:text-zinc-300 leading-relaxed">
                {mcq.explanation}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Numerical Practice Drill */}
      {activeTab === 'numerical' && (
        <div className="p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[11px] font-mono text-slate-500 dark:text-zinc-400">
                {numerical.sourceRef} · {numerical.difficulty} · {numerical.marks} Marks
              </div>
              <h5 className="text-sm sm:text-[15px] font-semibold text-slate-900 dark:text-zinc-100 mt-0.5">
                {numerical.title}
              </h5>
            </div>

            <button
              type="button"
              onClick={handleResetNumerical}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-xs text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" /> Clear
            </button>
          </div>

          <p className="text-sm sm:text-[14.5px] text-slate-700 dark:text-zinc-300 leading-relaxed whitespace-pre-line">
            {numerical.prompt}
          </p>

          {numerical.givenTable && (
            <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-zinc-800">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-slate-100 dark:bg-zinc-900 border-b border-slate-200 dark:border-zinc-800 font-mono text-slate-600 dark:text-zinc-400">
                    {numerical.givenTable.headers.map((h, i) => (
                      <th key={i} className="px-3 py-2 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-zinc-800 font-mono tabular-nums">
                  {numerical.givenTable.rows.map((row, ri) => (
                    <tr key={ri} className="bg-white dark:bg-[#111114]">
                      {row.map((cell, ci) => (
                        <td
                          key={ci}
                          className="px-3 py-2 text-slate-700 dark:text-zinc-300"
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

          <div className="space-y-2.5">
            {results.map(({ part, isCorrect }) => (
              <div
                key={part.id}
                className={`p-3 rounded-lg border transition-colors ${
                  checked
                    ? isCorrect
                      ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-400/70 dark:border-emerald-500/45'
                      : 'bg-rose-50/60 dark:bg-rose-950/20 border-rose-400/70 dark:border-rose-500/45'
                    : 'bg-white dark:bg-[#141418] border-slate-200 dark:border-zinc-800'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <label
                    htmlFor={`c_${numerical.id}_${part.id}`}
                    className="text-sm font-medium text-slate-800 dark:text-zinc-200"
                  >
                    {part.label}
                  </label>
                  <div className="flex items-center gap-2 shrink-0">
                    {part.unit === '$' && (
                      <span className="text-xs font-mono text-slate-500 dark:text-zinc-400">
                        $
                      </span>
                    )}
                    <input
                      id={`c_${numerical.id}_${part.id}`}
                      type="text"
                      inputMode="decimal"
                      value={values[part.id] ?? ''}
                      onChange={(e) => {
                        setValues((prev) => ({
                          ...prev,
                          [part.id]: e.target.value,
                        }));
                        if (checked) setChecked(false);
                      }}
                      placeholder={part.placeholder ?? 'Enter value'}
                      className="w-32 sm:w-36 px-2.5 py-1.5 rounded-md bg-slate-50 dark:bg-[#09090B] border border-slate-300 dark:border-zinc-700 text-sm font-mono tabular-nums text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                    />
                    {part.unit && part.unit !== '$' && (
                      <span className="text-xs font-mono text-slate-500 dark:text-zinc-400 min-w-[26px]">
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
                  <div className="mt-1.5 text-xs font-mono text-rose-700 dark:text-rose-300">
                    Expected: {part.unit === '$' ? '$' : ''}
                    {part.expected.toFixed(part.decimals ?? 2)}
                    {part.unit && part.unit !== '$' ? ` ${part.unit}` : ''} (±
                    {part.tolerance})
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCheckNumerical}
                className="min-h-[36px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Check Answer</span>
              </button>

              <button
                type="button"
                onClick={() => setShowHints((h) => !h)}
                className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-[#141418] border border-slate-200 dark:border-zinc-800 text-xs font-medium text-slate-700 dark:text-zinc-300 hover:border-slate-300 dark:hover:border-zinc-700 cursor-pointer"
              >
                <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                <span>{showHints ? 'Hide Hints' : 'Hint'}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowSolution((s) => !s)}
                className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-[#141418] border border-slate-200 dark:border-zinc-800 text-xs font-medium text-slate-700 dark:text-zinc-300 hover:border-slate-300 dark:hover:border-zinc-700 cursor-pointer"
              >
                <HelpCircle className="w-3.5 h-3.5 text-cyan-500" />
                <span>{showSolution ? 'Hide Solution' : 'Step-by-Step Solution'}</span>
                {showSolution ? (
                  <ChevronUp className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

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
          </div>

          {showHints && (
            <div className="p-3.5 rounded-lg bg-white dark:bg-[#141418] border border-slate-200 dark:border-zinc-800 space-y-1 text-sm text-slate-700 dark:text-zinc-300">
              {numerical.hints.map((h, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="font-mono text-xs text-amber-500 mt-0.5">›</span>
                  <span>{h}</span>
                </div>
              ))}
            </div>
          )}

          {showSolution && (
            <div className="p-4 rounded-lg bg-white dark:bg-[#111114] border border-slate-200 dark:border-zinc-800 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Worked Solution
                </span>
                {numerical.calculatorKeystrokes && (
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-700 dark:text-emerald-400">
                    <Calculator className="w-3 h-3" />
                    Manual Setup: {numerical.calculatorKeystrokes}
                  </span>
                )}
              </div>
              <div className="space-y-2.5">
                {numerical.solutionSteps.map((st, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800/80 space-y-1"
                  >
                    <div className="text-xs font-mono font-semibold text-slate-800 dark:text-zinc-200">
                      {st.label}
                    </div>
                    <p className="text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
                      {st.detail}
                    </p>
                    {st.formulaLatex && (
                      <div className="pt-1 overflow-x-auto text-sm">
                        <MathBlock latex={st.formulaLatex} display />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
