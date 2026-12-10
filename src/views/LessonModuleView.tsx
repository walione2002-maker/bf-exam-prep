import { useState } from 'react';
import {
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Layers,
  Lightbulb,
  Table2,
} from 'lucide-react';
import { ConceptPracticeBox } from '../components/ConceptPracticeBox';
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
  const [showSimulator, setShowSimulator] = useState(false);
  const [showFormulaSummary, setShowFormulaSummary] = useState(false);
  const [showCapstones, setShowCapstones] = useState(true);

  const meta = MODULES_META.find((m) => m.id === content.id);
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
    <div className="max-w-3xl mx-auto min-w-0 space-y-12 pb-20">
      {/* Clean Editorial Header */}
      <header className="space-y-6 pb-8 border-b border-slate-200/80 dark:border-zinc-800/80">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2.5 flex-1 min-w-0">
            <div className="text-xs font-mono text-emerald-600 dark:text-emerald-400">
              {meta?.whiteboardRef
                ? `${meta.whiteboardRef} · ${meta.chapterRef}`
                : meta?.chapterRef}
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-zinc-100 tracking-tight">
              {meta?.number}. {meta?.title}
            </h2>

            <p className="text-[16px] text-slate-600 dark:text-zinc-300 leading-[1.78]">
              {content.overview}
            </p>
          </div>

          <button
            type="button"
            onClick={() => toggleLessonComplete(content.id)}
            className={`min-h-[38px] inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer shrink-0 ${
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

        {/* Calm Big-Picture Intuition Opening */}
        <div className="pl-4 border-l-2 border-emerald-500/70 space-y-2 py-0.5">
          <div className="text-xs font-semibold text-slate-900 dark:text-zinc-200">
            The Big Picture: {content.analogy.title}
          </div>
          <p className="text-[15px] text-slate-600 dark:text-zinc-400 leading-[1.75]">
            {content.analogy.paragraphs.join(' ')}
          </p>
          <p className="text-sm font-medium text-slate-800 dark:text-zinc-200">
            Core takeaway: {content.analogy.takeaway}
          </p>
        </div>

        {/* Quiet Concept Contents Index */}
        {concepts.length > 0 && (
          <nav
            aria-label="Chapter concepts"
            className="pt-2 space-y-2"
          >
            <div className="text-xs font-medium text-slate-400 dark:text-zinc-500">
              In this chapter ({concepts.length} concepts, each with immediate practice):
            </div>
            <div className="flex flex-wrap gap-1.5">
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
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#111114] border border-slate-200 dark:border-zinc-800 hover:border-slate-300 dark:hover:border-zinc-700 text-xs text-slate-700 dark:text-zinc-300 transition-colors cursor-pointer"
                  >
                    <span className="font-mono text-[11px] text-slate-400 dark:text-zinc-500">
                      {c.number}
                    </span>
                    <span>{c.title}</span>
                    {bothDone && <CheckCircle2 className="w-3 h-3 text-emerald-500" />}
                  </button>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      {/* Deep Concept-by-Concept Reading Flow */}
      {concepts.map((concept) => (
        <article
          key={concept.id}
          id={concept.id}
          className="scroll-mt-20 space-y-6 pb-12 border-b border-slate-200/80 dark:border-zinc-800/80"
        >
          {/* Concept Title */}
          <div className="space-y-1.5">
            <div className="text-xs font-mono text-emerald-600 dark:text-emerald-400">
              Concept {concept.number}
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-zinc-100 tracking-tight">
              {concept.title}
            </h3>
            <p className="text-[15px] text-slate-500 dark:text-zinc-400">
              {concept.subtitle}
            </p>
          </div>

          {/* 1. Plain-English Intuition */}
          <div className="space-y-3.5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">
              Why It Works (Plain-English Intuition)
            </h4>
            {concept.intuition.map((para, i) => (
              <p
                key={i}
                className="text-[15.5px] sm:text-[16px] text-slate-700 dark:text-zinc-200 leading-[1.8]"
              >
                {para}
              </p>
            ))}
          </div>

          {/* 2. Formula & Plain-English Variable Legend */}
          {concept.formulaLatex && (
            <div className="rounded-xl bg-white dark:bg-[#111114] border border-slate-200 dark:border-zinc-800 p-4 sm:p-5 space-y-3">
              {concept.formulaNote && (
                <div className="text-xs font-medium text-slate-500 dark:text-zinc-400">
                  {concept.formulaNote}
                </div>
              )}
              <div className="overflow-x-auto py-1">
                <MathBlock latex={concept.formulaLatex} display />
              </div>
              {concept.symbolLegend && concept.symbolLegend.length > 0 && (
                <div className="pt-3 border-t border-slate-100 dark:border-zinc-800/80 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs">
                  {concept.symbolLegend.map((item, idx) => (
                    <div key={idx} className="flex items-baseline gap-2">
                      <code className="font-mono font-semibold text-emerald-700 dark:text-emerald-400 shrink-0">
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

          {/* 3. Deep Mechanics & Rules */}
          <div className="space-y-3.5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">
              How to Apply It (Step-by-Step Rules)
            </h4>
            {concept.deepExplanation.map((para, i) => (
              <p
                key={i}
                className="text-[15.5px] sm:text-[16px] text-slate-700 dark:text-zinc-300 leading-[1.8]"
              >
                {para}
              </p>
            ))}
          </div>

          {/* 4. Worked Textbook Example Right Inside Concept */}
          <div className="rounded-xl bg-white dark:bg-[#111114] border border-slate-200 dark:border-zinc-800 p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <h4 className="text-sm sm:text-[15px] font-semibold text-slate-900 dark:text-zinc-100">
                  Worked Example: {concept.walkthrough.title}
                </h4>
              </div>
              <span className="text-[11px] font-mono text-slate-400 dark:text-zinc-500">
                {concept.walkthrough.sourceRef}
              </span>
            </div>

            <p className="text-sm sm:text-[15px] text-slate-600 dark:text-zinc-300 leading-relaxed">
              {concept.walkthrough.scenario}
            </p>

            <div className="space-y-2.5">
              {concept.walkthrough.steps.map((st, si) => (
                <div
                  key={si}
                  className="p-3.5 rounded-lg bg-slate-50 dark:bg-[#09090B] border border-slate-200/70 dark:border-zinc-800/80 space-y-1.5"
                >
                  <div className="text-xs font-mono font-semibold text-slate-800 dark:text-zinc-200">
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

            <div className="pt-1 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                Result: {concept.walkthrough.finalAnswer}
              </span>
              {concept.walkthrough.calculatorKeystrokes && (
                <span className="text-slate-500 dark:text-zinc-400">
                  BA II+: {concept.walkthrough.calculatorKeystrokes}
                </span>
              )}
            </div>
          </div>

          {/* 5. Calm Exam Mistake Watchout */}
          <div className="pl-4 border-l-2 border-amber-500/70 space-y-1 py-0.5 text-sm">
            <div className="font-semibold text-slate-800 dark:text-zinc-200">
              Watch out: {concept.commonMistake.trap}
            </div>
            <p className="text-slate-600 dark:text-zinc-400 leading-relaxed">
              {concept.commonMistake.whyWrong}{' '}
              <span className="text-slate-800 dark:text-zinc-200 font-medium">
                Fix: {concept.commonMistake.howToAvoid}
              </span>
            </p>
          </div>

          {/* 6. Practice Questions Immediately After This Concept */}
          <ConceptPracticeBox
            conceptTitle={concept.title}
            practice={concept.practice}
          />
        </article>
      ))}

      {/* Optional Chapter Toolkit: Interactive Simulator, Formula Summary & Comparison Table */}
      <section className="space-y-3">
        {hasSimulator && (
          <div className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#111114] overflow-hidden">
            <div className="px-5 py-3.5 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setShowSimulator((v) => !v)}
                className="flex-1 flex items-center gap-2 text-left cursor-pointer"
              >
                <Layers className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                  Interactive Chapter Simulator
                </span>
                <span className="text-xs text-slate-400 dark:text-zinc-500">
                  ({showSimulator ? 'Hide' : 'Experiment with sliders & curves'})
                </span>
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onOpenCalculator}
                  className="hidden sm:inline-flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
                >
                  <Calculator className="w-3.5 h-3.5" /> Calc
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

        <div className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#111114] overflow-hidden">
          <button
            type="button"
            onClick={() => setShowFormulaSummary((v) => !v)}
            className="w-full px-5 py-3.5 flex items-center justify-between text-left cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <Table2 className="w-4 h-4 text-slate-500 dark:text-zinc-400" />
              <span className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                Chapter Formula Sheet &amp; Quick Summary Table
              </span>
            </div>
            {showFormulaSummary ? (
              <ChevronUp className="w-4 h-4 text-slate-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-400" />
            )}
          </button>

          {showFormulaSummary && (
            <div className="p-5 border-t border-slate-200 dark:border-zinc-800 space-y-5">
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
                <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-zinc-800">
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
              Full multi-part End-of-Chapter problems combining every concept above.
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
        )}
      </section>
    </div>
  );
}
