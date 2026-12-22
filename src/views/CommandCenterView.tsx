import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  BookOpenCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  CircleDot,
  GitBranch,
  Layers,
  Map,
  RotateCcw,
  Target,
} from 'lucide-react';
import { prefetchLessonModule } from '../data/lessonsRegistry';
import { MathOnlyText } from '../components/GlossaryText';
import {
  LESSON_MANIFEST,
  MOCK_EXAM_MANIFEST,
  TOTAL_CONCEPT_CHECKS,
  TOTAL_CONCEPTS,
  TOTAL_LESSON_MODULES,
  TOTAL_MOCK_EXAMS,
  TOTAL_PRACTICE_TASKS,
  TOTAL_QUIZ_QUESTIONS,
  TOTAL_TRAPS,
  VALID_CONCEPT_CHECK_IDS,
  VALID_LESSON_IDS,
  VALID_MOCK_IDS,
  VALID_QUIZ_IDS,
  VALID_TASK_IDS,
  VALID_TRAP_IDS,
} from '../data/syllabusManifest';
import { useProgress } from '../hooks/useProgress';
import { MODULES_META } from '../data/navigation';
import { getModuleAccent } from '../data/themeAccents';
import type { ModuleId } from '../types';

interface CommandCenterViewProps {
  onNavigate: (id: ModuleId, sectionId?: string) => void;
  onOpenFormulaLab: () => void;
  lastVisitedModule?: ModuleId | null;
}

const THREE_HOUR_STRATEGY = [
  {
    window: '0:00 – 0:10',
    phase: 'Paper Scan, Formula Margin Notes & Sign Audit',
    detail:
      'Jot down core TVM factors (Ch 5), CAPM/SML (Ch 8), Gordon & Sec. 9-7 FCF bridge (Ch 9), WACC (Ch 10), and NPV/IRR/MIRR equations (Ch 11). Convert subannual rates into periodic I/M & M×N, and flag D_0 vs. D_1.',
  },
  {
    window: '0:10 – 0:45',
    phase: 'Ch 5 Time Value of Money & Ch 8 Risk / CAPM',
    detail:
      'Draw timelines first. Multiply Ordinary Annuity factors by (1 + I) ONLY for beginning-of-period payments, use (N − 1) for historical sample Est. σ, and separate Market Return r_M from Market Risk Premium RP_M.',
  },
  {
    window: '0:45 – 1:30',
    phase: 'Ch 9 Stocks & Their Valuation (DDM, Sec. 9-7 FCF & Preferred)',
    detail:
      'Compute Horizon Value P_N or HV_N manually at Year N, discount back by (1 + r)^N, add Non-operating Assets, subtract Debt & Preferred Stock, and divide by shares outstanding.',
  },
  {
    window: '1:30 – 2:10',
    phase: 'Ch 10 The Cost of Capital (WACC)',
    detail:
      'Exclude Accounts Payable and Accruals from capital weights. Double semiannual YTM before (1 − T). Apply flotation F only to preferred / new external equity, and locate the Retained Earnings Breakpoint when needed.',
  },
  {
    window: '2:10 – 2:50',
    phase: 'Ch 11 Capital Budgeting Case Study (NPV, IRR, MIRR & Payback)',
    detail:
      'Expect a case-study question here: compute NPV term-by-term and pick highest positive NPV on mutually exclusive conflicts; interpolate IRR manually; use MIRR for nonnormal cash flows; compute Regular & Discounted Payback clearly.',
  },
  {
    window: '2:50 – 3:00',
    phase: 'Sanity Check & Algebraic Verification',
    detail:
      'Confirm g < r_s, verify capital weights sum to 100%, check units ($ vs $M vs %), and verify every manual formula substitution step is written cleanly.',
  },
];

interface RoadmapPhase {
  phaseNumber: string;
  title: string;
  subtitle: string;
  moduleIds: ModuleId[];
}

