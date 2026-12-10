import { useState } from 'react';
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Target,
} from 'lucide-react';
import {
  TOTAL_CONCEPT_CHECKS,
  TOTAL_LESSON_MODULES,
  TOTAL_MOCK_EXAMS,
  TOTAL_PRACTICE_TASKS,
  TOTAL_QUIZ_QUESTIONS,
  TOTAL_TRAPS,
  VALID_LESSON_IDS,
  useProgress,
} from '../hooks/useProgress';
import { MODULES_META } from '../data/navigation';
import type { ModuleId } from '../types';

interface CommandCenterViewProps {
  onNavigate: (id: ModuleId) => void;
  onOpenCalculator: () => void;
}

const THREE_HOUR_STRATEGY = [
  {
    window: '0:00 – 0:10',
    phase: 'Paper Scan & Calculator Check',
    detail:
      'Confirm calculator is in END mode (unless Annuity Due), check P/Y = 1, mark tax rates (21% TCJA or specified combined), and distinguish D_0 vs. D_1.',
  },
  {
    window: '0:10 – 0:50',
    phase: 'Time Value of Money & Risk / CAPM',
    detail:
      'Draw timelines first. Watch subannual periods (I_NOM/M, N×M), sample SD denominator (T-1), and Market Return vs. Market Risk Premium.',
  },
  {
    window: '0:50 – 1:40',
    phase: 'Stocks & Corporate FCF Valuation',
    detail:
      'Solve Horizon Value P_T or HV_T cleanly at year T, discount back at r_s or WACC, add Nonoperating Assets, subtract Debt & Preferred, divide by shares.',
  },
  {
    window: '1:40 – 2:20',
    phase: 'Cost of Capital (WACC)',
    detail:
      'Exclude Accounts Payable and Accruals. Double semiannual YTM before (1 - T). Apply flotation F only to preferred / new external equity.',
  },
  {
    window: '2:20 – 2:50',
    phase: 'Capital Budgeting (NPV, IRR, MIRR & EAA)',
    detail:
      'Always pick highest positive NPV on mutually exclusive conflicts; resolve multiple IRRs with NPV/MIRR; equalize unequal lives via Replacement Chain or EAA.',
  },
  {
    window: '2:50 – 3:00',
    phase: 'Sanity Check & Units Audit',
    detail:
      'Verify g_L < r_s, WACC weights sum to 100%, and units match ($ vs $M vs %).',
  },
];

