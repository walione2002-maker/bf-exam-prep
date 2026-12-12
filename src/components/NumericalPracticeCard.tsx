import { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileText,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import type { NumericalInputPart, WorkedStep } from '../types';
import { MathBlock } from './MathBlock';

interface NumericalPracticeCardProps {
  id: string;
  title: string;
  sourceRef: string;
  difficulty: string;
  marks: number;
  prompt: string;
  givenTable?: {
    headers: string[];
    rows: string[][];
  };
  parts: NumericalInputPart[];
  hints: string[];
  manualFormula?: string;
  solutionSteps: WorkedStep[];
  bestScore?: number;
  onPassScore?: (id: string, scorePct: number) => void;
}

function parseNumericInput(raw: string): number {
  const cleaned = raw.replace(/[$,%\s,]/g, '').trim();
  if (!cleaned) return NaN;
  return Number(cleaned);
}

export function NumericalPracticeCard({
  id,
  title,
  sourceRef,
  difficulty,
  marks,
  prompt,
  givenTable,
  parts,
  hints,
  manualFormula,
  solutionSteps,
  bestScore,
  onPassScore,
}: NumericalPracticeCardProps) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  const [showHints, setShowHints] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  const results = parts.map((part) => {
    const num = parseNumericInput(values[part.id] ?? '');
    const isCorrect =
      Number.isFinite(num) && Math.abs(num - part.expected) <= part.tolerance;
    return { part, num, isCorrect };
  });

  const correctCount = results.filter((r) => r.isCorrect).length;
  const scorePct = Math.round((correctCount / Math.max(1, parts.length)) * 100);

  const handleCheck = () => {
    setChecked(true);
    if (onPassScore) {
      onPassScore(id, scorePct);
    }
  };

  const handleReset = () => {
    setValues({});
    setChecked(false);
  };

  return (
    <div className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#111114] overflow-hidden">
      {/* Header */}
      <div className="px-4 sm:px-6 py-4 bg-slate-50/70 dark:bg-[#141418] border-b border-slate-200/80 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-slate-500 dark:text-zinc-400">
            <span>{sourceRef}</span>
            <span>·</span>
            <span
              className={`px-1.5 py-0.5 rounded font-semibold ${
                difficulty === 'Challenge'
                  ? 'bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300'
                  : difficulty === 'Exam Level'
                    ? 'bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300'
                    : 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
              }`}
            >
              {difficulty}
            </span>
            <span>·</span>
            <span>{marks} Marks</span>
            {(bestScore ?? 0) >= 100 && (
              <span className="inline-flex items-center gap-1 font-sans font-semibold text-emerald-600 dark:text-emerald-400 ml-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Mastered
              </span>
            )}
          </div>
          <h4 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-zinc-100">
            {title}
          </h4>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#09090B] border border-slate-200 dark:border-zinc-800 text-xs text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-100 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Clear</span>
        </button>
      </div>

      {/* Body */}
      <div className="p-4 sm:p-6 space-y-5">
        <p className="text-[15px] text-slate-700 dark:text-zinc-200 leading-[1.7] whitespace-pre-line">
          {prompt}
        </p>

        {givenTable && (
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-[#27272A]">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-50 dark:bg-[#0B0B0E] border-b border-slate-200 dark:border-[#27272A] font-mono text-slate-600 dark:text-zinc-400">
                  {givenTable.headers.map((h, i) => (
                    <th key={i} className="px-3.5 py-2.5 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-[#27272A] font-mono tabular-nums">
                {givenTable.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="bg-white dark:bg-[#111114]">
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className="px-3.5 py-2.5 text-slate-700 dark:text-zinc-300"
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

        {/* Numerical Inputs */}
        <div className="space-y-3">
          {results.map(({ part, isCorrect }) => (
            <div
              key={part.id}
              className={`p-3.5 rounded-xl border transition-colors ${
                checked
                  ? isCorrect
                    ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-500/45'
                    : 'bg-rose-50/60 dark:bg-rose-950/20 border-rose-300 dark:border-rose-500/45'
                  : 'bg-slate-50 dark:bg-[#09090B] border-slate-200 dark:border-[#27272A]'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <label
                  htmlFor={`${id}_${part.id}`}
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
                    id={`${id}_${part.id}`}
                    type="text"
                    inputMode="decimal"
                    value={values[part.id] ?? ''}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, [part.id]: e.target.value }));
                      if (checked) setChecked(false);
                    }}
                    placeholder={part.placeholder ?? 'Enter number'}
                    className="w-36 sm:w-40 px-3 py-2 rounded-lg bg-white dark:bg-[#111114] border border-slate-300 dark:border-zinc-700 text-sm font-mono tabular-nums text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                  />
                  {part.unit && part.unit !== '$' && (
                    <span className="text-xs font-mono text-slate-500 dark:text-zinc-400 min-w-[28px]">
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
                <div className="mt-2 text-xs font-mono text-rose-700 dark:text-rose-300">
                  Expected: {part.unit === '$' ? '$' : ''}
                  {part.expected.toFixed(part.decimals ?? 2)}
                  {part.unit && part.unit !== '$' ? ` ${part.unit}` : ''} (±
                  {part.tolerance})
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCheck}
              className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white transition-colors cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Verify Answer</span>
            </button>

            <button
              type="button"
              onClick={() => setShowHints((h) => !h)}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-[#18181D] dark:hover:bg-zinc-800 border border-slate-200 dark:border-[#27272A] text-xs font-medium text-amber-700 dark:text-amber-300 cursor-pointer"
            >
              <Lightbulb className="w-3.5 h-3.5" />
              <span>{showHints ? 'Hide Hints' : `Hints (${hints.length})`}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowSolution((s) => !s)}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-[#18181D] dark:hover:bg-zinc-800 border border-slate-200 dark:border-[#27272A] text-xs font-medium text-cyan-700 dark:text-cyan-300 cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>{showSolution ? 'Hide Worked Solution' : 'Show Solution'}</span>
              {showSolution ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          {checked && (
            <div
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold ${
                scorePct === 100
                  ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300'
                  : 'bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300'
              }`}
            >
              Score: {correctCount}/{parts.length} ({scorePct}%)
            </div>
          )}
        </div>

        {/* Hints Panel */}
        {showHints && (
          <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-[#14120F] border border-amber-200 dark:border-amber-500/30 space-y-1.5">
            <div className="text-xs font-mono font-bold uppercase text-amber-800 dark:text-amber-300">
              Exam Hints
            </div>
            <ul className="space-y-1 text-sm text-amber-950 dark:text-amber-100/90">
              {hints.map((h, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="font-mono text-xs mt-0.5">•</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Full Worked Solution */}
        {showSolution && (
          <div className="p-4 sm:p-5 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-cyan-200 dark:border-cyan-500/30 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
                Complete Step-by-Step Solution
              </span>
              {manualFormula && (
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1 rounded bg-emerald-50 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300">
                  <FileText className="w-3 h-3" />
                  Manual Formula: {manualFormula}
                </span>
              )}
            </div>

            <div className="space-y-3">
              {solutionSteps.map((st, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-lg bg-white dark:bg-[#111114] border border-slate-200 dark:border-[#27272A] space-y-1.5"
                >
                  <div className="text-xs font-mono font-bold text-slate-800 dark:text-zinc-200">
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
    </div>
  );
}
