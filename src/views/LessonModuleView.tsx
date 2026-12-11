import { useState } from 'react';
import {
  BookOpen,
  BookOpenCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Layers,
  Lightbulb,
  Table2,
} from 'lucide-react';
import type { FormulaLabPageNumber } from '../data/formulaLabData';
import { ConceptPracticeBox } from '../components/ConceptPracticeBox';
import { MathBlock } from '../components/MathBlock';
import { NumericalPracticeCard } from '../components/NumericalPracticeCard';
import { CapitalBudgetingVisualizer } from '../components/visualizers/CapitalBudgetingVisualizer';
import { RiskCapmSmlVisualizer } from '../components/visualizers/RiskCapmSmlVisualizer';
import { StockValuationVisualizer } from '../components/visualizers/StockValuationVisualizer';
import { TvmTimelineVisualizer } from '../components/visualizers/TvmTimelineVisualizer';
import { WaccCapitalVisualizer } from '../components/visualizers/WaccCapitalVisualizer';
import { MODULES_META } from '../data/navigation';
import { getModuleAccent } from '../data/themeAccents';
import { useProgress } from '../hooks/useProgress';
import type { ModuleSectionContent } from '../types';

interface LessonModuleViewProps {
  content: ModuleSectionContent;
  onOpenFormulaLab: (page?: FormulaLabPageNumber) => void;
}

const MODULE_PAGE_MAP: Partial<Record<string, FormulaLabPageNumber>> = {
  tvm: 1,
  'risk-return': 2,
  'stocks-valuation': 3,
  'cost-of-capital': 4,
  'capital-budgeting': 5,
};

