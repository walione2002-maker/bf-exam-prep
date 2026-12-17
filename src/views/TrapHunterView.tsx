import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Calculator,
  CheckCircle2,
  KeyRound,
  Lightbulb,
  ListOrdered,
  XCircle,
} from 'lucide-react';
import { GlossaryText, InlineQuickTips } from '../components/GlossaryText';
import { MathBlock } from '../components/MathBlock';
import { TRAP_HUNTER_ITEMS } from '../data/modules/trapHunterData';
import { useProgress } from '../hooks/useProgress';

type FilterMode = 'all' | 'unsolved' | 'solved';
type TrapTab = 'solve' | 'answer' | 'working';

const ROADMAP_TRAP_TOPICS = [
  'All',
  'Time Value of Money',
  'Tax, FCF & Ratios',
  'Risk & Return',
  'Stocks & Valuation',
  'Cost of Capital',
  'Capital Budgeting',
] as const;

type TrapTopicFilter = (typeof ROADMAP_TRAP_TOPICS)[number];

function getTrapRoadmapOrder(trap: (typeof TRAP_HUNTER_ITEMS)[number]): number {
  if (trap.id === 'trap-10') return 5;
  if (trap.id === 'trap-25') return 6;
  switch (trap.topic) {
    case 'Time Value of Money':
      return 0;
    case 'Tax, FCF & Ratios':
      return 1;
    case 'Risk & Return':
      return 2;
    case 'Stocks & Valuation':
      return 3;
    case 'Cost of Capital':
      return 4;
    case 'Capital Budgeting':
      return 6;
    default:
      return 7;
  }
}

