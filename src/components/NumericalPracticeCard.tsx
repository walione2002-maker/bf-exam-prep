import { useState } from 'react';
import {
  Calculator,
  CheckCircle2,
  Eye,
  FileText,
  KeyRound,
  Lightbulb,
  ListOrdered,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import type { NumericalInputPart, WorkedStep } from '../types';
import { GlossaryText, InlineQuickTips } from './GlossaryText';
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

type QuestionTab = 'solve' | 'answer' | 'working';

function parseNumericInput(raw: string): number {
  const cleaned = raw.replace(/[$,%\s,]/g, '').trim();
  if (!cleaned) return NaN;
  return Number(cleaned);
}

export function formatPartValue(part: NumericalInputPart): string {
  const decimals = part.decimals ?? 2;
  const formatted = part.expected.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  if (part.unit === '$') return `$${formatted}`;
  if (part.unit === '$M') return `$${formatted}M`;
  if (part.unit === '%') return `${formatted}%`;
  if (part.unit) return `${formatted} ${part.unit}`;
  return formatted;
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
  const [activeTab, setActiveTab] = useState<QuestionTab>('solve');
  const [values, setValues] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  const [showHints, setShowHints] = useState(false);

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
    <div className="rounded-2xl border border-[#E6E1D6] dark:border-[#282E3D] bg-white dark:bg-[#181C25] shadow-2xs overflow-hidden">
      {/* Header */}
      <div className="px-5 sm:px-6 py-4 bg-[#FBF9F5] dark:bg-[#14171F] border-b border-[#E6E1D6] dark:border-[#282E3D] flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#78716C] dark:text-[#8E95A5]">
            <span className="font-medium text-[#57534E] dark:text-[#B4BAC8]">
              {sourceRef}
            </span>
            <span>·</span>
            <span
              className={`px-2 py-0.5 rounded-md font-semibold text-[11px] ${
                difficulty === 'Challenge'
                  ? 'bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300'
                  : difficulty === 'Exam Level'
                    ? 'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300'
                    : 'bg-[#EDEAE2] dark:bg-[#232836] text-[#44403C] dark:text-[#C8CDD8]'
              }`}
            >
              {difficulty}
            </span>
            <span>·</span>
            <span>{marks} Marks</span>
            {(bestScore ?? 0) >= 100 && (
              <span className="inline-flex items-center gap-1 font-sans font-semibold text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5" /> Mastered
              </span>
            )}
          </div>
          <h4 className="text-base sm:text-[17px] font-semibold text-[#1C1917] dark:text-[#EAEDF3] leading-snug">
            {title}
          </h4>
        </div>

        {/* Question Mode Tabs: Solve | Know Answer | Show Working */}
        <div
          role="tablist"
          aria-label="Question study tabs"
          className="inline-flex items-center p-1 rounded-xl bg-[#EFECE4] dark:bg-[#11141B] border border-[#E6E1D6] dark:border-[#282E3D] gap-1 shrink-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'solve'}
            onClick={() => setActiveTab('solve')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === 'solve'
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
            aria-selected={activeTab === 'answer'}
            onClick={() => setActiveTab('answer')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === 'answer'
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
            aria-selected={activeTab === 'working'}
            onClick={() => setActiveTab('working')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === 'working'
                ? 'bg-indigo-600 text-white shadow-2xs'
                : 'text-[#57534E] dark:text-[#9CA3B2] hover:text-indigo-700 dark:hover:text-indigo-300'
            }`}
          >
            <ListOrdered className="w-3.5 h-3.5" />
            <span>Show Working</span>
          </button>
        </div>
      </div>

      {/* Question Prompt & Given Data (Always visible across tabs for easy reference) */}
      <div className="p-5 sm:p-6 space-y-5">
        <div className="space-y-2 max-w-[76ch]">
          <div className="text-[15.5px] text-[#292524] dark:text-[#D9DEE8] leading-[1.75] whitespace-pre-line">
            <GlossaryText text={prompt} />
          </div>
          <InlineQuickTips text={prompt} />
        </div>

        {givenTable && (
          <div className="overflow-x-auto rounded-xl border border-[#E6E1D6] dark:border-[#282E3D]">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#FBF9F5] dark:bg-[#14171F] border-b border-[#E6E1D6] dark:border-[#282E3D] font-mono text-[#57534E] dark:text-[#A1A7B5]">
                  {givenTable.headers.map((h, i) => (
                    <th key={i} className="px-4 py-2.5 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDE9DF] dark:divide-[#242938] font-mono tabular-nums">
                {givenTable.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="bg-white dark:bg-[#181C25]">
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className="px-4 py-2.5 text-[#1C1917] dark:text-[#D9DEE8]"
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

        {/* TAB 1: SOLVE */}
        {activeTab === 'solve' && (
          <div className="space-y-4 pt-1">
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
                      htmlFor={`${id}_${part.id}`}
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
                        id={`${id}_${part.id}`}
                        type="text"
                        inputMode="decimal"
                        value={values[part.id] ?? ''}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, [part.id]: e.target.value }));
                          if (checked) setChecked(false);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleCheck();
                          }
                        }}
                        placeholder={part.placeholder ?? 'Enter value'}
                        className="w-36 sm:w-40 px-3 py-2 rounded-lg bg-white dark:bg-[#11141B] border border-[#D6D0C4] dark:border-[#32394A] text-sm font-mono tabular-nums text-[#1C1917] dark:text-white focus:outline-none focus:border-indigo-500"
                      />
                      {part.unit && part.unit !== '$' && (
                        <span className="text-xs font-mono text-[#78716C] dark:text-[#8E95A5] min-w-[28px]">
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
                        onClick={() => setActiveTab('working')}
                        className="font-sans font-semibold text-indigo-700 dark:text-indigo-300 hover:underline cursor-pointer"
                      >
                        See Step-by-Step Working →
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCheck}
                  className="min-h-[38px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-xs font-semibold text-white transition-colors cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Check Answer</span>
                </button>

                {hints.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setShowHints((h) => !h)}
                    className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#FBF9F5] hover:bg-[#F3EFE6] dark:bg-[#14171F] dark:hover:bg-[#1F2430] border border-[#E6E1D6] dark:border-[#282E3D] text-xs font-medium text-amber-800 dark:text-amber-300 cursor-pointer"
                  >
                    <Lightbulb className="w-3.5 h-3.5" />
                    <span>{showHints ? 'Hide Hints' : `Hints (${hints.length})`}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleReset}
                  className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white dark:bg-[#14171F] hover:bg-[#F7F5F0] dark:hover:bg-[#1F2430] border border-[#E6E1D6] dark:border-[#282E3D] text-xs font-medium text-[#57534E] dark:text-[#A1A7B5] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Clear</span>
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

            {showHints && (
              <div className="p-4 rounded-xl bg-amber-50/75 dark:bg-[#1D1A13] border border-amber-200 dark:border-amber-500/30 space-y-1.5">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                  Study Hints
                </div>
                <ul className="space-y-1.5 text-sm text-amber-950 dark:text-amber-100/90 leading-relaxed">
                  {hints.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="font-mono text-xs mt-1 text-amber-600">•</span>
                      <span>
                        <GlossaryText text={h} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: KNOW ANSWER (Instant Answer Key) */}
        {activeTab === 'answer' && (
          <div className="rounded-xl bg-[#FFFBEB]/85 dark:bg-[#1C1912] border border-amber-200 dark:border-amber-500/30 p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                <KeyRound className="w-4 h-4" />
                <span>Exact Answer Key (Verify &amp; Reverse-Engineer)</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('working')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 dark:text-indigo-300 hover:underline cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Show Step-by-Step Working →</span>
              </button>
            </div>

            <div className="divide-y divide-amber-200/70 dark:divide-amber-500/20 rounded-lg border border-amber-200/80 dark:border-amber-500/25 bg-white dark:bg-[#14171F] overflow-hidden">
              {parts.map((part) => (
                <div
                  key={part.id}
                  className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <span className="text-sm font-medium text-[#1C1917] dark:text-[#EAEDF3]">
                    <GlossaryText text={part.label} />
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="px-3 py-1 rounded-md bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 font-mono text-sm font-bold text-emerald-800 dark:text-emerald-300 tabular-nums">
                      {formatPartValue(part)}
                    </span>
                    <span className="text-[11px] font-mono text-[#78716C] dark:text-[#8E95A5]">
                      (±{part.tolerance})
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {manualFormula && (
              <div className="p-3 rounded-lg bg-white/80 dark:bg-[#14171F] border border-amber-200/70 dark:border-amber-500/20 flex items-start gap-2 text-xs font-mono text-[#44403C] dark:text-[#C8CDD8]">
                <FileText className="w-3.5 h-3.5 text-amber-700 dark:text-amber-300 shrink-0 mt-0.5" />
                <span>
                  <strong>Formula Summary:</strong> {manualFormula}
                </span>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: SHOW WORKING (Complete Step-by-Step Working) */}
        {activeTab === 'working' && (
          <div className="rounded-xl bg-[#FBF9F5] dark:bg-[#13161E] border border-indigo-200/90 dark:border-indigo-500/30 p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
                <ListOrdered className="w-4 h-4" />
                <span>Complete Step-by-Step Working</span>
              </div>
              {manualFormula && (
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1 rounded-md bg-white dark:bg-[#181C25] border border-[#E6E1D6] dark:border-[#282E3D] text-[#44403C] dark:text-[#C8CDD8]">
                  <FileText className="w-3 h-3 text-indigo-600 dark:text-indigo-400" />
                  {manualFormula}
                </span>
              )}
            </div>

            <div className="space-y-3">
              {solutionSteps.map((st, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-white dark:bg-[#181C25] border border-[#E6E1D6] dark:border-[#282E3D] space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-500/15 text-[11px] font-mono font-bold text-indigo-700 dark:text-indigo-300">
                        Step {idx + 1}
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-[#1C1917] dark:text-[#EAEDF3]">
                        {st.label}
                      </span>
                    </div>
                    {st.result && (
                      <span className="px-2.5 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 text-xs font-mono font-bold text-emerald-800 dark:text-emerald-300">
                        = {st.result}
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

            {/* Final Answer Summary strip inside Show Working */}
            <div className="p-3.5 rounded-xl bg-emerald-50/75 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-500/30 space-y-2">
              <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                Final Verified Answers
              </div>
              <div className="flex flex-wrap gap-2">
                {parts.map((part) => (
                  <span
                    key={part.id}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white dark:bg-[#181C25] border border-emerald-200 dark:border-emerald-500/30 text-xs font-mono text-[#1C1917] dark:text-[#EAEDF3]"
                  >
                    <span className="text-[#57534E] dark:text-[#A1A7B5]">{part.label}:</span>
                    <strong className="text-emerald-700 dark:text-emerald-300">
                      {formatPartValue(part)}
                    </strong>
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
