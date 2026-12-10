import {
  AlertTriangle,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Clock,
  FileSpreadsheet,
  Flame,
  Layers,
  RotateCcw,
  ShieldCheck,
  Target,
} from 'lucide-react';
import {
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
    phase: 'Paper Scan, Sign Audit & Calculator Setup',
    detail:
      'Verify BA II Plus is in END mode (unless Annuity Due), check P/Y = 1, underline exact tax rates (21% TCJA or specified state+fed), and flag D_0 vs. D_1 on stock questions.',
  },
  {
    window: '0:10 – 0:50',
    phase: 'Time Value of Money & Risk/CAPM Foundation',
    detail:
      'Lock in fast marks on timelines, EAR conversions, loan amortization splits, discrete/historical SD (T-1!), portfolio beta, and Security Market Line calculations.',
  },
  {
    window: '0:50 – 1:40',
    phase: 'Stocks & Corporate FCF Valuation',
    detail:
      'Draw explicit dividend/FCF timelines. Compute Horizon Value P_T = D_{T+1}/(r_s - g_L) or HV_T = FCF_{T+1}/(WACC - g_L), add nonoperating assets, subtract Debt & Preferred.',
  },
  {
    window: '1:40 – 2:20',
    phase: 'Cost of Capital (Target Market-Value WACC)',
    detail:
      'Strip Accounts Payable and Accruals from capital weights. Double semiannual bond YTMs before multiplying by (1 - T). Apply flotation F only to preferred / new external equity.',
  },
  {
    window: '2:20 – 2:50',
    phase: 'Capital Budgeting (NPV, IRR, MIRR, Crossover & EAA)',
    detail:
      'Always pick higher NPV on mutually exclusive conflicts below crossover rate; use MIRR for nonnormal cash flows; apply Replacement Chain / EAA for unequal lives.',
  },
  {
    window: '2:50 – 3:00',
    phase: 'Final 10-Minute Sanity & Trap Check',
    detail:
      'Check units ($ vs $M vs %), confirm g_L < r_s, verify WACC weights sum to 100%, and double-check that every question shows full formula substitution.',
  },
];

