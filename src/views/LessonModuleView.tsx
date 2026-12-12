import { useState } from 'react';
import {
  BookOpen,
  BookOpenCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Layers,
  Sigma,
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
  const [showCapstones, setShowCapstones] = useState(true);
  const [filtersByModule, setFiltersByModule] = useState<
    Record<string, 'All' | 'Challenge' | 'Exam Level' | 'Core'>
  >({});
  const difficultyFilter = filtersByModule[content.id] ?? 'All';
  const [openWalkthroughs, setOpenWalkthroughs] = useState<Record<string, boolean>>({});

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

  const toggleWalkthrough = (conceptId: string) => {
    setOpenWalkthroughs((prev) => ({ ...prev, [conceptId]: !prev[conceptId] }));
  };

  const solvedBookCount = content.practiceProblems.filter(
    (p) => (progress.passedTasks[p.id] ?? 0) >= 70
  ).length;

  return (
    <div className="w-full min-w-0 space-y-10 pb-20">
      {/* Compact Formulas + Practice Chapter Header */}
      <header className="grid grid-cols-1 xl:grid-cols-12 gap-6 pb-7 border-b border-slate-200/80 dark:border-zinc-800/80 items-start">
        <div className="xl:col-span-8 space-y-4">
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

          {/* Quick Jump Index: Formulas, Drills, and Book Problems */}
          <nav aria-label="Chapter quick navigation" className="pt-1 space-y-2">
            <div className="text-xs font-medium text-slate-500 dark:text-zinc-400">
              Formulas &amp; Brigham &amp; Houston 15e Check-Answer Drills ({concepts.length} concept drills · {content.practiceProblems.length} textbook problems):
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => scrollToSection('chapter-formulas')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-500/15 border border-indigo-200 dark:border-indigo-500/30 text-xs font-semibold text-indigo-700 dark:text-indigo-300 cursor-pointer"
              >
                <Sigma className="w-3.5 h-3.5" />
                <span>Chapter Formulas ({content.keyFormulas.length})</span>
              </button>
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
              <button
                type="button"
                onClick={() => scrollToSection('chapter-eoc-workbook')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 text-xs font-semibold text-emerald-700 dark:text-emerald-300 cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Book EOC Problems ({content.practiceProblems.length})</span>
              </button>
            </div>
          </nav>
        </div>

        {/* Compact Formula & Practice Stats Card */}
        <div className="xl:col-span-4 rounded-xl bg-white dark:bg-[#111520] border border-slate-200 dark:border-zinc-800 border-t-4 border-t-emerald-500 p-4 sm:p-5 space-y-3">
          <div className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
            Practice-Only Mode · 15e Book
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg bg-slate-50 dark:bg-[#0B0E17] border border-slate-200/70 dark:border-zinc-800 p-2.5">
              <div className="text-lg font-mono font-bold text-indigo-600 dark:text-indigo-400">
                {content.keyFormulas.length}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-zinc-400">Formulas</div>
            </div>
            <div className="rounded-lg bg-slate-50 dark:bg-[#0B0E17] border border-slate-200/70 dark:border-zinc-800 p-2.5">
              <div className="text-lg font-mono font-bold text-sky-600 dark:text-sky-400">
                {concepts.length * 2}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-zinc-400">Quick Drills</div>
            </div>
            <div className="rounded-lg bg-slate-50 dark:bg-[#0B0E17] border border-slate-200/70 dark:border-zinc-800 p-2.5">
              <div className="text-lg font-mono font-bold text-emerald-600 dark:text-emerald-400">
                {solvedBookCount}/{content.practiceProblems.length}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-zinc-400">Book EOC</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() => scrollToSection('chapter-eoc-workbook')}
              className="flex-1 min-h-[36px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              Jump to Book Problems
            </button>
            <button
              type="button"
              onClick={() => onOpenFormulaLab(MODULE_PAGE_MAP[content.id])}
              className="min-h-[36px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-zinc-700 bg-slate-50 dark:bg-[#0B0E17] text-xs font-semibold text-slate-700 dark:text-zinc-200 hover:border-indigo-400 cursor-pointer"
            >
              <BookOpenCheck className="w-3.5 h-3.5 text-indigo-500" /> Formula Lab
            </button>
          </div>
        </div>
      </header>

      {/* Always-Visible Chapter Formula Sheet & Comparison Table */}
      <section
        id="chapter-formulas"
        className="scroll-mt-20 rounded-xl border border-indigo-200/80 dark:border-indigo-500/25 border-t-4 border-t-indigo-500 bg-white dark:bg-[#111520] p-5 sm:p-6 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Table2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-zinc-100">
              Chapter Formula Sheet
            </h3>
          </div>
          <span className="text-xs font-mono text-indigo-600 dark:text-indigo-400">
            Manual algebra only · No financial calculator needed
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {content.keyFormulas.map((f, i) => (
            <div
              key={i}
              className="p-3.5 rounded-lg bg-slate-50/90 dark:bg-[#0B0E17] border border-slate-200/80 dark:border-zinc-800 space-y-1.5"
            >
              <div className="flex flex-wrap justify-between gap-2 text-xs">
                <span className="font-mono font-semibold text-indigo-700 dark:text-indigo-300">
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
                <tr className="bg-slate-50 dark:bg-[#0B0E17] border-b border-slate-200 dark:border-zinc-800 text-slate-500 dark:text-zinc-400 font-mono text-xs">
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
      </section>

      {/* Per-Concept Formula + Immediate Check-Answer Practice (Theory Removed) */}
      {concepts.map((concept) => {
        const showExample = !!openWalkthroughs[concept.id];
        return (
          <article
            key={concept.id}
            id={concept.id}
            className="scroll-mt-20 grid grid-cols-1 xl:grid-cols-12 gap-6 xl:gap-8 pb-10 border-b border-slate-200/80 dark:border-zinc-800/80 items-start"
          >
            {/* LEFT 5 COLUMNS: Formula + Variable Key + Optional Solved Example */}
            <div className="xl:col-span-5 space-y-4 min-w-0">
              <div className="space-y-1">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-md border text-[11px] font-mono font-semibold ${accent.badgeBg} ${accent.badgeText}`}>
                  Topic {concept.number}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-zinc-100 tracking-tight">
                  {concept.title}
                </h3>
              </div>

              {concept.formulaLatex && (
                <div className="rounded-xl bg-white dark:bg-[#111520] border border-indigo-200/80 dark:border-indigo-500/25 border-t-2 border-t-indigo-500 p-4 space-y-3">
                  {concept.formulaNote && (
                    <div className="text-xs font-medium text-indigo-700 dark:text-indigo-300">
                      {concept.formulaNote}
                    </div>
                  )}
                  <div className="overflow-x-auto py-1">
                    <MathBlock latex={concept.formulaLatex} display />
                  </div>
                  {concept.symbolLegend && concept.symbolLegend.length > 0 && (
                    <div className="pt-2.5 border-t border-slate-100 dark:border-zinc-800/80 grid grid-cols-1 gap-y-1.5 text-xs">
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

              {/* Optional Toggleable Textbook Worked Example */}
              <div className="rounded-xl bg-white dark:bg-[#111520] border border-slate-200 dark:border-zinc-800 overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleWalkthrough(concept.id)}
                  className="w-full px-4 py-3 flex items-center justify-between gap-2 text-left text-xs sm:text-sm font-semibold text-sky-700 dark:text-sky-300 hover:bg-slate-50 dark:hover:bg-zinc-900/50 cursor-pointer"
                >
                  <span className="flex items-center gap-2 min-w-0 truncate">
                    <BookOpen className="w-4 h-4 shrink-0" />
                    <span className="truncate">
                      {showExample ? 'Hide' : 'Show'} Solved Book Example ({concept.walkthrough.sourceRef})
                    </span>
                  </span>
                  {showExample ? (
                    <ChevronUp className="w-4 h-4 shrink-0 text-slate-400" />
                  ) : (
                    <ChevronDown className="w-4 h-4 shrink-0 text-slate-400" />
                  )}
                </button>

                {showExample && (
                  <div className="px-4 pb-4 pt-2 border-t border-slate-200 dark:border-zinc-800 space-y-3">
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
                      {concept.walkthrough.scenario}
                    </p>
                    <div className="space-y-2">
                      {concept.walkthrough.steps.map((st, si) => (
                        <div
                          key={si}
                          className="p-2.5 rounded-lg bg-slate-50/90 dark:bg-[#0B0E17] border border-slate-200/80 dark:border-zinc-800 space-y-1"
                        >
                          <div className="text-[11px] font-mono font-semibold text-sky-700 dark:text-sky-300">
                            {st.label}
                          </div>
                          <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                            {st.detail}
                          </p>
                          {st.formulaLatex && (
                            <div className="pt-1 overflow-x-auto text-xs">
                              <MathBlock latex={st.formulaLatex} display />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                    <div className="text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                      Answer: {concept.walkthrough.finalAnswer}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT 7 COLUMNS: Immediate Check-Answer Question Practice */}
            <div className="xl:col-span-7 min-w-0">
              <ConceptPracticeBox
                conceptTitle={concept.title}
                practice={concept.practice}
              />
            </div>
          </article>
        );
      })}

      {/* Book End-of-Chapter Practice Problems (Expanded 15e Workbook) */}
      <section id="chapter-eoc-workbook" className="scroll-mt-20 space-y-4 pt-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-zinc-100 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-emerald-500" />
              Brigham &amp; Houston 15e — Book Practice Problems ({content.practiceProblems.length})
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-zinc-400">
              Multi-part End-of-Chapter questions from the textbook with instant Check Answer, hints, and full step-by-step solutions.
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
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              {(['All', 'Challenge', 'Exam Level', 'Core'] as const).map((tier) => {
                const count =
                  tier === 'All'
                    ? content.practiceProblems.length
                    : content.practiceProblems.filter((p) => p.difficulty === tier).length;
                const active = difficultyFilter === tier;
                return (
                  <button
                    key={tier}
                    type="button"
                    onClick={() =>
                      setFiltersByModule((prev) => ({ ...prev, [content.id]: tier }))
                    }
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                      active
                        ? tier === 'Challenge'
                          ? 'bg-rose-600 border-rose-600 text-white'
                          : 'bg-slate-900 dark:bg-zinc-100 border-slate-900 dark:border-zinc-100 text-white dark:text-zinc-900'
                        : 'bg-white dark:bg-[#111520] border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-300 hover:border-slate-300 dark:hover:border-zinc-700'
                    }`}
                  >
                    {tier === 'Challenge' ? 'Hard / Challenge' : tier} ({count})
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {content.practiceProblems
                .filter(
                  (prob) =>
                    difficultyFilter === 'All' || prob.difficulty === difficultyFilter
                )
                .map((prob) => (
                  <NumericalPracticeCard
                    key={prob.id}
                    {...prob}
                    bestScore={progress.passedTasks[prob.id]}
                    onPassScore={recordTaskPass}
                  />
                ))}
            </div>
          </div>
        )}
      </section>

      {/* Optional Interactive Visual Explorer */}
      {hasSimulator && (
        <section className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#111114] overflow-hidden">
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
        </section>
      )}
    </div>
  );
}