export function LessonModuleView({
  content,
  onOpenFormulaLab,
}: LessonModuleViewProps) {
  const { progress, toggleLessonComplete, recordTaskPass } = useProgress();
  const [showSimulator, setShowSimulator] = useState(false);
  const [showFormulaSummary, setShowFormulaSummary] = useState(false);
  const [showCapstones, setShowCapstones] = useState(true);

  const meta = MODULES_META.find((m) => m.id === content.id);
  const accent = getModuleAccent(content.id);
  const isCompleted = progress.completedLessons.includes(content.id);
  const concepts = content.conceptSections ?? [];
  const hasSimulator =
    content.id === 'tvm' ||
    content.id === 'risk-return' ||
    content.id === 'stocks-valuation' ||
    content.id === 'cost-of-capital' ||
    content.id === 'capital-budgeting';

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="w-full min-w-0 space-y-12 pb-20">
      {/* Full-Width Split Editorial Module Hero */}
      <header className="grid grid-cols-1 xl:grid-cols-12 gap-6 xl:gap-10 pb-8 border-b border-slate-200/80 dark:border-zinc-800/80">
        <div className="xl:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className={`inline-flex items-center px-2.5 py-1 rounded-md border text-xs font-mono font-semibold ${accent.badgeBg} ${accent.badgeText}`}>
              Brigham &amp; Houston 15e ·{' '}
              {meta?.whiteboardRef && meta.whiteboardRef !== meta.chapterRef
                ? `${meta.whiteboardRef} · ${meta.chapterRef}`
                : meta?.chapterRef}
            </span>
            <button
              type="button"
              onClick={() => toggleLessonComplete(content.id)}
              className={`min-h-[36px] inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer shrink-0 ${
                isCompleted
                  ? 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-500/40'
                  : 'bg-white dark:bg-[#111114] text-slate-700 dark:text-zinc-300 border-slate-200 dark:border-zinc-800 hover:border-slate-300 dark:hover:border-zinc-700'
              }`}
            >
              <CheckCircle2
                className={`w-4 h-4 ${
                  isCompleted ? 'text-emerald-500' : 'text-slate-400 dark:text-zinc-500'
                }`}
              />
              <span>{isCompleted ? 'Chapter Mastered' : 'Mark Chapter Done'}</span>
            </button>
          </div>

          <h2 className="text-2xl sm:text-3xl xl:text-4xl font-bold text-slate-900 dark:text-zinc-100 tracking-tight">
            {meta?.number}. {meta?.title}
          </h2>

          <p className="text-base sm:text-[17px] text-slate-600 dark:text-zinc-300 leading-[1.8]">
            {content.overview}
          </p>

          {/* Concept Index Navigation Pills */}
          {concepts.length > 0 && (
            <nav aria-label="Chapter concepts" className="pt-2 space-y-2">
              <div className="text-xs font-medium text-slate-400 dark:text-zinc-500">
                Jump to Concept ({concepts.length} manual concepts, each with worked example &amp; immediate practice):
              </div>
              <div className="flex flex-wrap gap-2">
                {concepts.map((c) => {
                  const mcqOk = (progress.solvedConceptChecks ?? []).includes(c.practice.mcq.id);
                  const numOk = (progress.solvedConceptChecks ?? []).includes(
                    c.practice.numerical.id
                  );
                  const bothDone = mcqOk && numOk;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => scrollToSection(c.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-[#111520] border border-slate-200 dark:border-zinc-800 ${accent.cardBorderHover} text-xs font-medium text-slate-700 dark:text-zinc-300 transition-all cursor-pointer`}
                    >
                      <span className={`font-mono text-[11px] font-bold ${accent.badgeText}`}>
                        {c.number}
                      </span>
                      <span>{c.title}</span>
                      {bothDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
                    </button>
                  );
                })}
              </div>
            </nav>
          )}
        </div>

        {/* Right Side Hero Anchor: Big-Picture Analogy */}
        <div className="xl:col-span-5 rounded-xl bg-amber-50/55 dark:bg-amber-950/15 border border-amber-200/80 dark:border-amber-500/25 border-t-4 border-t-amber-500 p-5 sm:p-6 space-y-3">
          <div className="text-xs font-mono font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
            <Lightbulb className="w-3.5 h-3.5" />
            Core Intuition · {content.analogy.title}
          </div>
          <p className="text-sm font-semibold text-slate-900 dark:text-zinc-100 leading-relaxed">
            {content.analogy.headline}
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-zinc-300 leading-[1.75]">
            {content.analogy.paragraphs.join(' ')}
          </p>
          <div className="pt-2.5 border-t border-amber-200/70 dark:border-amber-500/20 text-sm font-semibold text-amber-900 dark:text-amber-200">
            Exam Rule: {content.analogy.takeaway}
          </div>
        </div>
      </header>

      {/* Full-Width 2-Column Concept Flow: Left = Teaching & Formulas | Right = Worked Example & Practice */}
      {concepts.map((concept) => (
        <article
          key={concept.id}
          id={concept.id}
          className="scroll-mt-20 grid grid-cols-1 xl:grid-cols-12 gap-6 xl:gap-10 pb-12 border-b border-slate-200/80 dark:border-zinc-800/80 items-start"
        >
          {/* LEFT 7 COLUMNS: Explanation From Scratch + Formula Legend + Rules + Mistake Warning */}
          <div className="xl:col-span-7 space-y-6 min-w-0">
            <div className="space-y-1.5">
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-md border text-[11px] font-mono font-semibold ${accent.badgeBg} ${accent.badgeText}`}>
                Concept {concept.number}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-zinc-100 tracking-tight">
                {concept.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-500 dark:text-zinc-400">
                {concept.subtitle}
              </p>
            </div>

            {/* Intuition Paragraphs */}
            <div className="space-y-3.5 pl-3.5 border-l-2 border-sky-400/70 dark:border-sky-500/50">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                1. Why It Works (Intuition From Scratch)
              </h4>
              {concept.intuition.map((para, i) => (
                <p
                  key={i}
                  className="text-base sm:text-[16.5px] text-slate-700 dark:text-zinc-200 leading-[1.82]"
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Formula Box + Plain-English Variable Definitions */}
            {concept.formulaLatex && (
              <div className="rounded-xl bg-white dark:bg-[#111520] border border-indigo-200/80 dark:border-indigo-500/25 border-t-2 border-t-indigo-500 p-4 sm:p-5 space-y-3">
                {concept.formulaNote && (
                  <div className="text-xs font-medium text-indigo-700 dark:text-indigo-300">
                    {concept.formulaNote}
                  </div>
                )}
                <div className="overflow-x-auto py-1">
                  <MathBlock latex={concept.formulaLatex} display />
                </div>
                {concept.symbolLegend && concept.symbolLegend.length > 0 && (
                  <div className="pt-3 border-t border-slate-100 dark:border-zinc-800/80 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-sm">
                    {concept.symbolLegend.map((item, idx) => (
                      <div key={idx} className="flex items-baseline gap-2">
                        <code className="font-mono font-semibold text-indigo-600 dark:text-indigo-400 shrink-0">
                          {item.symbol}
                        </code>
                        <span className="text-slate-600 dark:text-zinc-400">
                          {item.meaning}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Step-by-Step Manual Rules */}
            <div className="space-y-3.5 pl-3.5 border-l-2 border-violet-400/70 dark:border-violet-500/50">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-violet-700 dark:text-violet-400">
                2. How to Solve Manually on Exam Paper (Step-by-Step)
              </h4>
              {concept.deepExplanation.map((para, i) => (
                <p
                  key={i}
                  className="text-base sm:text-[16.5px] text-slate-700 dark:text-zinc-300 leading-[1.82]"
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Common Mistake Callout */}
            <div className="rounded-r-xl border border-rose-200/80 dark:border-rose-500/25 border-l-4 border-l-rose-500 bg-rose-50/55 dark:bg-rose-950/20 px-4 py-3.5 space-y-1 text-sm sm:text-[15px]">
              <div className="font-semibold text-rose-900 dark:text-rose-200">
                Watch out: {concept.commonMistake.trap}
              </div>
              <p className="text-slate-700 dark:text-zinc-300 leading-relaxed">
                {concept.commonMistake.whyWrong}{' '}
                <span className="text-emerald-800 dark:text-emerald-300 font-semibold">
                  Fix: {concept.commonMistake.howToAvoid}
                </span>
              </p>
            </div>
          </div>

          {/* RIGHT 5 COLUMNS: Worked Textbook Example + Immediate Concept Practice */}
          <div className="xl:col-span-5 xl:sticky xl:top-20 space-y-5 min-w-0">
            <div className="rounded-xl bg-white dark:bg-[#111520] border border-slate-200 dark:border-zinc-800 border-t-4 border-t-sky-500 p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                  <h4 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-zinc-100">
                    Worked Example: {concept.walkthrough.title}
                  </h4>
                </div>
                <span className="text-[11px] font-mono text-sky-700 dark:text-sky-400">
                  {concept.walkthrough.sourceRef}
                </span>
              </div>

              <p className="text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
                {concept.walkthrough.scenario}
              </p>

              <div className="space-y-2.5">
                {concept.walkthrough.steps.map((st, si) => (
                  <div
                    key={si}
                    className="p-3 rounded-lg bg-slate-50/90 dark:bg-[#0B0E17] border border-slate-200/80 dark:border-zinc-800 space-y-1"
                  >
                    <div className="text-xs font-mono font-semibold text-sky-700 dark:text-sky-300">
                      {st.label}
                    </div>
                    <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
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

              <div className="pt-1 flex flex-col gap-1 text-xs font-mono">
                <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                  Final Answer: {concept.walkthrough.finalAnswer}
                </span>
                {concept.walkthrough.manualFormula && (
                  <span className="text-slate-500 dark:text-zinc-400">
                    Manual Formula: {concept.walkthrough.manualFormula}
                  </span>
                )}
              </div>
            </div>

            <ConceptPracticeBox
              conceptTitle={concept.title}
              practice={concept.practice}
            />
          </div>
        </article>
      ))}

      {/* Optional Chapter Toolkit: Interactive Simulator & Formula Summary */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {hasSimulator && (
          <div className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#111114] overflow-hidden lg:col-span-2">
            <div className="px-5 py-3.5 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setShowSimulator((v) => !v)}
                className="flex-1 flex items-center gap-2 text-left cursor-pointer"
              >
                <Layers className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                  Interactive Visual Explorer
                </span>
                <span className="text-xs text-slate-400 dark:text-zinc-500">
                  ({showSimulator ? 'Hide' : 'Experiment visually with sliders & curves'})
                </span>
              </button>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenFormulaLab(MODULE_PAGE_MAP[content.id])}
                  className="hidden sm:inline-flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
                >
                  <BookOpenCheck className="w-3.5 h-3.5" /> Open Formula Lab
                </button>
                <button
                  type="button"
                  onClick={() => setShowSimulator((v) => !v)}
                  className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-zinc-200 cursor-pointer"
                  aria-label="Toggle interactive simulator"
                >
                  {showSimulator ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {showSimulator && (
              <div className="p-4 sm:p-5 border-t border-slate-200 dark:border-zinc-800">
                {content.id === 'tvm' && <TvmTimelineVisualizer />}
                {content.id === 'risk-return' && <RiskCapmSmlVisualizer />}
                {content.id === 'stocks-valuation' && <StockValuationVisualizer />}
                {content.id === 'cost-of-capital' && <WaccCapitalVisualizer />}
                {content.id === 'capital-budgeting' && <CapitalBudgetingVisualizer />}
              </div>
            )}
          </div>
        )}

        <div className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#111114] overflow-hidden lg:col-span-2">
          <button
            type="button"
            onClick={() => setShowFormulaSummary((v) => !v)}
            className="w-full px-5 py-3.5 flex items-center justify-between text-left cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <Table2 className="w-4 h-4 text-slate-500 dark:text-zinc-400" />
              <span className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                Chapter Formula Sheet &amp; Comparison Table
              </span>
            </div>
            {showFormulaSummary ? (
              <ChevronUp className="w-4 h-4 text-slate-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-400" />
            )}
          </button>

          {showFormulaSummary && (
            <div className="p-5 border-t border-slate-200 dark:border-zinc-800 grid grid-cols-1 xl:grid-cols-2 gap-6">
              <div className="space-y-3">
                {content.keyFormulas.map((f, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-lg bg-slate-50 dark:bg-[#09090B] border border-slate-200/80 dark:border-zinc-800 space-y-1"
                  >
                    <div className="flex flex-wrap justify-between gap-2 text-xs">
                      <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                        {f.label}
                      </span>
                      <span className="text-slate-500 dark:text-zinc-400">{f.note}</span>
                    </div>
                    <div className="overflow-x-auto">
                      <MathBlock latex={f.latex} display />
                    </div>
                  </div>
                ))}
              </div>

              {content.comparisonTable && (
                <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-zinc-800 self-start">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="bg-slate-50 dark:bg-[#09090B] border-b border-slate-200 dark:border-zinc-800 text-slate-500 dark:text-zinc-400 font-mono text-xs">
                        {content.comparisonTable.headers.map((h, i) => (
                          <th key={i} className="px-4 py-2.5 font-semibold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-zinc-800">
                      {content.comparisonTable.rows.map((row, idx) => (
                        <tr key={idx}>
                          <td className="px-4 py-2.5 font-mono text-xs sm:text-sm font-medium text-slate-900 dark:text-zinc-100 whitespace-nowrap">
                            {row.feature}
                          </td>
                          {row.columns.map((col, cIdx) => (
                            <td
                              key={cIdx}
                              className="px-4 py-2.5 text-sm text-slate-600 dark:text-zinc-300"
                            >
                              {col}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Chapter Capstone EOC Multi-Part Exam Drills */}
      <section className="space-y-4 pt-2">
        <div className="flex items-center justify-between gap-3">
          <div className="space-y-0.5">
            <h3 className="text-lg font-bold text-slate-900 dark:text-zinc-100 flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-emerald-500" />
              Chapter Capstone Exam Problems ({content.practiceProblems.length})
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-zinc-400">
              Full multi-part End-of-Chapter problems combining every formula above.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowCapstones((v) => !v)}
            className="text-xs font-medium text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200 cursor-pointer"
          >
            {showCapstones ? 'Collapse All' : 'Show Problems'}
          </button>
        </div>

        {showCapstones && (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {content.practiceProblems.map((prob) => (
              <NumericalPracticeCard
                key={prob.id}
                {...prob}
                bestScore={progress.passedTasks[prob.id]}
                onPassScore={recordTaskPass}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