export function CommandCenterView({
  onNavigate,
  onOpenCalculator,
}: CommandCenterViewProps) {
  const { progress, readinessPercent, resetProgress } = useProgress();
  const [showMapping, setShowMapping] = useState(false);
  const [showPacing, setShowPacing] = useState(false);

  const coreModules = MODULES_META.filter((m) => m.tier === 'core');
  const bridgeModules = MODULES_META.filter((m) => m.tier === 'bridge');
  const practiceModules = MODULES_META.filter((m) => m.tier === 'practice');

  const completedLessonsCount = progress.completedLessons.filter((id) =>
    VALID_LESSON_IDS.has(id)
  ).length;
  const conceptChecksDone = (progress.solvedConceptChecks ?? []).length;
  const passedTasksCount = Object.values(progress.passedTasks).filter(
    (s) => s >= 100
  ).length;

  return (
    <div className="max-w-3xl mx-auto min-w-0 space-y-10 pb-16">
      {/* Calm Hero Header */}
      <header className="space-y-6">
        <div className="space-y-3">
          <div className="text-xs font-mono text-emerald-600 dark:text-emerald-400">
            FAST-NUCES Karachi · AF2004 Business Finance · 3-Hour Final
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-zinc-100">
            Master Every Concept Step-by-Step
          </h2>
          <p className="text-[15.5px] sm:text-base text-slate-600 dark:text-zinc-400 leading-[1.75]">
            Built from your classroom whiteboard syllabus and <em>Brigham &amp; Ehrhardt 16e</em>. Each chapter breaks complex finance ideas down from plain intuition into verified formulas, worked walkthroughs, and immediate practice checks after every single concept.
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('tvm')}
              className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white transition-colors cursor-pointer"
            >
              <span>Start Studying (Ch 1: TVM)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('mock-finals')}
              className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white dark:bg-[#111114] hover:bg-slate-100 dark:hover:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-xs font-medium text-slate-800 dark:text-zinc-200 transition-colors cursor-pointer"
            >
              <Target className="w-3.5 h-3.5 text-slate-500 dark:text-zinc-400" />
              <span>3-Hour Mock Finals</span>
            </button>
            <button
              type="button"
              onClick={onOpenCalculator}
              className="min-h-[40px] inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white dark:bg-[#111114] hover:bg-slate-100 dark:hover:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-xs font-medium text-slate-700 dark:text-zinc-300 transition-colors cursor-pointer"
            >
              <Calculator className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Financial Calculator</span>
            </button>
          </div>
        </div>

        {/* Clean Progress Summary */}
        <div className="rounded-xl bg-white dark:bg-[#111114] border border-slate-200 dark:border-zinc-800 p-5 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-baseline gap-3">
              <span className="text-2xl font-mono font-bold text-slate-900 dark:text-white tabular-nums">
                {readinessPercent}%
              </span>
              <span className="text-xs text-slate-500 dark:text-zinc-400">
                Overall Exam Readiness
              </span>
            </div>
            <button
              type="button"
              onClick={resetProgress}
              className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          </div>

          <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-zinc-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-500"
              style={{ width: `${readinessPercent}%` }}
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1 text-xs">
            <div>
              <div className="text-slate-400 dark:text-zinc-500">Chapters</div>
              <div className="font-mono font-semibold text-slate-900 dark:text-zinc-200 mt-0.5 tabular-nums">
                {completedLessonsCount}/{TOTAL_LESSON_MODULES}
              </div>
            </div>
            <div>
              <div className="text-slate-400 dark:text-zinc-500">Concept Checks</div>
              <div className="font-mono font-semibold text-slate-900 dark:text-zinc-200 mt-0.5 tabular-nums">
                {conceptChecksDone}/{TOTAL_CONCEPT_CHECKS}
              </div>
            </div>
            <div>
              <div className="text-slate-400 dark:text-zinc-500">EOC Capstones</div>
              <div className="font-mono font-semibold text-slate-900 dark:text-zinc-200 mt-0.5 tabular-nums">
                {passedTasksCount}/{TOTAL_PRACTICE_TASKS}
              </div>
            </div>
            <div>
              <div className="text-slate-400 dark:text-zinc-500">Mocks / Quiz / Traps</div>
              <div className="font-mono font-semibold text-slate-900 dark:text-zinc-200 mt-0.5 tabular-nums">
                {Object.keys(progress.passedMocks).length}/{TOTAL_MOCK_EXAMS} ·{' '}
                {progress.quizCorrectIds.length}/{TOTAL_QUIZ_QUESTIONS} ·{' '}
                {progress.solvedTraps.length}/{TOTAL_TRAPS}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Core Syllabus Modules */}
      <section className="space-y-3">
        <div className="flex items-baseline justify-between">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
            Final Exam Core Syllabus (5 Chapters)
          </h3>
          <span className="text-xs font-mono text-slate-400 dark:text-zinc-500">
            Guided Explanations + Practice After Every Concept
          </span>
        </div>

        <div className="divide-y divide-slate-200/80 dark:divide-zinc-800/80 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#111114] overflow-hidden">
          {coreModules.map((mod) => {
            const done = progress.completedLessons.includes(mod.id);
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onNavigate(mod.id)}
                className="w-full px-5 py-4 hover:bg-slate-50 dark:hover:bg-zinc-900/60 text-left transition-colors cursor-pointer group flex items-center justify-between gap-4"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-mono text-slate-400 dark:text-zinc-500">
                      0{mod.number}
                    </span>
                    <span className="text-[15px] font-semibold text-slate-900 dark:text-zinc-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      {mod.title}
                    </span>
                    <span className="hidden sm:inline text-[11px] font-mono text-slate-400 dark:text-zinc-500">
                      {mod.whiteboardRef} · {mod.chapterRef}
                    </span>
                  </div>
                  <p className="text-sm text-slate-500 dark:text-zinc-400 leading-relaxed pl-6">
                    {mod.subtitle}
                  </p>
                </div>
                {done ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                ) : (
                  <ArrowRight className="w-4 h-4 text-slate-400 dark:text-zinc-600 group-hover:text-slate-900 dark:group-hover:text-zinc-200 shrink-0 transition-colors" />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Foundation Bridge */}
      <section className="space-y-3">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
          Foundation Bridge (TCJA Tax, NOWC, Free Cash Flow &amp; Ratios)
        </h3>
        <div className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#111114] overflow-hidden">
          {bridgeModules.map((mod) => {
            const done = progress.completedLessons.includes(mod.id);
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onNavigate(mod.id)}
                className="w-full px-5 py-4 hover:bg-slate-50 dark:hover:bg-zinc-900/60 text-left transition-colors cursor-pointer group flex items-center justify-between gap-4"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-mono text-slate-400 dark:text-zinc-500">
                      0{mod.number}
                    </span>
                    <span className="text-[15px] font-semibold text-slate-900 dark:text-zinc-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      {mod.title}
                    </span>
                    <span className="hidden sm:inline text-[11px] font-mono text-slate-400 dark:text-zinc-500">
                      {mod.chapterRef}
                    </span>
                  </div>
                  <p className="text-sm text-slate-500 dark:text-zinc-400 leading-relaxed pl-6">
                    {mod.subtitle}
                  </p>
                </div>
                {done ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                ) : (
                  <ArrowRight className="w-4 h-4 text-slate-400 dark:text-zinc-600 group-hover:text-slate-900 dark:group-hover:text-zinc-200 shrink-0 transition-colors" />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Practice Arsenal */}
      <section className="space-y-3">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
          Exam Practice &amp; Revision Tools
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {practiceModules.map((mod) => (
            <button
              key={mod.id}
              type="button"
              onClick={() => onNavigate(mod.id)}
              className="p-4 rounded-xl bg-white dark:bg-[#111114] border border-slate-200 dark:border-zinc-800 hover:border-slate-300 dark:hover:border-zinc-700 text-left transition-colors cursor-pointer group flex items-center justify-between gap-3"
            >
              <div className="space-y-1 min-w-0">
                <div className="text-sm font-semibold text-slate-900 dark:text-zinc-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  {mod.title}
                </div>
                <p className="text-xs text-slate-500 dark:text-zinc-400 line-clamp-2">
                  {mod.subtitle}
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 dark:text-zinc-600 group-hover:text-slate-900 dark:group-hover:text-zinc-200 shrink-0" />
            </button>
          ))}
        </div>
      </section>

      {/* Calm Collapsible Reference Accordions */}
      <section className="space-y-3 pt-2 border-t border-slate-200/80 dark:border-zinc-800/80">
        <button
          type="button"
          onClick={() => setShowMapping((v) => !v)}
          className="w-full px-5 py-3.5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#111114] flex items-center justify-between text-left cursor-pointer"
        >
          <span className="text-sm font-medium text-slate-800 dark:text-zinc-200">
            Whiteboard Syllabus → Brigham &amp; Ehrhardt 16e Chapter Mapping &amp; Rules
          </span>
          {showMapping ? (
            <ChevronUp className="w-4 h-4 text-slate-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400" />
          )}
        </button>

        {showMapping && (
          <div className="p-5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#111114] space-y-4 text-sm">
            <p className="text-slate-600 dark:text-zinc-400 leading-relaxed">
              Your whiteboard lists Brigham &amp; Houston chapter numbers (Ch 5, 8, 9, 10, 11). In Brigham &amp; Ehrhardt 16e, these map 1-to-1 to Chapters 4, 6, 7, 9, and 10.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              {[
                { wb: 'Whiteboard Ch 5 → 16e Ch 4', t: 'Time Value of Money' },
                { wb: 'Whiteboard Ch 8 → 16e Ch 6', t: 'Risk & Rates of Return' },
                { wb: 'Whiteboard Ch 9 → 16e Ch 7', t: 'Stocks & FCF Valuation' },
                { wb: 'Whiteboard Ch 10 → 16e Ch 9', t: 'Cost of Capital (WACC)' },
                { wb: 'Whiteboard Ch 11 → 16e Ch 10', t: 'Basics of Capital Budgeting' },
                { wb: 'Bridge → 16e Ch 2–3 & 11A', t: '21% TCJA, NOWC, FCF & Ratios' },
              ].map((m) => (
                <div
                  key={m.wb}
                  className="p-3 rounded-lg bg-slate-50 dark:bg-[#09090B] border border-slate-200/80 dark:border-zinc-800"
                >
                  <div className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                    {m.wb}
                  </div>
                  <div className="text-slate-600 dark:text-zinc-300 mt-0.5">{m.t}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setShowPacing((v) => !v)}
          className="w-full px-5 py-3.5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#111114] flex items-center justify-between text-left cursor-pointer"
        >
          <span className="text-sm font-medium text-slate-800 dark:text-zinc-200">
            3-Hour (180-Minute) Exam Pacing Strategy
          </span>
          {showPacing ? (
            <ChevronUp className="w-4 h-4 text-slate-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400" />
          )}
        </button>

        {showPacing && (
          <div className="p-5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#111114] space-y-2.5">
            {THREE_HOUR_STRATEGY.map((s) => (
              <div
                key={s.window}
                className="py-2.5 border-b last:border-b-0 border-slate-100 dark:border-zinc-800/70 flex flex-col sm:flex-row sm:items-start gap-1.5 sm:gap-4"
              >
                <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400 sm:w-28 shrink-0">
                  {s.window}
                </span>
                <div className="space-y-0.5">
                  <div className="text-sm font-medium text-slate-900 dark:text-zinc-100">
                    {s.phase}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-zinc-400 leading-relaxed">
                    {s.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
