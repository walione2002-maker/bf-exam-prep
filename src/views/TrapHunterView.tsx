import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Info,
  Lightbulb,
  XCircle,
} from 'lucide-react';
import { MathBlock } from '../components/MathBlock';
import { TRAP_HUNTER_ITEMS } from '../data/modules/trapHunterData';
import { useProgress } from '../hooks/useProgress';

type FilterMode = 'all' | 'unsolved' | 'solved';

export function TrapHunterView() {
  const { progress, recordTrapSolved } = useProgress();
  const [filter, setFilter] = useState<FilterMode>('all');
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});
  const [openExplanations, setOpenExplanations] = useState<Record<string, boolean>>({});
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});

  const visibleTraps = useMemo(() => {
    if (filter === 'solved') {
      return TRAP_HUNTER_ITEMS.filter((t) => progress.solvedTraps.includes(t.id));
    }
    if (filter === 'unsolved') {
      return TRAP_HUNTER_ITEMS.filter((t) => !progress.solvedTraps.includes(t.id));
    }
    return TRAP_HUNTER_ITEMS;
  }, [filter, progress.solvedTraps]);

  const checkTrap = (trapId: string, expected: number, tolerance: number) => {
    const raw = (inputs[trapId] ?? '').replace(/[$,%\s,]/g, '').trim();
    const num = Number(raw);
    const ok = raw !== '' && Number.isFinite(num) && Math.abs(num - expected) <= tolerance;
    setCheckedMap((prev) => ({ ...prev, [trapId]: ok }));
    if (ok) {
      recordTrapSolved(trapId);
    }
  };

  return (
    <div className="w-full min-w-0 space-y-6 sm:space-y-8 pb-16">
      {/* Header & Filter */}
      <div className="rounded-xl border border-rose-200/80 dark:border-rose-500/25 border-t-4 border-t-rose-500 bg-white dark:bg-[#111520] p-5 sm:p-7 flex flex-wrap items-center justify-between gap-4 sm:gap-5">
        <div className="space-y-2 max-w-3xl">
          <div className="flex items-center gap-2 text-rose-700 dark:text-rose-400 text-xs font-mono uppercase tracking-wider">
            <AlertTriangle className="w-4 h-4" />
            {TRAP_HUNTER_ITEMS.length} Classic Finance Traps · Diagnose &amp; Fix Using Manual Formulas
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-[#F4F4F5]">
            Exam Trap Hunter Lab
          </h2>
          <p className="text-[15.5px] text-slate-600 dark:text-zinc-300 leading-[1.7]">
            Every card below shows a genuine AF2004 student blunder that quietly costs 10–25% on exam day. Spot the broken formula step, compute the corrected value manually, and verify!
          </p>
        </div>

        <div className="flex flex-col items-end gap-2">
          <div className="px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A] text-xs font-mono text-slate-700 dark:text-zinc-300 tabular-nums">
            Fixed:{' '}
            <strong className="text-emerald-700 dark:text-emerald-400">
              {progress.solvedTraps.length} / {TRAP_HUNTER_ITEMS.length}
            </strong>
          </div>
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-[#09090B] p-1 rounded-lg border border-slate-200 dark:border-[#27272A]">
            {(['all', 'unsolved', 'solved'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setFilter(mode)}
                className={`px-2.5 py-1 rounded text-xs font-medium capitalize cursor-pointer ${
                  filter === mode
                    ? 'bg-white dark:bg-[#18181D] text-slate-900 dark:text-[#F4F4F5] shadow-2xs'
                    : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Trap Cards */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {visibleTraps.length === 0 ? (
          <div className="p-10 rounded-xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#111114] text-center text-[15px] text-slate-500 dark:text-zinc-400">
            No traps match the current filter!
          </div>
        ) : (
          visibleTraps.map((trap) => {
            const solved = progress.solvedTraps.includes(trap.id);
            const checkedStatus = checkedMap[trap.id];
            const showExp = Boolean(openExplanations[trap.id]);
            const showHint = Boolean(openHints[trap.id]);

            return (
              <div
                key={trap.id}
                className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${
                  solved
                    ? 'border-emerald-300 dark:border-emerald-500/40 bg-emerald-50/30 dark:bg-[#0E1311]'
                    : 'border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#111114]'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-mono px-2 py-0.5 rounded bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300">
                        Trap #{trap.number}
                      </span>
                      <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-[#18181D] text-slate-600 dark:text-zinc-300">
                        {trap.topic} · {trap.chapterRef}
                      </span>
                      {solved && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Fixed ✓
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-[#F4F4F5]">
                      {trap.title}
                    </h3>
                    <p className="text-[15px] text-amber-800 dark:text-amber-200/90 leading-[1.65]">
                      <strong>Flawed Student Scenario:</strong> {trap.symptom}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setOpenExplanations((prev) => ({
                        ...prev,
                        [trap.id]: !prev[trap.id],
                      }))
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-[#18181D] dark:hover:bg-zinc-800 border border-slate-200 dark:border-[#27272A] text-xs text-cyan-700 dark:text-cyan-300 cursor-pointer"
                  >
                    <Info className="w-3.5 h-3.5" />
                    <span>{showExp ? 'Hide Fix & Root Cause' : 'Reveal Fix & Formula'}</span>
                  </button>
                </div>

                {/* Broken Student Work */}
                <div className="p-3.5 rounded-xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-500/30 font-mono text-xs text-rose-900 dark:text-rose-200 flex flex-wrap items-center justify-between gap-2">
                  <span>Wrong Work: {trap.flawedWork}</span>
                  <span className="px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-500/20 font-bold">
                    Flawed: {trap.flawedAnswer}
                  </span>
                </div>

                {/* Interactive Fix Box */}
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A] space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <label
                      htmlFor={trap.id}
                      className="text-sm font-medium text-slate-800 dark:text-zinc-200"
                    >
                      {trap.questionPrompt}
                    </label>
                    <div className="flex items-center gap-2 shrink-0">
                      {trap.unit === '$' && (
                        <span className="text-xs font-mono text-slate-500">$</span>
                      )}
                      <input
                        id={trap.id}
                        type="text"
                        inputMode="decimal"
                        value={inputs[trap.id] ?? ''}
                        onChange={(e) =>
                          setInputs((prev) => ({ ...prev, [trap.id]: e.target.value }))
                        }
                        placeholder="Corrected value"
                        className="w-36 px-3 py-2 rounded-lg bg-white dark:bg-[#111114] border border-slate-300 dark:border-zinc-700 text-sm font-mono tabular-nums text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                      />
                      {trap.unit && trap.unit !== '$' && (
                        <span className="text-xs font-mono text-slate-500">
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
                        className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white cursor-pointer"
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
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white dark:bg-[#111114] border border-slate-200 dark:border-[#27272A] text-xs text-amber-700 dark:text-amber-300 cursor-pointer"
                      >
                        <Lightbulb className="w-3.5 h-3.5" />
                        <span>Hint</span>
                      </button>
                    </div>

                    {checkedStatus !== undefined &&
                      (checkedStatus ? (
                        <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 className="w-4 h-4" /> Patched! Correct ={' '}
                          {trap.unit === '$' ? '$' : ''}
                          {trap.expectedAnswer.toFixed(trap.decimals ?? 2)}
                          {trap.unit && trap.unit !== '$' ? trap.unit : ''}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-rose-600 dark:text-rose-400">
                          <XCircle className="w-4 h-4" /> Not quite — try hint or reveal formula
                        </span>
                      ))}
                  </div>

                  {showHint && (
                    <div className="text-xs text-amber-800 dark:text-amber-200 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-500/30 rounded-lg px-3 py-2">
                      <strong>Hint:</strong> {trap.hint}
                    </div>
                  )}
                </div>

                {showExp && (
                  <div className="p-4 rounded-xl bg-cyan-50/70 dark:bg-[#09090B] border border-cyan-200 dark:border-cyan-500/30 space-y-2.5 text-[14.5px] text-slate-700 dark:text-zinc-300 leading-[1.7]">
                    <div>
                      <strong className="text-cyan-800 dark:text-cyan-300">
                        Root Cause:
                      </strong>{' '}
                      {trap.explanation}
                    </div>
                    <div className="p-2.5 rounded-lg bg-white dark:bg-[#111114] border border-slate-200 dark:border-[#27272A] overflow-x-auto">
                      <MathBlock latex={trap.fixFormulaLatex} display />
                    </div>
                    <ul className="space-y-1 text-xs font-mono text-emerald-800 dark:text-emerald-300">
                      {trap.fixedSteps.map((s, si) => (
                        <li key={si}>• {s}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
