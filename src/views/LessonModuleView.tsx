import {
  AlertTriangle,
  BookOpen,
  Calculator,
  CheckCircle2,
  FlaskConical,
  Layers,
  Lightbulb,
  ShieldAlert,
  Sparkles,
  Table2,
} from 'lucide-react';
import { MathBlock } from '../components/MathBlock';
import { NumericalPracticeCard } from '../components/NumericalPracticeCard';
import { CapitalBudgetingVisualizer } from '../components/visualizers/CapitalBudgetingVisualizer';
import { RiskCapmSmlVisualizer } from '../components/visualizers/RiskCapmSmlVisualizer';
import { StockValuationVisualizer } from '../components/visualizers/StockValuationVisualizer';
import { TvmTimelineVisualizer } from '../components/visualizers/TvmTimelineVisualizer';
import { WaccCapitalVisualizer } from '../components/visualizers/WaccCapitalVisualizer';
import { MODULES_META } from '../data/navigation';
import { useProgress } from '../hooks/useProgress';
import type { ModuleSectionContent } from '../types';

interface LessonModuleViewProps {
  content: ModuleSectionContent;
  onOpenCalculator: () => void;
}

export function LessonModuleView({
  content,
  onOpenCalculator,
}: LessonModuleViewProps) {
  const { progress, toggleLessonComplete, recordTaskPass } = useProgress();
  const meta = MODULES_META.find((m) => m.id === content.id);
  const isCompleted = progress.completedLessons.includes(content.id);

  return (
    <div className="max-w-4xl mx-auto min-w-0 space-y-8 sm:space-y-10 pb-16">
      {/* Module Hero Header */}
      <header className="rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#111114] p-4 sm:p-8 space-y-5 sm:space-y-6 shadow-xs min-w-0">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-3 flex-1 min-w-0 sm:min-w-[260px]">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-md bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30">
                {meta?.whiteboardRef
                  ? `${meta.whiteboardRef} · ${meta.chapterRef}`
                  : meta?.chapterRef}
              </span>
              {meta?.weightLabel && (
                <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-slate-100 dark:bg-[#18181D] text-slate-700 dark:text-zinc-300 border border-slate-200 dark:border-[#27272A]">
                  {meta.tier === 'core' ? 'FINAL SYLLABUS CORE' : '16E FOUNDATION BRIDGE'}
                </span>
              )}
            </div>

            <h2 className="text-xl sm:text-3xl font-bold text-slate-900 dark:text-[#F4F4F5] tracking-tight">
              {meta?.number}. {meta?.title}
            </h2>

            <p className="text-[15.5px] sm:text-base text-slate-700 dark:text-zinc-300 leading-[1.7]">
              {content.overview}
            </p>
          </div>

          <button
            type="button"
            onClick={() => toggleLessonComplete(content.id)}
            className={`w-full sm:w-auto min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer shrink-0 ${
              isCompleted
                ? 'bg-emerald-50 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-200 border-emerald-300 dark:border-emerald-500/50'
                : 'bg-slate-50 dark:bg-[#18181D] text-slate-700 dark:text-zinc-200 border-slate-300 dark:border-[#27272A] hover:border-emerald-500/60'
            }`}
          >
            <CheckCircle2
              className={`w-4 h-4 ${
                isCompleted
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-slate-400 dark:text-zinc-500'
              }`}
            />
            <span>{isCompleted ? 'Module Mastered ✓' : 'Mark Module Mastered'}</span>
          </button>
        </div>

        <div className="pt-5 border-t border-slate-200 dark:border-[#27272A]">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400 mb-3">
            What You Will Master in This Chapter
          </div>
          <ul className="space-y-2">
            {content.learningGoals.map((goal, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-[15px] text-slate-700 dark:text-zinc-300 leading-[1.65]"
              >
                <span className="text-emerald-600 dark:text-emerald-400 font-mono font-bold mt-0.5 shrink-0">
                  ›
                </span>
                <span>{goal}</span>
              </li>
            ))}
          </ul>
        </div>
      </header>

      {/* Rubric Warning */}
      {content.rubricWarning && (
        <div className="rounded-2xl border border-rose-300 dark:border-rose-500/45 bg-rose-50 dark:bg-rose-950/25 p-5 sm:p-6 flex items-start gap-4">
          <ShieldAlert className="w-6 h-6 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
          <div className="space-y-1.5">
            <div className="text-xs font-bold uppercase tracking-wider text-rose-800 dark:text-rose-300">
              {content.rubricWarning.title}
            </div>
            <p className="text-[15px] text-rose-900 dark:text-rose-100/95 leading-[1.7]">
              {content.rubricWarning.message}
            </p>
          </div>
        </div>
      )}

      {/* STEP 1: Explain Like I'm 10 Analogy */}
      <section className="rounded-2xl border border-cyan-200 dark:border-cyan-500/35 bg-cyan-50/50 dark:bg-[#11151B] p-4 sm:p-7 space-y-4 min-w-0">
        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-cyan-100 dark:bg-cyan-500/20 text-cyan-800 dark:text-cyan-300 text-[11px] font-mono font-bold tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            Step 1 · Real-World Intuition
          </span>
          <span className="text-xs font-mono text-slate-500 dark:text-zinc-400">
            Mental Anchor
          </span>
        </div>

        <div className="space-y-1">
          <h3 className="text-xl font-bold text-slate-900 dark:text-[#F4F4F5]">
            {content.analogy.title}
          </h3>
          <p className="text-sm font-medium text-cyan-800 dark:text-cyan-300">
            {content.analogy.headline}
          </p>
        </div>

        <div className="space-y-3">
          {content.analogy.paragraphs.map((para, idx) => (
            <p
              key={idx}
              className="text-[15.5px] sm:text-base text-slate-700 dark:text-zinc-200 leading-[1.75]"
            >
              {para}
            </p>
          ))}
        </div>

        <div className="pt-3 border-t border-cyan-200/80 dark:border-cyan-500/25 flex items-start gap-2.5 text-[15px] leading-[1.65] text-slate-800 dark:text-cyan-100">
          <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-1" />
          <span>
            <strong className="text-cyan-900 dark:text-cyan-300">Exam Connection:</strong>{' '}
            {content.analogy.takeaway}
          </span>
        </div>
      </section>

      {/* Embedded Interactive Simulator for the 5 Core Syllabus Modules */}
      {(content.id === 'tvm' ||
        content.id === 'risk-return' ||
        content.id === 'stocks-valuation' ||
        content.id === 'cost-of-capital' ||
        content.id === 'capital-budgeting') && (
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <h3 className="text-base font-bold text-slate-900 dark:text-[#F4F4F5]">
                Interactive Financial Simulator
              </h3>
            </div>
            <button
              type="button"
              onClick={onOpenCalculator}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/35 text-xs font-semibold text-emerald-700 dark:text-emerald-300 cursor-pointer"
            >
              <Calculator className="w-3.5 h-3.5" /> Open Full Calculator
            </button>
          </div>
          {content.id === 'tvm' && <TvmTimelineVisualizer />}
          {content.id === 'risk-return' && <RiskCapmSmlVisualizer />}
          {content.id === 'stocks-valuation' && <StockValuationVisualizer />}
          {content.id === 'cost-of-capital' && <WaccCapitalVisualizer />}
          {content.id === 'capital-budgeting' && <CapitalBudgetingVisualizer />}
        </section>
      )}

      {/* Key KaTeX Formula Sheet Strip */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Calculator className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-[#F4F4F5]">
            Core KaTeX Formula Reference
          </h3>
        </div>
        <div className="grid grid-cols-1 gap-3">
          {content.keyFormulas.map((f, i) => (
            <div
              key={i}
              className="p-4 rounded-xl bg-white dark:bg-[#111114] border border-slate-200 dark:border-[#27272A] space-y-1.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400">
                  {f.label}
                </span>
                <span className="text-xs text-slate-500 dark:text-zinc-400">{f.note}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A] overflow-x-auto">
                <MathBlock latex={f.latex} display />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* STEP 2: Mental Model, Tables & Traps */}
      <section className="space-y-6">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-violet-700 dark:text-violet-400">
            <BookOpen className="w-3.5 h-3.5" />
            Step 2 · Mechanics &amp; Exam Rules
          </span>
          <h3 className="text-xl font-bold text-slate-900 dark:text-[#F4F4F5]">
            {content.mentalModelTitle}
          </h3>
        </div>

        <div className="space-y-4 min-w-0">
          {content.mentalModelPoints.map((pt, idx) => (
            <div
              key={idx}
              className="p-4 sm:p-6 rounded-2xl bg-white dark:bg-[#111114] border border-slate-200 dark:border-[#27272A] space-y-2.5 min-w-0"
            >
              <div className="flex items-center gap-2.5">
                <span className="px-2 py-0.5 rounded bg-cyan-50 dark:bg-cyan-500/15 text-cyan-800 dark:text-cyan-300 font-mono text-xs font-bold">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h4 className="text-base font-bold text-slate-900 dark:text-[#F4F4F5]">
                  {pt.title}
                </h4>
              </div>
              <p className="text-[15px] sm:text-base text-slate-700 dark:text-zinc-300 leading-[1.7]">
                {pt.detail}
              </p>
              {pt.formulaLatex && (
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A] overflow-x-auto">
                  <MathBlock latex={pt.formulaLatex} display />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Comparison Table */}
        {content.comparisonTable && (
          <div className="rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#111114] overflow-hidden">
            <div className="px-5 py-3.5 bg-slate-100/80 dark:bg-[#16161B] border-b border-slate-200 dark:border-[#27272A] flex items-center gap-2">
              <Table2 className="w-4 h-4 text-violet-600 dark:text-violet-400" />
              <h4 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-[#F4F4F5]">
                {content.comparisonTable.title}
              </h4>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-[#27272A] bg-slate-50 dark:bg-[#0D0D10] text-slate-600 dark:text-zinc-400 font-mono text-xs">
                    {content.comparisonTable.headers.map((h, i) => (
                      <th key={i} className="px-4 py-3 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-[#27272A]">
                  {content.comparisonTable.rows.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-[#16161B]/60">
                      <td className="px-4 py-3 font-mono text-xs sm:text-sm font-semibold text-slate-900 dark:text-[#F4F4F5] whitespace-nowrap">
                        {row.feature}
                      </td>
                      {row.columns.map((col, cIdx) => (
                        <td
                          key={cIdx}
                          className="px-4 py-3 text-sm text-slate-700 dark:text-zinc-300 leading-relaxed"
                        >
                          {col}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Exam Killer Traps */}
        <div className="space-y-4 pt-2">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <h4 className="text-lg font-bold text-slate-900 dark:text-[#F4F4F5]">
              Exam Killer Traps to Avoid
            </h4>
          </div>
          <div className="space-y-4">
            {content.traps.map((trap) => (
              <div
                key={trap.id}
                className="p-5 sm:p-6 rounded-2xl bg-amber-50/70 dark:bg-[#14120F] border border-amber-200 dark:border-amber-500/35 space-y-2.5"
              >
                <div className="text-base font-bold text-amber-900 dark:text-amber-300">
                  {trap.title}
                </div>
                <p className="text-[15px] text-slate-800 dark:text-[#F4F4F5] leading-[1.7]">
                  {trap.summary}
                </p>
                <p className="text-[14.5px] text-slate-700 dark:text-zinc-300 leading-[1.7]">
                  <strong className="text-rose-700 dark:text-rose-400">
                    Why it fails:
                  </strong>{' '}
                  {trap.whyItFails}
                </p>
                <div className="text-xs sm:text-[13px] font-mono text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-500/30 rounded-lg px-3.5 py-2.5 leading-relaxed">
                  <strong>Fix:</strong> {trap.fixSummary}
                </div>
                {trap.fixFormulaLatex && (
                  <div className="p-2.5 rounded-lg bg-white dark:bg-[#09090B] border border-emerald-200 dark:border-emerald-500/25 overflow-x-auto">
                    <MathBlock latex={trap.fixFormulaLatex} display />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STEP 3: Worked Examples from Brigham & Ehrhardt 16e */}
      <section className="space-y-6">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
            <BookOpen className="w-3.5 h-3.5" />
            Step 3 · Textbook Worked Examples
          </span>
          <h3 className="text-xl font-bold text-slate-900 dark:text-[#F4F4F5]">
            Step-by-Step Brigham &amp; Ehrhardt 16e Walkthroughs
          </h3>
        </div>

        <div className="space-y-6">
          {content.examples.map((ex, idx) => (
            <div
              key={ex.id}
              className="rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#111114] p-4 sm:p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-cyan-50 dark:bg-cyan-500/15 text-cyan-800 dark:text-cyan-300 font-mono text-xs font-bold">
                    Example {idx + 1}
                  </span>
                  <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-[#F4F4F5]">
                    {ex.title}
                  </h4>
                </div>
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-slate-100 dark:bg-[#18181D] text-slate-600 dark:text-zinc-300">
                  {ex.sourceRef}
                </span>
              </div>

              <p className="text-[15px] text-slate-600 dark:text-zinc-300 leading-relaxed">
                {ex.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {ex.givenData.map((g, gi) => (
                  <span
                    key={gi}
                    className="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A] text-slate-700 dark:text-zinc-300"
                  >
                    {g}
                  </span>
                ))}
              </div>

              <div className="space-y-3">
                {ex.steps.map((st, si) => (
                  <div
                    key={si}
                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A] space-y-1.5"
                  >
                    <div className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400">
                      {st.label}
                    </div>
                    <p className="text-sm text-slate-700 dark:text-zinc-300">
                      {st.detail}
                    </p>
                    {st.formulaLatex && (
                      <div className="pt-1 overflow-x-auto">
                        <MathBlock latex={st.formulaLatex} display />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-500/35 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <strong className="text-emerald-800 dark:text-emerald-300">
                  Final Answer: {ex.finalAnswer}
                </strong>
                {ex.calculatorKeystrokes && (
                  <span className="text-slate-600 dark:text-zinc-300">
                    BA II+: {ex.calculatorKeystrokes}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* STEP 4: Auto-Graded Exam Practice Problems */}
      <section className="space-y-6">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            <FlaskConical className="w-3.5 h-3.5" />
            Step 4 · Auto-Graded Numerical Practice
          </span>
          <h3 className="text-xl font-bold text-slate-900 dark:text-[#F4F4F5]">
            Self-Test &amp; End-of-Chapter Exam Problems
          </h3>
        </div>

        <div className="space-y-6">
          {content.practiceProblems.map((prob) => (
            <NumericalPracticeCard
              key={prob.id}
              {...prob}
              bestScore={progress.passedTasks[prob.id]}
              onPassScore={recordTaskPass}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