const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    phaseNumber: 'PHASE 1',
    title: 'Foundations: Time Value & Risk / Return (Ch 5 & Ch 8)',
    subtitle: 'Build the discounting, compounding, volatility, Beta, and CAPM toolkit first.',
    moduleIds: ['tvm', 'risk-return'],
  },
  {
    phaseNumber: 'PHASE 2',
    title: 'Valuation & Hurdle Rate: Stocks & Cost of Capital (Ch 9 & Ch 10)',
    subtitle: 'Master complete Chapter 9 (incl. Sec. 9-7 & App. 9A) and Chapter 10 WACC in exact book order.',
    moduleIds: ['stocks-valuation', 'cost-of-capital'],
  },
  {
    phaseNumber: 'PHASE 3',
    title: 'Case-Study Capstone: The Basics of Capital Budgeting (Ch 11)',
    subtitle: 'Clear all five Ch 11 decision methods (Sec. 11-1 to 11-10) and apply them to full integrated case studies.',
    moduleIds: ['capital-budgeting'],
  },
];

export function CommandCenterView({
  onNavigate,
  onOpenFormulaLab,
  lastVisitedModule,
}: CommandCenterViewProps) {
  const {
    progress,
    completedLessonSet,
    solvedConceptCheckSet,
    readinessPercent,
    resetProgress,
  } = useProgress();
  const [showMapping, setShowMapping] = useState(false);
  const [showPacing, setShowPacing] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({
    tvm: true,
    'risk-return': true,
    'stocks-valuation': true,
    'cost-of-capital': true,
    'capital-budgeting': true,
  });

  const coreModules = MODULES_META.filter((m) => m.tier === 'core');
  const practiceModules = MODULES_META.filter((m) => m.tier === 'practice');

  const resumeMeta =
    lastVisitedModule && lastVisitedModule !== 'command-center'
      ? MODULES_META.find((m) => m.id === lastVisitedModule)
      : null;

  const getModuleStats = (modId: ModuleId) => {
    const lesson = LESSON_MANIFEST[modId];
    if (!lesson) return null;
    const concepts = lesson.concepts;
    const totalChecks = concepts.reduce(
      (acc, c) => acc + 1 + c.numericalIds.length,
      0
    );
    const checksDone = concepts.reduce(
      (acc, c) =>
        acc +
        (solvedConceptCheckSet.has(c.mcqId) ? 1 : 0) +
        c.numericalIds.filter((id) => solvedConceptCheckSet.has(id)).length,
      0
    );
    const totalEoc = lesson.practiceProblemIds.length;
    const eocDone = lesson.practiceProblemIds.filter(
      (id) => (progress.passedTasks[id] ?? 0) >= 70
    ).length;
    const pct =
      totalChecks + totalEoc > 0
        ? Math.round(((checksDone + eocDone) / (totalChecks + totalEoc)) * 100)
        : 0;
    return { checksDone, totalChecks, eocDone, totalEoc, pct };
  };

  const completedLessonsCount = progress.completedLessons.filter((id) =>
    VALID_LESSON_IDS.has(id)
  ).length;
  const conceptChecksDone = (progress.solvedConceptChecks ?? []).filter((id) =>
    VALID_CONCEPT_CHECK_IDS.has(id)
  ).length;
  const passedTasksCount = Object.entries(progress.passedTasks).filter(
    ([id, s]) => VALID_TASK_IDS.has(id) && s >= 100
  ).length;
  const passedMocksCount = Object.keys(progress.passedMocks).filter((id) =>
    VALID_MOCK_IDS.has(id)
  ).length;
  const quizCorrectCount = progress.quizCorrectIds.filter((id) =>
    VALID_QUIZ_IDS.has(id)
  ).length;
  const solvedTrapsCount = progress.solvedTraps.filter((id) =>
    VALID_TRAP_IDS.has(id)
  ).length;

  const allExpanded = coreModules.every((m) => !!expandedModules[m.id]);
  const toggleAllRoadmap = () => {
    const next = !allExpanded;
    const map: Record<string, boolean> = {};
    coreModules.forEach((m) => {
      map[m.id] = next;
    });
    setExpandedModules(map);
  };

  const totalConcepts = TOTAL_CONCEPTS;

  return (
    <div className="max-w-5xl mx-auto min-w-0 space-y-10 pb-20">
      {/* Calm Editorial Hero & Live Progress */}
      <header className="grid grid-cols-1 xl:grid-cols-12 gap-6 xl:gap-8 items-start pb-8 border-b border-[#E6E1D6] dark:border-[#262B38]">
        <div className="xl:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#EFECE4] dark:bg-[#1E2330] border border-[#E6E1D6] dark:border-[#2D3343] text-xs font-mono font-medium text-[#57534E] dark:text-[#A1A7B5]">
              Brigham &amp; Houston 15e · Fundamentals of Financial Management
            </span>
          </div>
          <h2 className="font-editorial text-2xl sm:text-4xl font-bold tracking-tight text-[#1C1917] dark:text-[#EAEDF3] leading-[1.2]">
            Business Finance Study Roadmap
          </h2>
          <p className="text-[15.5px] text-[#44403C] dark:text-[#B4BAC8] leading-[1.75] max-w-[66ch]">
            Every chapter and topic begins with a clear explanation and an exact sample problem &amp; verified answer straight from <strong className="text-[#1C1917] dark:text-[#EAEDF3]">Brigham &amp; Houston 15e</strong>. Strictly scoped to the 5 final exam chapters: <strong className="text-[#1C1917] dark:text-[#EAEDF3]">Ch 5, Ch 8, Ch 9, Ch 10 &amp; Ch 11</strong> — every chapter kept together with zero extra chapters.
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            {resumeMeta ? (
              <button
                type="button"
                onClick={() => onNavigate(resumeMeta.id)}
                className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                <span>
                  Resume: {resumeMeta.number}. {resumeMeta.shortTitle}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate('tvm')}
                className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                <span>Start Chapter 5: Time Value of Money</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                document
                  .getElementById('line-by-line-roadmap')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="min-h-[42px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-[#181C25] hover:bg-[#F3EFE6] dark:hover:bg-[#1F2430] border border-[#E6E1D6] dark:border-[#282E3D] text-xs font-semibold text-[#1C1917] dark:text-[#EAEDF3] transition-colors cursor-pointer"
            >
              <Map className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>Study Map ({totalConcepts} Topics)</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('mock-finals')}
              className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-50 dark:bg-amber-500/15 hover:bg-amber-100 dark:hover:bg-amber-500/25 border border-amber-200 dark:border-amber-500/30 text-xs font-semibold text-amber-900 dark:text-amber-200 transition-colors cursor-pointer"
            >
              <Target className="w-3.5 h-3.5 text-amber-700 dark:text-amber-300" />
              <span>3-Hour Mock Finals</span>
            </button>
            <button
              type="button"
              onClick={onOpenFormulaLab}
              className="min-h-[42px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-[#181C25] hover:bg-[#F3EFE6] dark:hover:bg-[#1F2430] border border-[#E6E1D6] dark:border-[#282E3D] text-xs font-semibold text-[#44403C] dark:text-[#C8CDD8] transition-colors cursor-pointer"
            >
              <BookOpenCheck className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>Formula Lab</span>
            </button>
          </div>
        </div>

        {/* Calm Progress Card */}
        <div className="xl:col-span-5 rounded-2xl bg-white dark:bg-[#181C25] border border-[#E6E1D6] dark:border-[#282E3D] p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-mono font-bold text-indigo-700 dark:text-indigo-300 tabular-nums">
                {readinessPercent}%
              </span>
              <span className="text-xs text-[#57534E] dark:text-[#A1A7B5]">
                Overall Readiness
              </span>
            </div>
            {confirmReset ? (
              <div className="inline-flex items-center gap-1.5 text-xs">
                <span className="text-rose-600 dark:text-rose-400 font-medium">Reset all?</span>
                <button
                  type="button"
                  onClick={() => {
                    resetProgress();
                    setConfirmReset(false);
                  }}
                  className="px-2 py-0.5 rounded bg-rose-600 text-white font-semibold hover:bg-rose-500 cursor-pointer"
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2 py-0.5 rounded border border-[#E6E1D6] dark:border-[#282E3D] text-[#57534E] dark:text-[#A1A7B5] cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 text-xs text-[#78716C] hover:text-rose-600 dark:hover:text-rose-400 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            )}
          </div>

          <div className="h-2 w-full rounded-full bg-[#EFECE4] dark:bg-[#232836] overflow-hidden">
            <div
              className="h-full rounded-full bg-indigo-600 dark:bg-indigo-400 transition-all duration-500"
              style={{ width: `${readinessPercent}%` }}
            />
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1 text-xs">
            <div className="p-3 rounded-xl bg-[#FBF9F5] dark:bg-[#13161E] border border-[#E6E1D6] dark:border-[#282E3D]">
              <div className="text-[#57534E] dark:text-[#A1A7B5] font-medium">Chapters</div>
              <div className="font-mono font-bold text-sm text-[#1C1917] dark:text-[#EAEDF3] mt-0.5 tabular-nums">
                {completedLessonsCount} / {TOTAL_LESSON_MODULES}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-[#FBF9F5] dark:bg-[#13161E] border border-[#E6E1D6] dark:border-[#282E3D]">
              <div className="text-[#57534E] dark:text-[#A1A7B5] font-medium">Topic Drills</div>
              <div className="font-mono font-bold text-sm text-[#1C1917] dark:text-[#EAEDF3] mt-0.5 tabular-nums">
                {conceptChecksDone} / {TOTAL_CONCEPT_CHECKS}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-[#FBF9F5] dark:bg-[#13161E] border border-[#E6E1D6] dark:border-[#282E3D]">
              <div className="text-[#57534E] dark:text-[#A1A7B5] font-medium">Book EOC</div>
              <div className="font-mono font-bold text-sm text-[#1C1917] dark:text-[#EAEDF3] mt-0.5 tabular-nums">
                {passedTasksCount} / {TOTAL_PRACTICE_TASKS}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-[#FBF9F5] dark:bg-[#13161E] border border-[#E6E1D6] dark:border-[#282E3D]">
              <div className="text-[#57534E] dark:text-[#A1A7B5] font-medium">Mocks · Quiz · Traps</div>
              <div className="font-mono font-bold text-sm text-[#1C1917] dark:text-[#EAEDF3] mt-0.5 tabular-nums">
                {passedMocksCount}/{TOTAL_MOCK_EXAMS} ·{' '}
                {quizCorrectCount}/{TOTAL_QUIZ_QUESTIONS} ·{' '}
                {solvedTrapsCount}/{TOTAL_TRAPS}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Chapter Overview Cards — Exact 15e Exam Chapters (5, 8, 9, 10, 11) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-editorial text-xl font-bold text-[#1C1917] dark:text-[#EAEDF3]">
            Exam Chapters — Brigham &amp; Houston 15e (Ch 5, 8, 9, 10 &amp; 11)
          </h3>
          <span className="text-xs font-mono text-[#78716C] dark:text-[#8E95A5]">
            Explanation + Book Sample + Exact EOC Problems
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {coreModules.map((mod) => {
            const done = completedLessonSet.has(mod.id);
            const accent = getModuleAccent(mod.id);
            const stats = getModuleStats(mod.id);
            return (
              <button
                key={mod.id}
                type="button"
                onMouseEnter={() => prefetchLessonModule(mod.id)}
                onFocus={() => prefetchLessonModule(mod.id)}
                onClick={() => onNavigate(mod.id)}
                className={`p-5 rounded-2xl bg-white dark:bg-[#181C25] border border-[#E6E1D6] dark:border-[#282E3D] ${accent.cardBorderHover} text-left transition-all cursor-pointer group flex flex-col justify-between gap-4`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-md border border-[#E6E1D6] dark:border-[#282E3D] bg-[#FBF9F5] dark:bg-[#13161E] text-xs font-mono font-semibold text-indigo-700 dark:text-indigo-300">
                      {mod.chapterRef}
                    </span>
                    {done ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    ) : (
                      <ArrowRight className="w-4 h-4 text-[#78716C] group-hover:text-indigo-600 dark:group-hover:text-indigo-300 shrink-0 transition-colors" />
                    )}
                  </div>
                  <div className="text-lg font-bold text-[#1C1917] dark:text-[#EAEDF3] group-hover:text-indigo-700 dark:group-hover:text-indigo-300 transition-colors">
                    {mod.title}
                  </div>
                  <p className="text-sm text-[#57534E] dark:text-[#A1A7B5] leading-relaxed">
                    {mod.subtitle}
                  </p>
                </div>

                {stats && (
                  <div className="space-y-1.5 pt-2 border-t border-[#EDE9DF] dark:border-[#242938] w-full">
                    <div className="flex items-center justify-between text-xs font-mono text-[#78716C] dark:text-[#8E95A5] tabular-nums">
                      <span>
                        Drills {stats.checksDone}/{stats.totalChecks} · Book {stats.eocDone}/{stats.totalEoc}
                      </span>
                      <span className="font-semibold text-[#1C1917] dark:text-[#EAEDF3]">
                        {stats.pct}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#EFECE4] dark:bg-[#232836] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-indigo-600 dark:bg-indigo-400 transition-all duration-300"
                        style={{ width: `${stats.pct}%` }}
                      />
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Complete Line-by-Line Interactive Study Roadmap */}
      <section
        id="line-by-line-roadmap"
        className="scroll-mt-20 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#111520] overflow-hidden"
      >
        <div className="px-5 sm:px-6 py-4 bg-slate-50/90 dark:bg-[#131826] border-b border-slate-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              <GitBranch className="w-4 h-4" />
              Complete Line-by-Line Study Map (All {totalConcepts} Concepts · {TOTAL_PRACTICE_TASKS} Book EOC · 4 Mastery Tools)
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-zinc-100">
              Follow Every Single Line Top-to-Bottom — Nothing Left Out
            </h3>
          </div>
          <button
            type="button"
            onClick={toggleAllRoadmap}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-semibold text-slate-700 dark:text-zinc-200 hover:border-emerald-400 cursor-pointer"
          >
            {allExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            <span>{allExpanded ? 'Collapse All Modules' : 'Expand All Modules'}</span>
          </button>
        </div>

        {/* Exam Scope & Case-Study Strategy Strip */}
        <div className="px-5 sm:px-6 py-3.5 bg-emerald-50/60 dark:bg-emerald-950/20 border-b border-emerald-200/70 dark:border-emerald-500/20 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="space-y-0.5">
            <div className="font-mono font-bold text-emerald-800 dark:text-emerald-300">
              1. Strictly 5 Chapters (15e)
            </div>
            <p className="text-slate-600 dark:text-zinc-300 leading-relaxed">
              Every lesson, formula, quiz, trap &amp; mock question comes strictly from Ch 5, Ch 8, Ch 9, Ch 10 &amp; Ch 11.
            </p>
          </div>
          <div className="space-y-0.5">
            <div className="font-mono font-bold text-indigo-800 dark:text-indigo-300">
              2. Complete Ch 9 Kept Together
            </div>
            <p className="text-slate-600 dark:text-zinc-300 leading-relaxed">
              Sections 9-1 to 9-8 (including Sec. 9-7 Enterprise-Based FCF Model) &amp; App. 9A live inside Chapter 9.
            </p>
          </div>
          <div className="space-y-0.5">
            <div className="font-mono font-bold text-amber-800 dark:text-amber-300">
              3. Ch 11 Case-Study Focus
            </div>
            <p className="text-slate-600 dark:text-zinc-300 leading-relaxed">
              Sir’s note: Capital Budgeting comes as a case study — master each Ch 11 method first, then apply all 5 together.
            </p>
          </div>
        </div>

        <div className="p-4 sm:p-6 space-y-8 bg-slate-50/40 dark:bg-[#0B0D14]">
          {ROADMAP_PHASES.map((phase) => (
            <div key={phase.phaseNumber} className="space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
                <div>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    {phase.phaseNumber}
                  </span>
                  <h4 className="text-base font-bold text-slate-900 dark:text-zinc-100">
                    {phase.title}
                  </h4>
                </div>
                <span className="text-xs text-slate-500 dark:text-zinc-400">
                  {phase.subtitle}
                </span>
              </div>

              <div className="space-y-3">
                {phase.moduleIds.map((modId) => {
                  const mod = MODULES_META.find((m) => m.id === modId);
                  const lesson = LESSON_MANIFEST[modId];
                  if (!mod || !lesson) return null;
                  const accent = getModuleAccent(modId);
                  const stats = getModuleStats(modId);
                  const isOpen = !!expandedModules[modId];
                  const modDone = completedLessonSet.has(modId);
                  const concepts = lesson.concepts;
                  const hasVisualizer =
                    modId === 'tvm' ||
                    modId === 'risk-return' ||
                    modId === 'stocks-valuation' ||
                    modId === 'cost-of-capital' ||
                    modId === 'capital-budgeting';

                  return (
                    <div
                      key={modId}
                      className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#111520] overflow-hidden cv-auto-card"
                    >
                      <div className={`h-1 w-full ${accent.cardTopStripe}`} />
                      <div className="px-4 sm:px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedModules((prev) => ({ ...prev, [modId]: !prev[modId] }))
                          }
                          className="flex items-center gap-3 text-left min-w-0 flex-1 cursor-pointer"
                        >
                          <span
                            className={`w-7 h-7 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 ${
                              modDone ? 'bg-emerald-600 text-white' : `${accent.badgeBg} ${accent.badgeText} border`
                            }`}
                          >
                            {modDone ? '✓' : mod.number}
                          </span>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-sm sm:text-base font-bold text-slate-900 dark:text-zinc-100">
                                Ch {mod.number}: {mod.title}
                              </span>
                              <span className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded border ${accent.badgeBg} ${accent.badgeText}`}>
                                {mod.chapterRef}
                              </span>
                            </div>
                            <div className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
                              {mod.requires && (
                                <span>
                                  <strong className="text-slate-700 dark:text-zinc-300">Requires:</strong> {mod.requires}
                                </span>
                              )}
                              {mod.unlocks && (
                                <span>
                                  {' · '}
                                  <strong className="text-emerald-700 dark:text-emerald-400">Unlocks:</strong> {mod.unlocks}
                                </span>
                              )}
                            </div>
                          </div>
                        </button>

                        <div className="flex items-center gap-2 shrink-0">
                          {stats && (
                            <span className="text-xs font-mono font-semibold text-slate-600 dark:text-zinc-300 tabular-nums">
                              {stats.pct}%
                            </span>
                          )}
                          <button
                            type="button"
                            onMouseEnter={() => prefetchLessonModule(modId)}
                            onFocus={() => prefetchLessonModule(modId)}
                            onClick={() => onNavigate(modId)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 dark:bg-zinc-900 hover:bg-emerald-50 dark:hover:bg-emerald-500/15 border border-slate-200 dark:border-zinc-700 text-xs font-semibold text-slate-700 dark:text-zinc-200 cursor-pointer"
                          >
                            <span>Open Chapter</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedModules((prev) => ({ ...prev, [modId]: !prev[modId] }))
                            }
                            className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-zinc-200 cursor-pointer"
                            aria-label={`Toggle ${mod.title} lines`}
                          >
                            {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>

                      {isOpen && (
                        <div className="border-t border-slate-100 dark:border-zinc-800/80 divide-y divide-slate-100 dark:divide-zinc-800/70">
                          {concepts.map((c) => {
                            const mcqDone = solvedConceptCheckSet.has(c.mcqId);
                            const numDoneCount = c.numericalIds.filter((id) =>
                              solvedConceptCheckSet.has(id)
                            ).length;
                            const totalForTopic = 1 + c.numericalIds.length;
                            const doneForTopic = (mcqDone ? 1 : 0) + numDoneCount;
                            const allDone = doneForTopic === totalForTopic;
                            const partial = !allDone && doneForTopic > 0;

                            return (
                              <button
                                key={c.id}
                                type="button"
                                onMouseEnter={() => prefetchLessonModule(modId)}
                                onFocus={() => prefetchLessonModule(modId)}
                                onClick={() => onNavigate(modId, c.id)}
                                className="w-full px-4 sm:px-5 py-2.5 flex items-center justify-between gap-3 text-left hover:bg-slate-50/90 dark:hover:bg-zinc-900/50 transition-colors cursor-pointer group"
                              >
                                <div className="flex items-start gap-3 min-w-0">
                                  <span className="mt-0.5 shrink-0">
                                    {allDone ? (
                                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                    ) : partial ? (
                                      <CircleDot className="w-4 h-4 text-amber-500" />
                                    ) : (
                                      <span className="inline-block w-4 h-4 rounded-full border-2 border-slate-300 dark:border-zinc-600" />
                                    )}
                                  </span>
                                  <div className="min-w-0">
                                    <div className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-zinc-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-300 transition-colors">
                                      <span className={`font-mono mr-1.5 ${accent.badgeText}`}>
                                        {mod.number}.{Number(c.number)}
                                      </span>
                                      {c.title}
                                    </div>
                                    <div className="text-[11px] sm:text-xs text-slate-500 dark:text-zinc-400 truncate">
                                      {c.subtitle}
                                    </div>
                                  </div>
                                </div>

                                <div className="flex items-center gap-2 shrink-0">
                                  <span
                                    className={`text-[10px] font-mono px-2 py-0.5 rounded border tabular-nums ${
                                      allDone
                                        ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-200 dark:border-emerald-500/35 text-emerald-700 dark:text-emerald-300'
                                        : partial
                                          ? 'bg-amber-50 dark:bg-amber-500/15 border-amber-200 dark:border-amber-500/35 text-amber-700 dark:text-amber-300'
                                          : 'bg-slate-50 dark:bg-zinc-900 border-slate-200 dark:border-zinc-800 text-slate-500 dark:text-zinc-400'
                                    }`}
                                  >
                                    {allDone
                                      ? `${doneForTopic}/${totalForTopic} Drills ✓`
                                      : `${doneForTopic}/${totalForTopic} Drills`}
                                  </span>
                                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors" />
                                </div>
                              </button>
                            );
                          })}

                          {/* Book EOC & Visual Explorer Footer Lines for This Module */}
                          <div className="px-4 sm:px-5 py-2.5 bg-slate-50/70 dark:bg-[#0E121C] flex flex-wrap items-center justify-between gap-2 text-xs">
                            <button
                              type="button"
                              onClick={() => onNavigate(modId, 'chapter-eoc-workbook')}
                              className="inline-flex items-center gap-2 text-emerald-700 dark:text-emerald-300 font-semibold hover:underline cursor-pointer"
                            >
                              <BookOpen className="w-3.5 h-3.5" />
                              <span>
                                Ch {mod.number} Book EOC Workbook ({stats?.eocDone ?? 0}/
                                {lesson.practiceProblemIds.length} solved)
                              </span>
                              <ArrowRight className="w-3 h-3" />
                            </button>

                            {hasVisualizer && (
                              <button
                                type="button"
                                onClick={() => onNavigate(modId, 'chapter-visualizer')}
                                className="inline-flex items-center gap-1.5 text-sky-700 dark:text-sky-300 font-medium hover:underline cursor-pointer"
                              >
                                <Layers className="w-3.5 h-3.5" />
                                <span>Interactive Visual Explorer</span>
                              </button>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Phase 4: Practice & Exam Mastery Tools */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
              <div>
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  PHASE 4
                </span>
                <h4 className="text-base font-bold text-slate-900 dark:text-zinc-100">
                  Formula Sheet, Concept Drill, Trap Hunter &amp; 3-Hour Mock Finals
                </h4>
              </div>
              <span className="text-xs text-slate-500 dark:text-zinc-400">
                Use these 4 tools after finishing Chapters 5, 8, 9, 10 &amp; 11.
              </span>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#111520] divide-y divide-slate-100 dark:divide-zinc-800 overflow-hidden">
              {practiceModules.map((mod) => {
                const accent = getModuleAccent(mod.id);
                let statusText = 'Reference';
                if (mod.id === 'concept-quiz') {
                  statusText = `${quizCorrectCount}/${TOTAL_QUIZ_QUESTIONS} Solved`;
                } else if (mod.id === 'trap-hunter') {
                  statusText = `${solvedTrapsCount}/${TOTAL_TRAPS} Fixed`;
                } else if (mod.id === 'mock-finals') {
                  statusText = `${passedMocksCount}/${TOTAL_MOCK_EXAMS} Passed`;
                }
                return (
                  <div key={mod.id} className="p-4 sm:px-5 space-y-2.5">
                    <button
                      type="button"
                      onClick={() => onNavigate(mod.id)}
                      className="w-full flex items-center justify-between gap-3 text-left cursor-pointer group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className={`w-7 h-7 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 border ${accent.badgeBg} ${accent.badgeText}`}>
                          {mod.number}
                        </span>
                        <div className="min-w-0">
                          <div className={`text-sm sm:text-base font-bold text-slate-900 dark:text-zinc-100 ${accent.cardTitleHover}`}>
                            {mod.number}. {mod.title}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-zinc-400">
                            {mod.subtitle}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-300 tabular-nums">
                          {statusText}
                        </span>
                        <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600" />
                      </div>
                    </button>

                    {mod.id === 'mock-finals' && (
                      <div className="pl-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                        {MOCK_EXAM_MANIFEST.map((paper) => {
                          const score = progress.passedMocks[paper.id];
                          return (
                            <button
                              key={paper.id}
                              type="button"
                              onClick={() => onNavigate('mock-finals')}
                              className="px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#0B0E17] border border-slate-200/80 dark:border-zinc-800 hover:border-amber-400 text-left text-xs cursor-pointer flex items-center justify-between gap-2"
                            >
                              <span className="truncate font-medium text-slate-700 dark:text-zinc-200">
                                Paper {paper.number}: {paper.title.replace(/^Mock Final \d:\s*/, '')}
                              </span>
                              {score !== undefined && (
                                <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400 shrink-0">
                                  {score}%
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Practice Arsenal — 4-Across Full Width */}
      <section className="space-y-4">
        <h3 className="text-base font-semibold text-slate-900 dark:text-zinc-100">
          Exam Practice &amp; Formula Reference (Ch 5, 8, 9, 10 &amp; 11)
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
              Roadmap Order ↔ Brigham &amp; Houston 15e Chapter Scope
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
                Strictly scoped to the 5 final exam chapters of <strong>Brigham &amp; Houston 15e</strong> (<em>Fundamentals of Financial Management</em>) — each chapter kept completely intact with zero out-of-scope chapters.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                {[
                  { wb: '15e Ch 5', t: 'Time Value of Money (Sec. 5-1 to 5-18)' },
                  { wb: '15e Ch 8', t: 'Risk and Rates of Return (Sec. 8-1 to 8-6)' },
                  { wb: '15e Ch 9 & App. 9A', t: 'Stocks & Their Valuation (Sec. 9-1 to 9-8 incl. 9-7 FCF)' },
                  { wb: '15e Ch 10', t: 'The Cost of Capital (Sec. 10-1 to 10-10)' },
                  { wb: '15e Ch 11', t: 'The Basics of Capital Budgeting (Sec. 11-1 to 11-10)' },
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
                      <MathOnlyText text={s.detail} />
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