export function TrapHunterView() {
  const { progress, recordTrapSolved } = useProgress();
  const [filter, setFilter] = useState<FilterMode>('all');
  const [topicFilter, setTopicFilter] = useState<TrapTopicFilter>('All');
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});
  const [tabs, setTabs] = useState<Record<string, TrapTab>>({});
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});

  const visibleTraps = useMemo(() => {
    const sorted = [...TRAP_HUNTER_ITEMS].sort(
      (a, b) => getTrapRoadmapOrder(a) - getTrapRoadmapOrder(b) || a.number - b.number
    );
    return sorted.filter((t) => {
      if (filter === 'solved' && !progress.solvedTraps.includes(t.id)) return false;
      if (filter === 'unsolved' && progress.solvedTraps.includes(t.id)) return false;
      if (topicFilter !== 'All' && t.topic !== topicFilter) return false;
      return true;
    });
  }, [filter, topicFilter, progress.solvedTraps]);

  const checkTrap = (trapId: string, expected: number, tolerance: number) => {
    const raw = (inputs[trapId] ?? '').replace(/[$,%\s,]/g, '').trim();
    const num = Number(raw);
    const ok = raw !== '' && Number.isFinite(num) && Math.abs(num - expected) <= tolerance;
    setCheckedMap((prev) => ({ ...prev, [trapId]: ok }));
    if (ok) {
      recordTrapSolved(trapId);
    }
  };

  const formatExpected = (trap: (typeof TRAP_HUNTER_ITEMS)[number]) => {
    const val = trap.expectedAnswer.toFixed(trap.decimals ?? 2);
    if (trap.unit === '$') return `$${val}`;
    if (trap.unit) return `${val} ${trap.unit}`;
    return val;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-16">
      {/* Header & Filter */}
      <div className="rounded-2xl border border-[#E6E1D6] dark:border-[#282E3D] bg-white dark:bg-[#181C25] p-6 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-amber-700 dark:text-amber-300 text-xs font-mono uppercase tracking-wider font-semibold">
              <AlertTriangle className="w-4 h-4" />
              {TRAP_HUNTER_ITEMS.length} Classic Exam Traps
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1C1917] dark:text-[#EAEDF3]">
              Exam Trap Hunter
            </h2>
            <p className="text-[15.5px] text-[#57534E] dark:text-[#A1A7B5] leading-[1.75]">
              Each card shows a classic student mistake. Inspect the flawed step, verify the corrected number, or switch directly to <strong className="text-[#1C1917] dark:text-[#EAEDF3]">Know Answer</strong> or <strong className="text-[#1C1917] dark:text-[#EAEDF3]">Show Working</strong>.
            </p>
          </div>

          <div className="flex flex-col items-end gap-2">
            <div className="px-3.5 py-2 rounded-xl bg-[#FBF9F5] dark:bg-[#13161E] border border-[#E6E1D6] dark:border-[#282E3D] text-xs font-mono text-[#44403C] dark:text-[#C8CDD8] tabular-nums">
              Fixed:{' '}
              <strong className="text-emerald-700 dark:text-emerald-400">
                {progress.solvedTraps.length} / {TRAP_HUNTER_ITEMS.length}
              </strong>
            </div>
            <div className="flex items-center gap-1 bg-[#EFECE4] dark:bg-[#11141B] p-1 rounded-xl border border-[#E6E1D6] dark:border-[#282E3D]">
              {(['all', 'unsolved', 'solved'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setFilter(mode)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium capitalize cursor-pointer ${
                    filter === mode
                      ? 'bg-white dark:bg-[#232836] text-[#1C1917] dark:text-white shadow-2xs'
                      : 'text-[#57534E] dark:text-[#9CA3B2]'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Roadmap Topic Filter Strip */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#EDE9DF] dark:border-[#242938]">
          {ROADMAP_TRAP_TOPICS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTopicFilter(t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                topicFilter === t
                  ? 'bg-indigo-600 border-indigo-600 text-white'
                  : 'bg-[#FBF9F5] dark:bg-[#13161E] border-[#E6E1D6] dark:border-[#282E3D] text-[#57534E] dark:text-[#A1A7B5] hover:text-[#1C1917] dark:hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Trap Cards */}
      <div className="space-y-5">
        {visibleTraps.length === 0 ? (
          <div className="p-10 rounded-2xl border border-[#E6E1D6] dark:border-[#282E3D] bg-white dark:bg-[#181C25] text-center text-[15px] text-[#57534E] dark:text-[#A1A7B5]">
            No traps match the current filter.
          </div>
        ) : (
          visibleTraps.map((trap) => {
            const solved = progress.solvedTraps.includes(trap.id);
            const checkedStatus = checkedMap[trap.id];
            const showHint = Boolean(openHints[trap.id]);
            const tab: TrapTab = tabs[trap.id] ?? 'solve';

            return (
              <div
                key={trap.id}
                id={`trap_${trap.id}`}
                className="scroll-mt-20 rounded-2xl border border-[#E6E1D6] dark:border-[#282E3D] bg-white dark:bg-[#181C25] overflow-hidden shadow-2xs"
              >
                {/* Header */}
                <div className="px-5 sm:px-6 py-4 bg-[#FBF9F5] dark:bg-[#14171F] border-b border-[#E6E1D6] dark:border-[#282E3D] flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-100/80 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300 font-semibold">
                        Trap #{trap.number}
                      </span>
                      <span className="text-xs font-mono text-[#78716C] dark:text-[#8E95A5]">
                        {trap.topic} · {trap.chapterRef}
                      </span>
                      {solved && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Fixed
                        </span>
                      )}
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold text-[#1C1917] dark:text-[#EAEDF3]">
                      {trap.title}
                    </h3>
                  </div>

                  {/* Solve | Know Answer | Show Working */}
                  <div className="inline-flex items-center p-1 rounded-xl bg-[#EFECE4] dark:bg-[#11141B] border border-[#E6E1D6] dark:border-[#282E3D] gap-1">
                    <button
                      type="button"
                      onClick={() => setTabs((p) => ({ ...p, [trap.id]: 'solve' }))}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                        tab === 'solve'
                          ? 'bg-white dark:bg-[#232836] text-[#1C1917] dark:text-white shadow-2xs'
                          : 'text-[#57534E] dark:text-[#9CA3B2]'
                      }`}
                    >
                      <Calculator className="w-3.5 h-3.5" />
                      <span>Solve</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setTabs((p) => ({ ...p, [trap.id]: 'answer' }))}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                        tab === 'answer'
                          ? 'bg-amber-600 text-white shadow-2xs'
                          : 'text-[#57534E] dark:text-[#9CA3B2]'
                      }`}
                    >
                      <KeyRound className="w-3.5 h-3.5" />
                      <span>Know Answer</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setTabs((p) => ({ ...p, [trap.id]: 'working' }))}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                        tab === 'working'
                          ? 'bg-indigo-600 text-white shadow-2xs'
                          : 'text-[#57534E] dark:text-[#9CA3B2]'
                      }`}
                    >
                      <ListOrdered className="w-3.5 h-3.5" />
                      <span>Show Working</span>
                    </button>
                  </div>
                </div>

                <div className="p-5 sm:p-6 space-y-4">
                  <div className="space-y-2 max-w-[74ch]">
                    <p className="text-[15px] text-[#292524] dark:text-[#D9DEE8] leading-[1.7]">
                      <strong>Flawed Scenario:</strong> <GlossaryText text={trap.symptom} />
                    </p>
                    <InlineQuickTips text={trap.symptom} />
                  </div>

                  {/* Broken Student Work */}
                  <div className="p-3.5 rounded-xl bg-rose-50/75 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-500/30 font-mono text-xs text-rose-900 dark:text-rose-200 flex flex-wrap items-center justify-between gap-2">
                    <span>Wrong Work: {trap.flawedWork}</span>
                    <span className="px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-500/20 font-bold">
                      Flawed: {trap.flawedAnswer}
                    </span>
                  </div>

                  {tab === 'solve' && (
                    <div className="p-4 rounded-xl bg-[#FBF9F5] dark:bg-[#13161E] border border-[#E6E1D6] dark:border-[#282E3D] space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <label
                          htmlFor={trap.id}
                          className="text-sm font-medium text-[#1C1917] dark:text-[#EAEDF3]"
                        >
                          <GlossaryText text={trap.questionPrompt} />
                        </label>
                        <div className="flex items-center gap-2 shrink-0">
                          {trap.unit === '$' && (
                            <span className="text-xs font-mono text-[#78716C]">$</span>
                          )}
                          <input
                            id={trap.id}
                            type="text"
                            inputMode="decimal"
                            value={inputs[trap.id] ?? ''}
                            onChange={(e) =>
                              setInputs((prev) => ({ ...prev, [trap.id]: e.target.value }))
                            }
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                checkTrap(trap.id, trap.expectedAnswer, trap.tolerance);
                              }
                            }}
                            placeholder="Corrected value"
                            className="w-36 px-3 py-2 rounded-lg bg-white dark:bg-[#11141B] border border-[#D6D0C4] dark:border-[#32394A] text-sm font-mono tabular-nums text-[#1C1917] dark:text-white focus:outline-none focus:border-indigo-500"
                          />
                          {trap.unit && trap.unit !== '$' && (
                            <span className="text-xs font-mono text-[#78716C]">
                              {trap.unit}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              checkTrap(trap.id, trap.expectedAnswer, trap.tolerance)
                            }
                            className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-xs font-semibold text-white cursor-pointer"
                          >
                            Verify Fix
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setOpenHints((prev) => ({
                                ...prev,
                                [trap.id]: !prev[trap.id],
                              }))
                            }
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white dark:bg-[#181C25] border border-[#E6E1D6] dark:border-[#282E3D] text-xs text-amber-800 dark:text-amber-300 cursor-pointer"
                          >
                            <Lightbulb className="w-3.5 h-3.5" />
                            <span>Hint</span>
                          </button>
                        </div>

                        {checkedStatus !== undefined &&
                          (checkedStatus ? (
                            <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400">
                              <CheckCircle2 className="w-4 h-4" /> Correct = {formatExpected(trap)}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-rose-600 dark:text-rose-400">
                              <XCircle className="w-4 h-4" /> Not quite — check Show Working
                            </span>
                          ))}
                      </div>

                      {showHint && (
                        <div className="text-xs text-amber-900 dark:text-amber-200 bg-amber-50 dark:bg-[#1D1A13] border border-amber-200 dark:border-amber-500/30 rounded-lg px-3.5 py-2.5">
                          <strong>Hint:</strong> {trap.hint}
                        </div>
                      )}
                    </div>
                  )}

                  {tab === 'answer' && (
                    <div className="rounded-xl bg-[#FFFBEB]/85 dark:bg-[#1C1912] border border-amber-200 dark:border-amber-500/30 p-4 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                          <KeyRound className="w-3.5 h-3.5" />
                          Exact Corrected Answer
                        </span>
                        <button
                          type="button"
                          onClick={() => setTabs((p) => ({ ...p, [trap.id]: 'working' }))}
                          className="text-xs font-semibold text-indigo-700 dark:text-indigo-300 hover:underline cursor-pointer"
                        >
                          Show Working →
                        </button>
                      </div>
                      <div className="p-3.5 rounded-lg bg-white dark:bg-[#14171F] border border-amber-200/80 dark:border-amber-500/25 flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-medium text-[#1C1917] dark:text-[#EAEDF3]">
                          <GlossaryText text={trap.questionPrompt} />
                        </span>
                        <span className="px-3 py-1 rounded-md bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 font-mono text-sm font-bold text-emerald-800 dark:text-emerald-300">
                          {formatExpected(trap)}
                        </span>
                      </div>
                    </div>
                  )}

                  {tab === 'working' && (
                    <div className="p-4 sm:p-5 rounded-xl bg-[#FBF9F5] dark:bg-[#13161E] border border-indigo-200/90 dark:border-indigo-500/30 space-y-3">
                      <div className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300 flex items-center gap-1.5">
                        <ListOrdered className="w-4 h-4" />
                        <span>Step-by-Step Fix &amp; Root Cause</span>
                      </div>
                      <p className="text-sm text-[#44403C] dark:text-[#C8CDD8] leading-[1.7]">
                        <strong className="text-[#1C1917] dark:text-[#EAEDF3]">Why it failed:</strong>{' '}
                        <GlossaryText text={trap.explanation} />
                      </p>
                      <div className="p-3 rounded-lg bg-white dark:bg-[#181C25] border border-[#E6E1D6] dark:border-[#282E3D] overflow-x-auto">
                        <MathBlock latex={trap.fixFormulaLatex} display />
                      </div>
                      <ol className="space-y-2">
                        {trap.fixedSteps.map((s, si) => (
                          <li
                            key={si}
                            className="p-3 rounded-lg bg-white dark:bg-[#181C25] border border-[#E6E1D6] dark:border-[#282E3D] flex items-start gap-2.5 text-sm text-[#1C1917] dark:text-[#EAEDF3]"
                          >
                            <span className="px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-500/15 text-[11px] font-mono font-bold text-indigo-700 dark:text-indigo-300 shrink-0">
                              Step {si + 1}
                            </span>
                            <span className="font-mono text-xs sm:text-[13px] leading-relaxed">{s}</span>
                          </li>
                        ))}
                      </ol>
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