export function CommandCenterView({
  onNavigate,
  onOpenCalculator,
}: CommandCenterViewProps) {
  const { progress, readinessPercent, resetProgress } = useProgress();

  const coreModules = MODULES_META.filter((m) => m.tier === 'core');
  const bridgeModules = MODULES_META.filter((m) => m.tier === 'bridge');
  const practiceModules = MODULES_META.filter((m) => m.tier === 'practice');

  const completedLessonsCount = progress.completedLessons.filter((id) =>
    VALID_LESSON_IDS.has(id)
  ).length;
  const passedTasksCount = Object.values(progress.passedTasks).filter(
    (s) => s >= 100
  ).length;

  return (
    <div className="max-w-4xl mx-auto min-w-0 space-y-6 sm:space-y-8 pb-16">
      {/* Hero Banner */}
      <div className="rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#111114] p-4 sm:p-8 shadow-xs dark:shadow-xl space-y-5 sm:space-y-6 min-w-0">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-xs font-mono text-emerald-700 dark:text-emerald-300">
            <Flame className="w-3.5 h-3.5 shrink-0" />
            <span>FAST-NUCES Karachi · AF2004 Business Finance · 3-Hour Final</span>
          </div>
          <h2 className="text-xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-[#F4F4F5]">
            AF2004 Business Finance Final Exam Command Center
          </h2>
          <p className="text-[15.5px] sm:text-base text-slate-600 dark:text-zinc-300 leading-[1.7]">
            Compiled directly from your classroom whiteboard syllabus and{' '}
            <em>Brigham &amp; Ehrhardt 16e</em> (2017 TCJA rules &amp; MicroDrive case).
            Master all 5 tested chapters with interactive simulators, live KaTeX
            derivations, a built-in BA II Plus &amp; NPV/IRR workbench, and 4 full{' '}
            <strong>3-hour (180-minute)</strong> auto-graded mock finals.
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('tvm')}
              className="min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white transition-colors cursor-pointer"
            >
              <span>Start Core Syllabus (TVM)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('mock-finals')}
              className="min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-[#18181D] dark:hover:bg-zinc-800 border border-slate-300 dark:border-[#27272A] text-xs font-semibold text-slate-800 dark:text-[#F4F4F5] transition-colors cursor-pointer"
            >
              <Target className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              <span>Launch 3-Hr Mock Final (180m)</span>
            </button>
            <button
              type="button"
              onClick={onOpenCalculator}
              className="min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white hover:bg-slate-100 dark:bg-[#09090B] dark:hover:bg-[#18181D] border border-slate-300 dark:border-[#27272A] text-xs font-semibold text-emerald-700 dark:text-emerald-300 transition-colors cursor-pointer"
            >
              <Calculator className="w-3.5 h-3.5" />
              <span>Open BA II Plus &amp; NPV Calc</span>
            </button>
          </div>
        </div>

        {/* Readiness Progress Strip */}
        <div className="rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A] p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                Overall Final Exam Readiness
              </span>
              <div className="text-2xl font-mono font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                {readinessPercent}%
              </div>
            </div>
            <button
              type="button"
              onClick={resetProgress}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-rose-50 dark:bg-[#111114] dark:hover:bg-zinc-800 border border-slate-200 dark:border-[#27272A] text-xs text-slate-600 dark:text-zinc-400 hover:text-rose-700 dark:hover:text-rose-300 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Progress
            </button>
          </div>

          <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-zinc-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-cyan-500 to-violet-500 transition-all duration-500"
              style={{ width: `${readinessPercent}%` }}
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-mono tabular-nums">
            <div className="p-2.5 rounded-lg bg-white dark:bg-[#111114] border border-slate-200 dark:border-[#27272A]">
              <div className="text-slate-500 dark:text-zinc-500">Modules Mastered</div>
              <div className="text-slate-900 dark:text-[#F4F4F5] font-bold mt-0.5">
                {completedLessonsCount}/{TOTAL_LESSON_MODULES}
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-white dark:bg-[#111114] border border-slate-200 dark:border-[#27272A]">
              <div className="text-slate-500 dark:text-zinc-500">Auto-Graded Tasks</div>
              <div className="text-emerald-700 dark:text-emerald-300 font-bold mt-0.5">
                {passedTasksCount}/{TOTAL_PRACTICE_TASKS}
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-white dark:bg-[#111114] border border-slate-200 dark:border-[#27272A]">
              <div className="text-slate-500 dark:text-zinc-500">Trap Drills</div>
              <div className="text-amber-700 dark:text-amber-300 font-bold mt-0.5">
                {progress.solvedTraps.length}/{TOTAL_TRAPS}
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-white dark:bg-[#111114] border border-slate-200 dark:border-[#27272A]">
              <div className="text-slate-500 dark:text-zinc-500">3h Mock Finals</div>
              <div className="text-cyan-700 dark:text-cyan-300 font-bold mt-0.5">
                {Object.keys(progress.passedMocks).length}/{TOTAL_MOCK_EXAMS} · Quiz {progress.quizCorrectIds.length}/{TOTAL_QUIZ_QUESTIONS}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Whiteboard Syllabus Mapping Alert */}
      <section className="rounded-2xl border border-amber-300 dark:border-amber-500/40 bg-white dark:bg-[#111114] p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <h3 className="text-base font-bold text-slate-900 dark:text-[#F4F4F5]">
              Exact Whiteboard Syllabus → Brigham &amp; Ehrhardt 16e Mapping
            </h3>
          </div>
          <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300">
            Verified Against Textbook TOC
          </span>
        </div>

        <p className="text-[15px] text-slate-700 dark:text-zinc-300 leading-[1.7]">
          Your classroom whiteboard lists <strong>5 Final Exam chapters</strong> using
          Brigham &amp; Houston numbering (Ch 5, 8, 9, 10, 11). In your workspace
          textbook (<em>Brigham &amp; Ehrhardt 16e</em>), those exact 5 topics map cleanly
          as follows:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
          {[
            { wb: 'Whiteboard Ch 5', bk: '16e Chapter 4', topic: 'Time Value of Money' },
            { wb: 'Whiteboard Ch 8', bk: '16e Chapter 6', topic: 'Risk & Rates of Return' },
            { wb: 'Whiteboard Ch 9', bk: '16e Chapter 7', topic: 'Stocks & Their Valuation (+ FCF)' },
            { wb: 'Whiteboard Ch 10', bk: '16e Chapter 9', topic: 'The Cost of Capital (WACC)' },
            { wb: 'Whiteboard Ch 11', bk: '16e Chapter 10', topic: 'Basics of Capital Budgeting' },
            { wb: 'Prerequisite Rules', bk: '16e Ch 2–3 & 11A', topic: '21% TCJA, NOWC, FCF & Ratios' },
          ].map((item) => (
            <div
              key={item.wb}
              className="p-3 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A]"
            >
              <div className="font-mono font-bold text-emerald-700 dark:text-emerald-400">
                {item.wb} → {item.bk}
              </div>
              <div className="text-slate-700 dark:text-zinc-300 mt-1 font-medium">
                {item.topic}
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-[#14120F] border border-amber-200 dark:border-amber-500/35 flex items-start gap-3 text-[14.5px] text-amber-950 dark:text-amber-100/90 leading-[1.65]">
          <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div>
            <strong>Exam-Day 16e Rule Check:</strong> Exclude{' '}
            <strong>Short-Term Investments</strong> and <strong>Notes Payable</strong>{' '}
            from <code>NOWC</code>, exclude <strong>Accounts Payable &amp; Accruals</strong>{' '}
            from <code>WACC</code> weights, apply <strong>(1 - T)</strong> ONLY to debt
            (21% TCJA flat federal or stated combined tax), and ALWAYS pick highest{' '}
            <strong>NPV</strong> on mutually exclusive conflicts!
          </div>
        </div>
      </section>

      {/* Quadrant 1: Core Syllabus */}
      <section className="rounded-2xl border border-emerald-200 dark:border-emerald-500/35 bg-white dark:bg-[#111114] p-6 space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <h3 className="text-base font-bold text-slate-900 dark:text-[#F4F4F5]">
              FINAL EXAM CORE — 5 Whiteboard Chapters
            </h3>
          </div>
          <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
            100% Tested Syllabus
          </span>
        </div>

        <div className="space-y-3">
          {coreModules.map((mod) => {
            const done = progress.completedLessons.includes(mod.id);
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onNavigate(mod.id)}
                className="w-full p-4 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A] hover:border-emerald-400 dark:hover:border-emerald-500/50 text-left transition-all cursor-pointer group flex items-center justify-between gap-4"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                      {mod.whiteboardRef} ({mod.chapterRef})
                    </span>
                    <span className="text-base font-bold text-slate-900 dark:text-[#F4F4F5]">
                      {mod.title}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                    {mod.subtitle}
                  </p>
                </div>
                {done ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                ) : (
                  <ArrowRight className="w-4 h-4 text-slate-400 dark:text-zinc-500 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 shrink-0 transition-colors" />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Quadrant 2: Foundation Bridge */}
      <section className="rounded-2xl border border-cyan-200 dark:border-cyan-500/35 bg-white dark:bg-[#111114] p-6 space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
            <h3 className="text-base font-bold text-slate-900 dark:text-[#F4F4F5]">
              16E FOUNDATION BRIDGE — TCJA Taxes, NOWC &amp; Free Cash Flow
            </h3>
          </div>
          <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-cyan-50 dark:bg-cyan-500/15 text-cyan-700 dark:text-cyan-300">
            Embedded in Ch 7, 9 &amp; 10
          </span>
        </div>

        <div className="space-y-3">
          {bridgeModules.map((mod) => {
            const done = progress.completedLessons.includes(mod.id);
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onNavigate(mod.id)}
                className="w-full p-4 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A] hover:border-cyan-400 dark:hover:border-cyan-500/50 text-left transition-all cursor-pointer group flex items-center justify-between gap-4"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-mono font-semibold text-cyan-700 dark:text-cyan-400">
                      {mod.chapterRef}
                    </span>
                    <span className="text-base font-bold text-slate-900 dark:text-[#F4F4F5]">
                      {mod.title}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                    {mod.subtitle}
                  </p>
                </div>
                {done ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                ) : (
                  <ArrowRight className="w-4 h-4 text-slate-400 dark:text-zinc-500 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 shrink-0 transition-colors" />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Quadrant 3: Practice Arsenal */}
      <section className="rounded-2xl border border-amber-200 dark:border-amber-500/35 bg-white dark:bg-[#111114] p-6 space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <h3 className="text-base font-bold text-slate-900 dark:text-[#F4F4F5]">
              3-HOUR EXAM PRACTICE ARSENAL
            </h3>
          </div>
          <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300">
            Mock Finals · Traps · Quiz · Appendix C
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {practiceModules.map((mod) => (
            <button
              key={mod.id}
              type="button"
              onClick={() => onNavigate(mod.id)}
              className="p-4 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A] hover:border-amber-400 dark:hover:border-amber-500/50 text-left transition-all cursor-pointer group flex items-center justify-between gap-3"
            >
              <div className="space-y-1 min-w-0">
                <div className="text-xs font-mono font-semibold text-amber-700 dark:text-amber-400">
                  {mod.chapterRef}
                </div>
                <div className="text-sm font-bold text-slate-900 dark:text-[#F4F4F5]">
                  {mod.title}
                </div>
                <p className="text-xs text-slate-600 dark:text-zinc-400 line-clamp-2">
                  {mod.subtitle}
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 dark:text-zinc-500 group-hover:text-amber-500 shrink-0" />
            </button>
          ))}
        </div>
      </section>

      {/* 3-Hour Pacing Strategy */}
      <section className="rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#111114] p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <h3 className="text-base font-bold text-slate-900 dark:text-[#F4F4F5]">
            3-Hour (180-Minute) Final Exam Pacing Blueprint
          </h3>
        </div>
        <div className="space-y-2.5">
          {THREE_HOUR_STRATEGY.map((s) => (
            <div
              key={s.window}
              className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A] flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4"
            >
              <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400 shrink-0 sm:w-28">
                {s.window}
              </span>
              <div className="space-y-0.5">
                <div className="text-sm font-semibold text-slate-900 dark:text-[#F4F4F5]">
                  {s.phase}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                  {s.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
