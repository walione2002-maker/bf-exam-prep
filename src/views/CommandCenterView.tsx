import { useState } from 'react';
import {
  ArrowRight,
  BookOpenCheck,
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
import { getModuleAccent } from '../data/themeAccents';
import type { ModuleId } from '../types';

interface CommandCenterViewProps {
  onNavigate: (id: ModuleId) => void;
  onOpenFormulaLab: () => void;
}

const THREE_HOUR_STRATEGY = [
  {
    window: '0:00 – 0:10',
    phase: 'Paper Scan, Formula Margin Notes & Sign Audit',
    detail:
      'Jot down core TVM factors, CAPM, Gordon, WACC (using w_p r_p & w_c r_s), and NPV equations cleanly, underline corporate tax rates (Allied 40% Fed+State or stated T), convert subannual rates into periodic I/M & M×N, and flag D_0 vs. D_1.',
  },
  {
    window: '0:10 – 0:50',
    phase: 'Time Value of Money & Risk / CAPM Foundation',
    detail:
      'Draw timelines first. Multiply Ordinary Annuity factors by (1 + I) ONLY for beginning-of-period payments, use (T - 1) for sample SD, and separate Market Return r_M from Market Risk Premium RP_M.',
  },
  {
    window: '0:50 – 1:40',
    phase: 'Stocks & Corporate FCF Valuation',
    detail:
      'Compute Horizon Value P_T or HV_T manually at Year T, discount back by (1 + r)^T, add Nonoperating Assets, subtract Debt & Preferred Stock, and divide by shares outstanding.',
  },
  {
    window: '1:40 – 2:20',
    phase: 'Cost of Capital (Target Market-Value WACC)',
    detail:
      'Strip Accounts Payable and Accruals from capital weights. Double semiannual YTM (solved via manual linear interpolation) before (1 - T). Apply flotation F only to preferred / new external equity.',
  },
  {
    window: '2:20 – 2:50',
    phase: 'Capital Budgeting (NPV, IRR, MIRR & EAA)',
    detail:
      'Compute NPV term-by-term and always pick highest positive NPV on mutually exclusive conflicts; interpolate IRR manually; use MIRR for nonnormal cash flows; use Replacement Chain / EAA for unequal lives.',
  },
  {
    window: '2:50 – 3:00',
    phase: 'Sanity Check & Algebraic Verification',
    detail:
      'Confirm g < r_s, verify capital weights sum to 100%, check units ($ vs $M vs %), and confirm every manual formula substitution step is written clearly.',
  },
];

export function CommandCenterView({
  onNavigate,
  onOpenFormulaLab,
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
    <div className="w-full min-w-0 space-y-10 pb-16">
      {/* Full-Width Split Hero & Live Progress */}
      <header className="grid grid-cols-1 xl:grid-cols-12 gap-6 xl:gap-8 items-start pb-8 border-b border-slate-200/80 dark:border-zinc-800/80">
        <div className="xl:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-gradient-to-r from-emerald-500/15 via-teal-500/15 to-sky-500/15 border border-emerald-300 dark:border-emerald-500/40 text-[11px] font-mono font-semibold text-emerald-700 dark:text-emerald-300">
              Taken from Brigham &amp; Houston 15e (Fundamentals of Financial Management, 15th Edition)
            </span>
            <span className="text-xs font-mono text-indigo-600 dark:text-indigo-400 font-medium">
              FAST-NUCES Karachi · AF2004 · 3-Hour Manual Formula Final
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl xl:text-4xl font-bold tracking-tight text-slate-900 dark:text-zinc-100">
            Master Every Formula &amp; Concept From Scratch
          </h2>
          <p className="text-base text-slate-600 dark:text-zinc-300 leading-[1.78]">
            Taken directly from{' '}
            <strong className="text-slate-900 dark:text-zinc-100">
              Brigham &amp; Houston 15e
            </strong>{' '}
            (<em>Fundamentals of Financial Management</em>, 15th Edition), matching your classroom whiteboard final syllabus chapter-for-chapter (Ch 5, 8, 9, 10 &amp; 11). Built specifically for solving 100% manually by algebraic formulas and handwritten steps (zero financial calculator)—with intuition, worked derivations, and instant practice after every concept.
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('tvm')}
              className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-xs font-semibold text-white shadow-sm shadow-emerald-600/20 transition-all cursor-pointer"
            >
              <span>Start Studying (15e Ch 5: TVM)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('mock-finals')}
              className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-50 dark:bg-amber-500/15 hover:bg-amber-100 dark:hover:bg-amber-500/25 border border-amber-200 dark:border-amber-500/35 text-xs font-semibold text-amber-800 dark:text-amber-200 transition-colors cursor-pointer"
            >
              <Target className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              <span>3-Hour Mock Finals</span>
            </button>
            <button
              type="button"
              onClick={onOpenFormulaLab}
              className="min-h-[42px] inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-indigo-50 dark:bg-indigo-500/15 hover:bg-indigo-100 dark:hover:bg-indigo-500/25 border border-indigo-200 dark:border-indigo-500/35 text-xs font-semibold text-indigo-700 dark:text-indigo-200 transition-colors cursor-pointer"
            >
              <BookOpenCheck className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>Formula Lab</span>
            </button>
          </div>
        </div>

        {/* Colorful Progress Summary */}
        <div className="xl:col-span-5 rounded-xl bg-white dark:bg-[#111520] border border-slate-200 dark:border-zinc-800 p-5 sm:p-6 space-y-4 relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500 via-sky-500 to-indigo-500" />
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-mono font-bold bg-gradient-to-r from-emerald-600 via-sky-600 to-indigo-600 dark:from-emerald-400 dark:via-sky-400 dark:to-indigo-400 bg-clip-text text-transparent tabular-nums">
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

          <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-zinc-800/80 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-sky-500 to-indigo-500 transition-all duration-500"
              style={{ width: `${readinessPercent}%` }}
            />
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1 text-xs">
            <div className="p-2.5 rounded-lg bg-emerald-50/75 dark:bg-emerald-950/25 border border-emerald-200/80 dark:border-emerald-500/25">
              <div className="text-emerald-700 dark:text-emerald-300 font-medium">Chapters Mastered</div>
              <div className="font-mono font-bold text-sm text-emerald-950 dark:text-emerald-100 mt-0.5 tabular-nums">
                {completedLessonsCount} / {TOTAL_LESSON_MODULES}
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-sky-50/75 dark:bg-sky-950/25 border border-sky-200/80 dark:border-sky-500/25">
              <div className="text-sky-700 dark:text-sky-300 font-medium">Concept Checks</div>
              <div className="font-mono font-bold text-sm text-sky-950 dark:text-sky-100 mt-0.5 tabular-nums">
                {conceptChecksDone} / {TOTAL_CONCEPT_CHECKS}
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-indigo-50/75 dark:bg-indigo-950/25 border border-indigo-200/80 dark:border-indigo-500/25">
              <div className="text-indigo-700 dark:text-indigo-300 font-medium">Capstone Problems</div>
              <div className="font-mono font-bold text-sm text-indigo-950 dark:text-indigo-100 mt-0.5 tabular-nums">
                {passedTasksCount} / {TOTAL_PRACTICE_TASKS}
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-amber-50/75 dark:bg-amber-950/25 border border-amber-200/80 dark:border-amber-500/25">
              <div className="text-amber-700 dark:text-amber-300 font-medium">Mocks / Quiz / Traps</div>
              <div className="font-mono font-bold text-sm text-amber-950 dark:text-amber-100 mt-0.5 tabular-nums">
                {Object.keys(progress.passedMocks).length}/{TOTAL_MOCK_EXAMS} ·{' '}
                {progress.quizCorrectIds.length}/{TOTAL_QUIZ_QUESTIONS} ·{' '}
                {progress.solvedTraps.length}/{TOTAL_TRAPS}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Core Syllabus Modules — Responsive Full-Width Grid */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-base font-semibold text-slate-900 dark:text-zinc-100">
            Final Exam Core Syllabus (5 Whiteboard Chapters)
          </h3>
          <span className="text-xs font-mono text-slate-400 dark:text-zinc-500">
            100% Manual Formulas · Practice Right After Every Concept
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-4">
          {coreModules.map((mod) => {
            const done = progress.completedLessons.includes(mod.id);
            const accent = getModuleAccent(mod.id);
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onNavigate(mod.id)}
                className={`p-5 rounded-xl bg-white dark:bg-[#111520] border border-slate-200 dark:border-zinc-800 ${accent.cardBorderHover} text-left transition-all cursor-pointer group flex flex-col justify-between gap-4 relative overflow-hidden`}
              >
                <div className={`absolute inset-x-0 top-0 h-1 ${accent.cardTopStripe}`} />
                <div className="space-y-2.5 pt-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-md border text-[11px] font-mono font-semibold ${accent.badgeBg} ${accent.badgeText}`}>
                      0{mod.number} · {mod.whiteboardRef} ({mod.chapterRef})
                    </span>
                    {done ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    ) : (
                      <ArrowRight className={`w-4 h-4 text-slate-400 dark:text-zinc-500 ${accent.cardTitleHover} shrink-0 transition-colors`} />
                    )}
                  </div>
                  <div className={`text-lg font-bold text-slate-900 dark:text-zinc-100 ${accent.cardTitleHover} transition-colors`}>
                    {mod.title}
                  </div>
                  <p className="text-sm text-slate-500 dark:text-zinc-400 leading-relaxed">
                    {mod.subtitle}
                  </p>
                </div>
              </button>
            );
          })}

          {/* Place Foundation Bridge cleanly beside Core Ch 1-5 on 3-col grids! */}
          {bridgeModules.map((mod) => {
            const done = progress.completedLessons.includes(mod.id);
            const accent = getModuleAccent(mod.id);
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onNavigate(mod.id)}
                className={`p-5 rounded-xl bg-white dark:bg-[#111520] border border-slate-200 dark:border-zinc-800 ${accent.cardBorderHover} text-left transition-all cursor-pointer group flex flex-col justify-between gap-4 relative overflow-hidden`}
              >
                <div className={`absolute inset-x-0 top-0 h-1 ${accent.cardTopStripe}`} />
                <div className="space-y-2.5 pt-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-md border text-[11px] font-mono font-semibold ${accent.badgeBg} ${accent.badgeText}`}>
                      0{mod.number} · Foundation Bridge ({mod.chapterRef})
                    </span>
                    {done ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    ) : (
                      <ArrowRight className={`w-4 h-4 text-slate-400 dark:text-zinc-500 ${accent.cardTitleHover} shrink-0 transition-colors`} />
                    )}
                  </div>
                  <div className={`text-lg font-bold text-slate-900 dark:text-zinc-100 ${accent.cardTitleHover} transition-colors`}>
                    {mod.title}
                  </div>
                  <p className="text-sm text-slate-500 dark:text-zinc-400 leading-relaxed">
                    {mod.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Practice Arsenal — 4-Across Full Width */}
      <section className="space-y-4">
        <h3 className="text-base font-semibold text-slate-900 dark:text-zinc-100">
          3-Hour Exam Practice &amp; Formula Reference
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {practiceModules.map((mod) => {
            const accent = getModuleAccent(mod.id);
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onNavigate(mod.id)}
                className={`p-5 rounded-xl bg-white dark:bg-[#111520] border border-slate-200 dark:border-zinc-800 ${accent.cardBorderHover} text-left transition-all cursor-pointer group flex flex-col justify-between gap-3 relative overflow-hidden`}
              >
                <div className={`absolute inset-x-0 top-0 h-1 ${accent.cardTopStripe}`} />
                <div className="space-y-2 pt-0.5">
                  <div className="flex items-center justify-between">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-md border text-[11px] font-mono font-semibold ${accent.badgeBg} ${accent.badgeText}`}>
                      {mod.chapterRef}
                    </span>
                    <ArrowRight className={`w-4 h-4 text-slate-400 dark:text-zinc-500 ${accent.cardTitleHover} shrink-0 transition-colors`} />
                  </div>
                  <div className={`text-base font-bold text-slate-900 dark:text-zinc-100 ${accent.cardTitleHover} transition-colors`}>
                    {mod.title}
                  </div>
                  <p className="text-sm text-slate-500 dark:text-zinc-400 leading-relaxed">
                    {mod.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Reference Accordions Side-by-Side on Wide Screens */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-2 border-t border-slate-200/80 dark:border-zinc-800/80">
        <div className="space-y-2">
          <button
            type="button"
            onClick={() => setShowMapping((v) => !v)}
            className="w-full px-5 py-3.5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#111114] flex items-center justify-between text-left cursor-pointer"
          >
            <span className="text-sm font-medium text-slate-800 dark:text-zinc-200">
              Whiteboard Syllabus → Brigham &amp; Houston 15e Direct Match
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
                Your whiteboard final syllabus lists Chapters 5, 8, 9, 10, and 11—which match <strong>Brigham &amp; Houston 15e</strong> (<em>Fundamentals of Financial Management</em>, 15th Edition) chapter-for-chapter 1-to-1, plus supporting bridge foundations from Chapters 3, 4, and 12.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                {[
                  { wb: 'Whiteboard Ch 5 = 15e Ch 5', t: 'Time Value of Money' },
                  { wb: 'Whiteboard Ch 8 = 15e Ch 8', t: 'Risk & Rates of Return (+ Ch 2-7 EMH)' },
                  { wb: 'Whiteboard Ch 9 = 15e Ch 9', t: 'Stocks & Their Valuation' },
                  { wb: 'Whiteboard Ch 10 = 15e Ch 10', t: 'The Cost of Capital (WACC)' },
                  { wb: 'Whiteboard Ch 11 = 15e Ch 11', t: 'The Basics of Capital Budgeting' },
                  { wb: 'Bridge = 15e Ch 3, 4 & 12-7/12A', t: '2017 Taxes, NOWC, FCF, Ratios, MACRS & EAA' },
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
        </div>

        <div className="space-y-2">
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
        </div>
      </section>
    </div>
  );
}
