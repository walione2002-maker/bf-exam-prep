import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  BookOpenCheck,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Columns2,
  Compass,
  Eye,
  FileText,
  Layers,
  Lightbulb,
  Rows3,
  Sigma,
  Table2,
} from 'lucide-react';
import type { FormulaLabPageNumber } from '../data/formulaLabData';
import { ConceptPracticeBox } from '../components/ConceptPracticeBox';
import { GlossaryText, InlineQuickTips, MathOnlyText } from '../components/GlossaryText';
import { MathBlock } from '../components/MathBlock';
import { NumericalPracticeCard } from '../components/NumericalPracticeCard';
import {
  LESSON_ORDER,
  prefetchLessonModule,
} from '../data/lessonsRegistry';
import { MODULES_META } from '../data/navigation';
import { useProgress } from '../hooks/useProgress';
import type { ModuleId, ModuleSectionContent } from '../types';

const TvmTimelineVisualizer = lazy(() =>
  import('../components/visualizers/TvmTimelineVisualizer').then((m) => ({
    default: m.TvmTimelineVisualizer,
  }))
);
const RiskCapmSmlVisualizer = lazy(() =>
  import('../components/visualizers/RiskCapmSmlVisualizer').then((m) => ({
    default: m.RiskCapmSmlVisualizer,
  }))
);
const StockValuationVisualizer = lazy(() =>
  import('../components/visualizers/StockValuationVisualizer').then((m) => ({
    default: m.StockValuationVisualizer,
  }))
);
const WaccCapitalVisualizer = lazy(() =>
  import('../components/visualizers/WaccCapitalVisualizer').then((m) => ({
    default: m.WaccCapitalVisualizer,
  }))
);
const CapitalBudgetingVisualizer = lazy(() =>
  import('../components/visualizers/CapitalBudgetingVisualizer').then((m) => ({
    default: m.CapitalBudgetingVisualizer,
  }))
);

interface LessonModuleViewProps {
  content: ModuleSectionContent;
  onOpenFormulaLab: (page?: FormulaLabPageNumber) => void;
  onNavigateModule: (id: ModuleId, sectionId?: string) => void;
  requestedSection?: { sectionId: string; nonce: number } | null;
  onActiveSectionChange?: (sectionId: string | undefined) => void;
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
  onNavigateModule,
  requestedSection,
  onActiveSectionChange,
}: LessonModuleViewProps) {
  const {
    progress,
    completedLessonSet,
    solvedConceptCheckSet,
    toggleLessonComplete,
    recordTaskPass,
  } = useProgress();
  const [showChapterGuide, setShowChapterGuide] = useState(true);
  const [showFormulaSheet, setShowFormulaSheet] = useState(false);
  const [showCapstoneExamples, setShowCapstoneExamples] = useState(false);
  const [topicViewMode, setTopicViewMode] = useState<'all' | 'focus'>('all');
  const [focusedTopicIndex, setFocusedTopicIndex] = useState(0);
  const [showSimulator, setShowSimulator] = useState(false);
  const [showCapstones, setShowCapstones] = useState(true);
  const [eocLayout, setEocLayout] = useState<'single' | 'grid'>('single');
  const [statusFilter, setStatusFilter] = useState<'all' | 'unsolved' | 'mastered'>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<
    'All' | 'Challenge' | 'Exam Level' | 'Core'
  >('All');
  const [collapsedWalkthroughs, setCollapsedWalkthroughs] = useState<Record<string, boolean>>({});
  const [activeExampleByTopic, setActiveExampleByTopic] = useState<Record<string, number>>({});
  const [activeDrillByTopic, setActiveDrillByTopic] = useState<Record<string, number>>({});
  const [activePracticeTabByTopic, setActivePracticeTabByTopic] = useState<
    Record<string, 'mcq' | 'numerical'>
  >({});

  const meta = MODULES_META.find((m) => m.id === content.id);
  const isCompleted = completedLessonSet.has(content.id);
  const concepts = useMemo(
    () => content.conceptSections ?? [],
    [content.conceptSections]
  );
  const hasSimulator =
    content.id === 'tvm' ||
    content.id === 'risk-return' ||
    content.id === 'stocks-valuation' ||
    content.id === 'cost-of-capital' ||
    content.id === 'capital-budgeting';

  // Ensure a sidebar-selected or deep-linked section is visible/expanded before scrolling
  const [lastRequestedNonce, setLastRequestedNonce] = useState<number | null>(null);
  const requestedSectionId = requestedSection?.sectionId;
  const requestedSectionNonce = requestedSection?.nonce;
  if (
    requestedSectionId &&
    requestedSectionNonce !== undefined &&
    requestedSectionNonce !== lastRequestedNonce
  ) {
    setLastRequestedNonce(requestedSectionNonce);
    const conceptIdx = concepts.findIndex((c) => c.id === requestedSectionId);
    if (conceptIdx >= 0) {
      setFocusedTopicIndex(conceptIdx);
    } else if (requestedSectionId === 'chapter-start-guide') {
      setShowChapterGuide(true);
    } else if (requestedSectionId === 'chapter-formulas') {
      setShowFormulaSheet(true);
    } else if (requestedSectionId === 'chapter-capstones') {
      setShowCapstoneExamples(true);
    } else if (requestedSectionId === 'chapter-visualizer') {
      setShowSimulator(true);
    } else if (
      requestedSectionId === 'chapter-eoc-workbook' ||
      requestedSectionId.startsWith('prob_')
    ) {
      setShowCapstones(true);
    }
  }

  // Track which chapter section/topic is currently in view for sidebar highlighting
  useEffect(() => {
    if (!onActiveSectionChange) return;
    const ids = [
      'chapter-start-guide',
      ...concepts.map((c) => c.id),
      'chapter-formulas',
      ...(content.examples.length > 0 ? ['chapter-capstones'] : []),
      ...(hasSimulator ? ['chapter-visualizer'] : []),
      'chapter-eoc-workbook',
    ];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.add(entry.target.id);
          } else {
            visible.delete(entry.target.id);
          }
        }
        const firstVisible = ids.find((id) => visible.has(id));
        if (firstVisible) {
          onActiveSectionChange(firstVisible);
        }
      },
      { rootMargin: '-88px 0px -60% 0px', threshold: 0 }
    );

    for (const el of elements) {
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, [
    onActiveSectionChange,
    concepts,
    content.examples.length,
    hasSimulator,
    topicViewMode,
    focusedTopicIndex,
  ]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const toggleWalkthrough = (conceptId: string) => {
    setCollapsedWalkthroughs((prev) => ({ ...prev, [conceptId]: !prev[conceptId] }));
  };

  const solvedBookCount = content.practiceProblems.filter(
    (p) => (progress.passedTasks[p.id] ?? 0) >= 70
  ).length;

  const totalConceptChecks = concepts.reduce(
    (acc, c) => acc + 1 + c.practice.numericals.length,
    0
  );

  const solvedConceptCount = concepts.reduce((acc, c) => {
    return (
      acc +
      (solvedConceptCheckSet.has(c.practice.mcq.id) ? 1 : 0) +
      c.practice.numericals.filter((n) => solvedConceptCheckSet.has(n.id)).length
    );
  }, 0);

  const safeFocusIndex = Math.min(focusedTopicIndex, Math.max(0, concepts.length - 1));
  const visibleConcepts =
    topicViewMode === 'focus' && concepts.length > 0
      ? [concepts[safeFocusIndex]]
      : concepts;

  const filteredProblems = content.practiceProblems.filter((prob) => {
    const diffMatch = difficultyFilter === 'All' || prob.difficulty === difficultyFilter;
    if (!diffMatch) return false;
    const score = progress.passedTasks[prob.id] ?? 0;
    if (statusFilter === 'unsolved') return score < 100;
    if (statusFilter === 'mastered') return score >= 100;
    return true;
  });

  const currentOrderIdx = LESSON_ORDER.indexOf(content.id);
  const prevModuleId = currentOrderIdx > 0 ? LESSON_ORDER[currentOrderIdx - 1] : null;
  const nextModuleId =
    currentOrderIdx >= 0 && currentOrderIdx < LESSON_ORDER.length - 1
      ? LESSON_ORDER[currentOrderIdx + 1]
      : null;
  const prevMeta = prevModuleId ? MODULES_META.find((m) => m.id === prevModuleId) : null;
  const nextMeta = nextModuleId ? MODULES_META.find((m) => m.id === nextModuleId) : null;

  return (
    <div className="max-w-4xl mx-auto min-w-0 space-y-10 pb-24">
      {/* CHAPTER HEADER */}
      <header className="space-y-5 pb-7 border-b border-[#E6E1D6] dark:border-[#262B38]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center px-3 py-1 rounded-lg bg-[#EFECE4] dark:bg-[#1E2330] border border-[#E6E1D6] dark:border-[#2D3343] text-xs font-mono font-medium text-[#57534E] dark:text-[#A1A7B5]">
            Brigham &amp; Houston 15e · {meta?.chapterRef}
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenFormulaLab(MODULE_PAGE_MAP[content.id])}
              className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-[#181C25] border border-[#E6E1D6] dark:border-[#282E3D] text-xs font-medium text-[#44403C] dark:text-[#C8CDD8] hover:border-indigo-300 dark:hover:border-indigo-500/40 cursor-pointer"
            >
              <BookOpenCheck className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>Formula Lab</span>
            </button>

            <button
              type="button"
              onClick={() => toggleLessonComplete(content.id)}
              className={`min-h-[36px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                isCompleted
                  ? 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-500/40'
                  : 'bg-white dark:bg-[#181C25] text-[#44403C] dark:text-[#C8CDD8] border-[#E6E1D6] dark:border-[#282E3D] hover:border-emerald-400'
              }`}
            >
              <CheckCircle2
                className={`w-4 h-4 ${
                  isCompleted ? 'text-emerald-600 dark:text-emerald-400' : 'text-[#78716C]'
                }`}
              />
              <span>{isCompleted ? 'Chapter Mastered' : 'Mark Chapter Done'}</span>
            </button>
          </div>
        </div>

        <div className="space-y-2.5">
          <h2 className="font-editorial text-2xl sm:text-4xl font-bold text-[#1C1917] dark:text-[#EAEDF3] tracking-tight leading-[1.2]">
            Chapter {meta?.number}: {meta?.title}
          </h2>
          <p className="text-[16px] text-[#44403C] dark:text-[#B4BAC8] leading-[1.75] max-w-[72ch]">
            <GlossaryText text={content.overview} />
          </p>
        </div>

        {/* Calm Progress & Prerequisite Strip */}
        <div className="flex flex-wrap items-center gap-3 text-xs text-[#57534E] dark:text-[#9CA3B2]">
          <span className="px-2.5 py-1 rounded-md bg-white dark:bg-[#181C25] border border-[#E6E1D6] dark:border-[#282E3D] font-mono tabular-nums">
            Topics: <strong className="text-[#1C1917] dark:text-[#EAEDF3]">{concepts.length}</strong> · Drills Done:{' '}
            <strong className="text-[#1C1917] dark:text-[#EAEDF3]">
              {solvedConceptCount}/{totalConceptChecks}
            </strong>
          </span>
          <span className="px-2.5 py-1 rounded-md bg-white dark:bg-[#181C25] border border-[#E6E1D6] dark:border-[#282E3D] font-mono tabular-nums">
            Book EOC Done:{' '}
            <strong className="text-[#1C1917] dark:text-[#EAEDF3]">
              {solvedBookCount}/{content.practiceProblems.length}
            </strong>
          </span>
          {meta?.requires && (
            <span className="px-2.5 py-1 rounded-md bg-[#FBF9F5] dark:bg-[#14171F] border border-[#E6E1D6] dark:border-[#282E3D]">
              <strong>Requires:</strong> {meta.requires}
            </span>
          )}
        </div>

        {/* Clean Jump Navigation */}
        <nav aria-label="Chapter quick navigation" className="pt-1 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => scrollToSection('chapter-start-guide')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 dark:bg-amber-500/15 border border-amber-200 dark:border-amber-500/30 text-xs font-semibold text-amber-900 dark:text-amber-200 cursor-pointer"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Chapter Intro</span>
          </button>

          {concepts.map((c, idx) => {
            const mcqOk = solvedConceptCheckSet.has(c.practice.mcq.id);
            const allNumOk = c.practice.numericals.every((n) =>
              solvedConceptCheckSet.has(n.id)
            );
            const allTopicDone = mcqOk && allNumOk;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  if (topicViewMode === 'focus') {
                    setFocusedTopicIndex(idx);
                    setTimeout(() => scrollToSection('chapter-topics-bar'), 20);
                  } else {
                    scrollToSection(c.id);
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-[#181C25] border border-[#E6E1D6] dark:border-[#282E3D] text-xs font-medium text-[#44403C] dark:text-[#C8CDD8] hover:border-indigo-300 cursor-pointer"
              >
                <span className="font-mono text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
                  {c.number}
                </span>
                <span>{c.title.split('(')[0].trim()}</span>
                {allTopicDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => {
              setShowFormulaSheet(true);
              setTimeout(() => scrollToSection('chapter-formulas'), 20);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-[#181C25] border border-[#E6E1D6] dark:border-[#282E3D] text-xs font-medium text-[#44403C] dark:text-[#C8CDD8] hover:border-indigo-300 cursor-pointer"
          >
            <Sigma className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>Formula Summary ({content.keyFormulas.length})</span>
          </button>

          {content.examples.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setShowCapstoneExamples(true);
                setTimeout(() => scrollToSection('chapter-capstones'), 20);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-[#181C25] border border-[#E6E1D6] dark:border-[#282E3D] text-xs font-medium text-[#44403C] dark:text-[#C8CDD8] hover:border-amber-300 cursor-pointer"
            >
              <BookMarked className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              <span>Worked Examples ({content.examples.length})</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setShowCapstones(true);
              setTimeout(() => scrollToSection('chapter-eoc-workbook'), 20);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-500/15 border border-indigo-200 dark:border-indigo-500/30 text-xs font-semibold text-indigo-800 dark:text-indigo-200 cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Book Problems ({content.practiceProblems.length})</span>
          </button>

          {hasSimulator && (
            <button
              type="button"
              onClick={() => {
                setShowSimulator(true);
                setTimeout(() => scrollToSection('chapter-visualizer'), 40);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-[#181C25] border border-[#E6E1D6] dark:border-[#282E3D] text-xs font-medium text-[#44403C] dark:text-[#C8CDD8] hover:border-indigo-300 cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>Visual Lab</span>
            </button>
          )}
        </nav>
      </header>

      {/* START OF CHAPTER: CONCISE INTRO & LEARNING ROADMAP */}
      <section id="chapter-start-guide" className="scroll-mt-20">
        <div className="rounded-2xl border border-[#E6E1D6] dark:border-[#282E3D] bg-white dark:bg-[#181C25] overflow-hidden shadow-2xs">
          <div className="px-6 py-4 bg-[#FBF9F5] dark:bg-[#14171F] border-b border-[#E6E1D6] dark:border-[#282E3D] flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Compass className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-indigo-700 dark:text-indigo-300 font-semibold">
                  Start Here · Chapter Intuition &amp; Roadmap
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#1C1917] dark:text-[#EAEDF3]">
                  {content.analogy.title}
                </h3>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowChapterGuide((v) => !v)}
              className="text-xs font-medium text-[#57534E] dark:text-[#A1A7B5] hover:text-[#1C1917] dark:hover:text-white inline-flex items-center gap-1 cursor-pointer"
            >
              <span>{showChapterGuide ? 'Hide' : 'Expand'}</span>
              {showChapterGuide ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>

          {showChapterGuide && (
            <div className="p-6 space-y-5">
              <div className="space-y-3 max-w-[74ch]">
                <h4 className="text-[16px] font-semibold text-[#1C1917] dark:text-[#EAEDF3]">
                  {content.analogy.headline}
                </h4>
                {content.analogy.paragraphs.map((p, i) => (
                  <p
                    key={i}
                    className="text-[15.5px] text-[#44403C] dark:text-[#C8CDD8] leading-[1.75]"
                  >
                    <GlossaryText text={p} />
                  </p>
                ))}
                <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-500/30 text-sm text-emerald-950 dark:text-emerald-200 leading-relaxed">
                  <strong>Core Rule to Remember:</strong> <GlossaryText text={content.analogy.takeaway} />
                </div>
              </div>

              {/* Learning Goals */}
              <div className="pt-3 border-t border-[#EDE9DF] dark:border-[#242938] space-y-2">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#57534E] dark:text-[#A1A7B5]">
                  Chapter Learning Checklist
                </div>
                <ul className="grid grid-cols-1 gap-2 text-sm text-[#44403C] dark:text-[#C8CDD8]">
                  {content.learningGoals.map((g, i) => (
                    <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <GlossaryText text={g} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* TOPIC VIEW CONTROLS BAR */}
      {concepts.length > 0 && (
        <div
          id="chapter-topics-bar"
          className="scroll-mt-20 flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 rounded-2xl bg-white dark:bg-[#181C25] border border-[#E6E1D6] dark:border-[#282E3D]"
        >
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="text-xs font-mono font-semibold text-[#57534E] dark:text-[#A1A7B5]">
              Chapter Topics ({concepts.length}):
            </span>
            <div className="inline-flex items-center p-0.5 rounded-lg bg-[#EFECE4] dark:bg-[#11141B] border border-[#E6E1D6] dark:border-[#282E3D]">
              <button
                type="button"
                onClick={() => setTopicViewMode('all')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  topicViewMode === 'all'
                    ? 'bg-white dark:bg-[#232836] text-[#1C1917] dark:text-white shadow-2xs'
                    : 'text-[#57534E] dark:text-[#9CA3B2]'
                }`}
              >
                <Rows3 className="w-3.5 h-3.5" />
                <span>All Topics</span>
              </button>
              <button
                type="button"
                onClick={() => setTopicViewMode('focus')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  topicViewMode === 'focus'
                    ? 'bg-indigo-600 text-white shadow-2xs'
                    : 'text-[#57534E] dark:text-[#9CA3B2]'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Focus 1 Topic</span>
              </button>
            </div>
          </div>

          {topicViewMode === 'focus' && (
            <div className="inline-flex items-center gap-1.5">
              <button
                type="button"
                disabled={safeFocusIndex === 0}
                onClick={() => setFocusedTopicIndex((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#E6E1D6] dark:border-[#282E3D] bg-[#FBF9F5] dark:bg-[#13161E] text-xs font-medium text-[#1C1917] dark:text-[#EAEDF3] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                Prev
              </button>
              <span className="text-xs font-mono text-[#57534E] dark:text-[#A1A7B5] px-1 tabular-nums">
                {safeFocusIndex + 1} / {concepts.length}
              </span>
              <button
                type="button"
                disabled={safeFocusIndex >= concepts.length - 1}
                onClick={() =>
                  setFocusedTopicIndex((i) => Math.min(concepts.length - 1, i + 1))
                }
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-indigo-300 dark:border-indigo-500/40 bg-indigo-50 dark:bg-indigo-500/15 text-xs font-semibold text-indigo-800 dark:text-indigo-300 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                Next
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* EACH TOPIC: EXPLANATION → MATCHED BOOK EXAMPLES → PROGRESSIVE PRACTICE DRILLS */}
      {visibleConcepts.map((concept) => {
        const isExampleCollapsed = !!collapsedWalkthroughs[concept.id];
        const walkthroughs = concept.walkthroughs;
        const activeExampleIdx = Math.min(
          Math.max(0, activeExampleByTopic[concept.id] ?? 0),
          Math.max(0, walkthroughs.length - 1)
        );
        const activeExample = walkthroughs[activeExampleIdx];
        const matchingDrillIndices = concept.practice.numericals
          .map((d, idx) => (d.matchedExampleIndex === activeExampleIdx ? idx : -1))
          .filter((idx) => idx >= 0);

        const jumpToExample = (exampleIdx: number) => {
          setActiveExampleByTopic((prev) => ({ ...prev, [concept.id]: exampleIdx }));
          setCollapsedWalkthroughs((prev) => ({ ...prev, [concept.id]: false }));
          setTimeout(() => scrollToSection(`${concept.id}-examples`), 20);
        };

        const jumpToDrill = (drillIdx: number) => {
          setActiveDrillByTopic((prev) => ({ ...prev, [concept.id]: drillIdx }));
          setActivePracticeTabByTopic((prev) => ({ ...prev, [concept.id]: 'numerical' }));
          setTimeout(() => scrollToSection(`${concept.id}-practice`), 20);
        };

        return (
          <article
            key={concept.id}
            id={concept.id}
            className="scroll-mt-20 space-y-6 pb-12 border-b border-[#E6E1D6] dark:border-[#262B38] cv-auto-section"
          >
            {/* Topic Title Header */}
            <div className="space-y-1.5">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-500/15 border border-indigo-200 dark:border-indigo-500/30 text-xs font-mono font-semibold text-indigo-800 dark:text-indigo-300">
                Topic {concept.number}
              </span>
              <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#1C1917] dark:text-[#EAEDF3] tracking-tight">
                {concept.title}
              </h3>
              <p className="text-[15px] text-[#57534E] dark:text-[#A1A7B5] leading-relaxed">
                <GlossaryText text={concept.subtitle} />
              </p>
            </div>

            {/* 1. TOPIC EXPLANATION (All paragraphs visible, comfortable reading size) */}
            <div className="rounded-2xl border border-[#E6E1D6] dark:border-[#282E3D] bg-white dark:bg-[#181C25] p-5 sm:p-6 space-y-5 shadow-2xs">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                <Lightbulb className="w-4 h-4" />
                <span>Topic Explanation</span>
              </div>

              <div className="space-y-3 max-w-[74ch]">
                {concept.intuition.map((para, pi) => (
                  <p
                    key={`int_${pi}`}
                    className="text-[15.5px] text-[#292524] dark:text-[#D9DEE8] leading-[1.75]"
                  >
                    <GlossaryText text={para} />
                  </p>
                ))}
                {concept.deepExplanation && concept.deepExplanation.length > 0 && (
                  <div className="pt-2 space-y-2.5">
                    {concept.deepExplanation.map((para, di) => (
                      <p
                        key={`deep_${di}`}
                        className="text-[15px] text-[#44403C] dark:text-[#C8CDD8] leading-[1.75] bg-[#FBF9F5] dark:bg-[#13161E] p-4 rounded-xl border border-[#E6E1D6] dark:border-[#282E3D]"
                      >
                        <GlossaryText text={para} />
                      </p>
                    ))}
                  </div>
                )}
                <InlineQuickTips
                  text={[...concept.intuition, ...(concept.deepExplanation ?? [])].join(' ')}
                  excludeLatex={concept.formulaLatex}
                  className="pt-1"
                />
              </div>

              {/* Core Formula */}
              {concept.formulaLatex && (
                <div className="rounded-xl bg-[#FBF9F5] dark:bg-[#13161E] border border-indigo-200/80 dark:border-indigo-500/25 p-4 space-y-2.5">
                  {concept.formulaNote && (
                    <div className="text-xs font-medium text-indigo-800 dark:text-indigo-300">
                      <GlossaryText text={concept.formulaNote} />
                    </div>
                  )}
                  <div className="bg-white dark:bg-[#181C25] rounded-lg px-3 py-2 border border-[#EDE9DF] dark:border-[#242938]">
                    <MathBlock latex={concept.formulaLatex} display />
                  </div>
                </div>
              )}

              {/* Common Mistake Warning */}
              {concept.commonMistake && (
                <div className="rounded-xl bg-amber-50/75 dark:bg-[#1D1A13] border border-amber-200 dark:border-amber-500/30 p-4 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    <span>Common Mistake to Avoid</span>
                  </div>
                  <p className="text-sm font-semibold text-amber-950 dark:text-amber-100 leading-snug">
                    <GlossaryText text={concept.commonMistake.trap} />
                  </p>
                  <p className="text-sm text-amber-900/90 dark:text-amber-200/85 leading-relaxed">
                    <strong>How to do it right:</strong>{' '}
                    <GlossaryText text={concept.commonMistake.howToAvoid} />
                  </p>
                </div>
              )}
            </div>

            {/* 2. EXACT BOOK SAMPLES & ANSWERS FOR THIS TOPIC (MATCHED TO DRILLS) */}
            {activeExample && (
              <div
                id={`${concept.id}-examples`}
                className="scroll-mt-24 rounded-2xl border border-amber-300/90 dark:border-amber-500/35 bg-[#FFFDF7] dark:bg-[#191712] overflow-hidden shadow-2xs"
              >
                <div className="px-5 sm:px-6 py-4 bg-amber-50/90 dark:bg-[#221E15] border-b border-amber-200/80 dark:border-amber-500/25 flex flex-wrap items-center justify-between gap-2">
                  <div className="space-y-0.5 min-w-0">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                      <BookMarked className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        Topic {concept.number} Book Samples &amp; Answers ({walkthroughs.length}) · Study Pattern First
                      </span>
                    </div>
                    <h4 className="text-base font-bold text-[#1C1917] dark:text-[#EAEDF3]">
                      {activeExample.title}
                    </h4>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="px-2.5 py-1 rounded-md bg-white/90 dark:bg-[#14171F] border border-amber-200 dark:border-amber-500/30 text-[11px] font-mono text-amber-900 dark:text-amber-200">
                      {activeExample.sourceRef}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleWalkthrough(concept.id)}
                      aria-expanded={!isExampleCollapsed}
                      className="p-1.5 rounded-lg bg-white/80 dark:bg-[#14171F] border border-amber-200 dark:border-amber-500/30 text-amber-800 dark:text-amber-300 cursor-pointer"
                      title={isExampleCollapsed ? 'Expand book examples' : 'Collapse book examples'}
                    >
                      {isExampleCollapsed ? (
                        <ChevronDown className="w-4 h-4" />
                      ) : (
                        <ChevronUp className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {!isExampleCollapsed && (
                  <div>
                    {/* Example Pattern Switcher Bar */}
                    {walkthroughs.length > 1 && (
                      <div className="px-5 py-3 bg-amber-50/50 dark:bg-[#1D1912] border-b border-amber-200/70 dark:border-amber-500/20 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Worked example switcher">
                          {walkthroughs.map((wt, wi) => {
                            const isSelected = wi === activeExampleIdx;
                            return (
                              <button
                                key={wi}
                                type="button"
                                role="tab"
                                aria-selected={isSelected}
                                onClick={() =>
                                  setActiveExampleByTopic((prev) => ({
                                    ...prev,
                                    [concept.id]: wi,
                                  }))
                                }
                                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                                  isSelected
                                    ? 'bg-amber-600 border-amber-600 text-white shadow-2xs'
                                    : 'bg-white dark:bg-[#14171F] border-amber-200 dark:border-amber-500/30 text-amber-900 dark:text-amber-200 hover:border-amber-400'
                                }`}
                              >
                                <span className="font-mono">Example {wi + 1}</span>
                                {wt.patternTag && (
                                  <span
                                    className={`font-normal text-[11px] ${
                                      isSelected
                                        ? 'text-amber-100'
                                        : 'text-amber-800/80 dark:text-amber-300/80'
                                    }`}
                                  >
                                    · {wt.patternTag}
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                        <div className="inline-flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            disabled={activeExampleIdx === 0}
                            onClick={() =>
                              setActiveExampleByTopic((prev) => ({
                                ...prev,
                                [concept.id]: Math.max(0, activeExampleIdx - 1),
                              }))
                            }
                            className="inline-flex items-center gap-0.5 px-2 py-1 rounded-md border border-amber-200 dark:border-amber-500/30 bg-white dark:bg-[#14171F] text-[11px] font-medium text-amber-900 dark:text-amber-200 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                          >
                            <ChevronLeft className="w-3.5 h-3.5" />
                            Prev
                          </button>
                          <button
                            type="button"
                            disabled={activeExampleIdx >= walkthroughs.length - 1}
                            onClick={() =>
                              setActiveExampleByTopic((prev) => ({
                                ...prev,
                                [concept.id]: Math.min(walkthroughs.length - 1, activeExampleIdx + 1),
                              }))
                            }
                            className="inline-flex items-center gap-0.5 px-2 py-1 rounded-md border border-amber-200 dark:border-amber-500/30 bg-white dark:bg-[#14171F] text-[11px] font-medium text-amber-900 dark:text-amber-200 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                          >
                            Next
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    )}

                    <div className="p-5 sm:p-6 space-y-4">
                      <div>
                        <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#78716C] dark:text-[#9CA3B2] mb-1.5">
                          Question From Book
                        </div>
                        <p className="text-[15px] text-[#1C1917] dark:text-[#EAEDF3] leading-[1.75] whitespace-pre-line max-w-[74ch]">
                          <GlossaryText text={activeExample.scenario} />
                        </p>
                        <InlineQuickTips text={activeExample.scenario} className="mt-2" />
                      </div>

                      {activeExample.givenTable && (
                        <div className="overflow-x-auto rounded-xl border border-amber-200/80 dark:border-amber-500/25">
                          <table className="w-full text-left text-xs sm:text-sm">
                            <thead>
                              <tr className="bg-amber-50/70 dark:bg-[#221E15] border-b border-amber-200/70 dark:border-amber-500/20 font-mono text-[#57534E] dark:text-[#A1A7B5]">
                                {activeExample.givenTable.headers.map((h, i) => (
                                  <th key={i} className="px-3.5 py-2.5 font-semibold">
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-amber-100 dark:divide-amber-500/15 font-mono tabular-nums">
                              {activeExample.givenTable.rows.map((row, ri) => (
                                <tr key={ri} className="bg-white dark:bg-[#151821]">
                                  {row.map((cell, ci) => (
                                    <td
                                      key={ci}
                                      className="px-3.5 py-2.5 text-[#1C1917] dark:text-[#D9DEE8]"
                                    >
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}

                      <div className="space-y-2.5">
                        <div className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
                          Exact Step-by-Step Book Working
                        </div>
                        {activeExample.steps.map((st, si) => (
                          <div
                            key={si}
                            className="p-3.5 rounded-xl bg-white dark:bg-[#151821] border border-[#E6E1D6] dark:border-[#282E3D] space-y-1.5"
                          >
                            <div className="text-xs sm:text-sm font-semibold text-[#1C1917] dark:text-[#EAEDF3]">
                              {st.label}
                            </div>
                            <p className="text-sm text-[#44403C] dark:text-[#C8CDD8] leading-[1.7]">
                              <GlossaryText text={st.detail} />
                            </p>
                            {st.formulaLatex && (
                              <div className="pt-1 rounded-lg bg-[#FBF9F5] dark:bg-[#11141B] px-3 py-2 border border-[#EDE9DF] dark:border-[#242938]">
                                <MathBlock latex={st.formulaLatex} display />
                              </div>
                            )}
                          </div>
                        ))}
                      </div>

                      <div className="p-3.5 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-500/35 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                        <div className="space-y-0.5">
                          <div className="text-sm font-mono font-bold text-emerald-900 dark:text-emerald-200">
                            Sample Answer: {activeExample.finalAnswer}
                          </div>
                          {activeExample.manualFormula && (
                            <span className="block text-xs font-mono text-emerald-800 dark:text-emerald-300">
                              {activeExample.manualFormula}
                            </span>
                          )}
                        </div>
                        {matchingDrillIndices.length > 0 && (
                          <button
                            type="button"
                            onClick={() => jumpToDrill(matchingDrillIndices[0])}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors cursor-pointer shrink-0"
                          >
                            <span>
                              Practice Similar Drill{' '}
                              {matchingDrillIndices.map((i) => `#${i + 1}`).join(' / ')}
                            </span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 3. TOPIC PRACTICE QUESTIONS (MCQ + 4-5 PROGRESSIVE VERBATIM NUMERICAL DRILLS) */}
            <ConceptPracticeBox
              conceptId={concept.id}
              conceptTitle={concept.title}
              practice={concept.practice}
              walkthroughs={walkthroughs}
              activeQuestionType={activePracticeTabByTopic[concept.id]}
              onSelectQuestionType={(type) =>
                setActivePracticeTabByTopic((prev) => ({ ...prev, [concept.id]: type }))
              }
              activeDrillIndex={activeDrillByTopic[concept.id]}
              onSelectDrillIndex={(idx) =>
                setActiveDrillByTopic((prev) => ({ ...prev, [concept.id]: idx }))
              }
              onJumpToExample={jumpToExample}
            />
          </article>
        );
      })}

      {/* CHAPTER SYNTHESIS & FORMULA SUMMARY (AFTER TOPICS) */}
      <section
        id="chapter-formulas"
        className="scroll-mt-20 rounded-2xl border border-[#E6E1D6] dark:border-[#282E3D] bg-white dark:bg-[#181C25] overflow-hidden shadow-2xs"
      >
        <div className="px-6 py-4 bg-[#FBF9F5] dark:bg-[#14171F] flex flex-wrap items-center justify-between gap-2 border-b border-[#E6E1D6] dark:border-[#282E3D]">
          <button
            type="button"
            onClick={() => setShowFormulaSheet((v) => !v)}
            aria-expanded={showFormulaSheet}
            className="flex items-center gap-2 text-left cursor-pointer"
          >
            <Table2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <h3 className="text-base sm:text-lg font-bold text-[#1C1917] dark:text-[#EAEDF3]">
              Chapter Synthesis &amp; Formula Summary ({content.keyFormulas.length})
            </h3>
            {showFormulaSheet ? (
              <ChevronUp className="w-4 h-4 text-[#78716C]" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#78716C]" />
            )}
          </button>
          <span className="text-xs font-mono text-[#78716C] dark:text-[#8E95A5]">
            {showFormulaSheet ? 'Hide' : 'Expand for full-chapter review'}
          </span>
        </div>

        {showFormulaSheet && (
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {content.keyFormulas.map((f, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl bg-[#FBF9F5] dark:bg-[#13161E] border border-[#E6E1D6] dark:border-[#282E3D] space-y-2"
                >
                  <div className="text-xs font-mono font-semibold text-indigo-700 dark:text-indigo-300">
                    <MathOnlyText text={f.label} />
                  </div>
                      <div className="bg-white dark:bg-[#181C25] rounded-lg px-3 py-2 border border-[#EDE9DF] dark:border-[#242938]">
                    <MathBlock latex={f.latex} display />
                  </div>
                  <div className="text-xs text-[#57534E] dark:text-[#A1A7B5] leading-relaxed">
                    <GlossaryText text={f.note} />
                  </div>
                </div>
              ))}
            </div>

            {content.mentalModelPoints.length > 0 && (
              <div className="space-y-3 pt-2 border-t border-[#EDE9DF] dark:border-[#242938]">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#57534E] dark:text-[#A1A7B5]">
                  {content.mentalModelTitle}
                </div>
                <div className="space-y-3">
                  {content.mentalModelPoints.map((pt, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-[#FBF9F5] dark:bg-[#13161E] border border-[#E6E1D6] dark:border-[#282E3D] space-y-2"
                    >
                      <div className="text-sm font-semibold text-[#1C1917] dark:text-[#EAEDF3]">
                        <MathOnlyText text={pt.title} />
                      </div>
                      <p className="text-[14.5px] text-[#44403C] dark:text-[#C8CDD8] leading-[1.7]">
                        <GlossaryText text={pt.detail} />
                      </p>
                      {pt.formulaLatex && (
                        <div className="pt-1 rounded-lg bg-white dark:bg-[#181C25] px-3 py-2 border border-[#EDE9DF] dark:border-[#242938]">
                          <MathBlock latex={pt.formulaLatex} display />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {content.comparisonTable && (
              <div className="overflow-x-auto rounded-xl border border-[#E6E1D6] dark:border-[#282E3D]">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="bg-[#FBF9F5] dark:bg-[#14171F] border-b border-[#E6E1D6] dark:border-[#282E3D] text-[#57534E] dark:text-[#A1A7B5] font-mono text-xs">
                      {content.comparisonTable.headers.map((h, i) => (
                        <th key={i} className="px-4 py-3 font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EDE9DF] dark:divide-[#242938]">
                    {content.comparisonTable.rows.map((row, idx) => (
                      <tr key={idx}>
                        <td className="px-4 py-3 font-mono text-xs sm:text-sm font-medium text-[#1C1917] dark:text-[#EAEDF3] whitespace-nowrap">
                          {row.feature}
                        </td>
                        {row.columns.map((col, cIdx) => (
                          <td
                            key={cIdx}
                            className="px-4 py-3 text-sm text-[#44403C] dark:text-[#C8CDD8]"
                          >
                            <GlossaryText text={col} />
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
      </section>

      {/* CHAPTER CAPSTONE WORKED EXAMPLES (MULTI-TOPIC BOOK CASES) */}
      {content.examples.length > 0 && (
        <section
          id="chapter-capstones"
          className="scroll-mt-20 rounded-2xl border border-amber-300/90 dark:border-amber-500/35 bg-[#FFFDF7] dark:bg-[#191712] overflow-hidden shadow-2xs"
        >
          <div className="px-6 py-4 bg-amber-50/90 dark:bg-[#221E15] flex flex-wrap items-center justify-between gap-2 border-b border-amber-200/80 dark:border-amber-500/25">
            <button
              type="button"
              onClick={() => setShowCapstoneExamples((v) => !v)}
              aria-expanded={showCapstoneExamples}
              className="flex items-center gap-2 text-left cursor-pointer"
            >
              <BookMarked className="w-4 h-4 text-amber-800 dark:text-amber-300 shrink-0" />
              <h3 className="text-base sm:text-lg font-bold text-[#1C1917] dark:text-[#EAEDF3]">
                Chapter Capstone Worked Examples ({content.examples.length})
              </h3>
              {showCapstoneExamples ? (
                <ChevronUp className="w-4 h-4 text-amber-800 dark:text-amber-300" />
              ) : (
                <ChevronDown className="w-4 h-4 text-amber-800 dark:text-amber-300" />
              )}
            </button>
            <span className="text-xs font-mono text-amber-900 dark:text-amber-200">
              {showCapstoneExamples ? 'Hide' : 'Expand integrated book solutions'}
            </span>
          </div>

          {showCapstoneExamples && (
            <div className="p-6 space-y-6">
              {content.examples.map((ex, exIdx) => (
                <div
                  key={ex.id}
                  className="rounded-xl border border-amber-200/90 dark:border-amber-500/30 bg-white dark:bg-[#151821] overflow-hidden"
                >
                  <div className="px-5 py-3.5 bg-amber-50/60 dark:bg-[#221E15] border-b border-amber-200/70 dark:border-amber-500/20 flex flex-wrap items-center justify-between gap-2">
                    <div className="space-y-0.5">
                      <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                        Capstone Worked Example {content.examples.length > 1 ? `#${exIdx + 1}` : ''}
                      </div>
                      <h4 className="text-base font-bold text-[#1C1917] dark:text-[#EAEDF3]">
                        <MathOnlyText text={ex.title} />
                      </h4>
                    </div>
                    <span className="px-2.5 py-1 rounded-md bg-white/90 dark:bg-[#14171F] border border-amber-200 dark:border-amber-500/30 text-[11px] font-mono font-medium text-amber-900 dark:text-amber-200">
                      {ex.sourceRef}
                    </span>
                  </div>

                  <div className="p-5 space-y-4">
                    <div className="space-y-2.5">
                      <p className="text-[15px] text-[#1C1917] dark:text-[#EAEDF3] leading-[1.75] whitespace-pre-line max-w-[76ch]">
                        <GlossaryText text={ex.description} />
                      </p>
                      <InlineQuickTips text={ex.description} />
                      {ex.givenData.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {ex.givenData.map((d, di) => (
                            <span
                              key={di}
                              className="px-2.5 py-1 rounded-md bg-[#FBF9F5] dark:bg-[#14171F] border border-amber-200/80 dark:border-amber-500/25 text-xs font-mono text-[#44403C] dark:text-[#D9DEE8]"
                            >
                              <MathOnlyText text={d} />
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="space-y-2.5">
                      {ex.steps.map((st, si) => (
                        <div
                          key={si}
                          className="p-3.5 rounded-xl bg-[#FBF9F5] dark:bg-[#13161E] border border-[#E6E1D6] dark:border-[#282E3D] space-y-1.5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs sm:text-sm font-semibold text-[#1C1917] dark:text-[#EAEDF3]">
                              <MathOnlyText text={st.label} />
                            </span>
                            {st.result && (
                              <span className="px-2.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 text-xs font-mono font-bold text-emerald-800 dark:text-emerald-300">
                                = <MathOnlyText text={st.result} />
                              </span>
                            )}
                          </div>
                          <p className="text-[14.5px] text-[#44403C] dark:text-[#C8CDD8] leading-[1.7] whitespace-pre-line">
                            <GlossaryText text={st.detail} />
                          </p>
                          {st.formulaLatex && (
                            <div className="pt-1 rounded-lg bg-white dark:bg-[#11141B] px-3 py-2 border border-[#EDE9DF] dark:border-[#242938]">
                              <MathBlock latex={st.formulaLatex} display />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="p-3.5 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-500/35 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="text-sm font-mono font-bold text-emerald-900 dark:text-emerald-200">
                        Exact Book Answer: {ex.finalAnswer}
                      </div>
                      {ex.manualFormula && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-800 dark:text-emerald-300">
                          <FileText className="w-3.5 h-3.5" />
                          {ex.manualFormula}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* INTERACTIVE VISUAL EXPLORER */}
      {hasSimulator && (
        <section
          id="chapter-visualizer"
          className="scroll-mt-20 rounded-2xl border border-[#E6E1D6] dark:border-[#282E3D] bg-white dark:bg-[#181C25] overflow-hidden shadow-2xs"
        >
          <div className="px-6 py-4 bg-[#FBF9F5] dark:bg-[#14171F] flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setShowSimulator((v) => !v)}
              aria-expanded={showSimulator}
              className="flex-1 flex items-center gap-2 text-left cursor-pointer"
            >
              <Layers className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
              <span className="text-base font-semibold text-[#1C1917] dark:text-[#EAEDF3]">
                Interactive Visual Explorer
              </span>
              <span className="text-xs text-[#78716C] dark:text-[#8E95A5]">
                ({showSimulator ? 'Hide' : 'Experiment with sliders & curves'})
              </span>
            </button>
            <button
              type="button"
              onClick={() => setShowSimulator((v) => !v)}
              className="p-1 text-[#78716C] hover:text-[#1C1917] dark:hover:text-white cursor-pointer"
              aria-label="Toggle interactive simulator"
            >
              {showSimulator ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>

          {showSimulator && (
            <div className="p-5 border-t border-[#E6E1D6] dark:border-[#282E3D]">
              <Suspense
                fallback={
                  <div className="p-8 text-center text-xs font-mono text-[#78716C]">
                    Loading interactive chart…
                  </div>
                }
              >
                {content.id === 'tvm' && <TvmTimelineVisualizer />}
                {content.id === 'risk-return' && <RiskCapmSmlVisualizer />}
                {content.id === 'stocks-valuation' && <StockValuationVisualizer />}
                {content.id === 'cost-of-capital' && <WaccCapitalVisualizer />}
                {content.id === 'capital-budgeting' && <CapitalBudgetingVisualizer />}
              </Suspense>
            </div>
          )}
        </section>
      )}

      {/* BOOK END-OF-CHAPTER PRACTICE PROBLEMS */}
      <section id="chapter-eoc-workbook" className="scroll-mt-20 space-y-5 pt-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#1C1917] dark:text-[#EAEDF3] flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              Book End-of-Chapter Problems ({content.practiceProblems.length})
            </h3>
            <p className="text-sm text-[#57534E] dark:text-[#A1A7B5]">
              Every question includes <strong className="text-[#1C1917] dark:text-[#EAEDF3]">Solve</strong>,{' '}
              <strong className="text-[#1C1917] dark:text-[#EAEDF3]">Know Answer</strong>, and{' '}
              <strong className="text-[#1C1917] dark:text-[#EAEDF3]">Show Working</strong> tabs.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden xl:inline-flex items-center p-0.5 rounded-lg bg-[#EFECE4] dark:bg-[#11141B] border border-[#E6E1D6] dark:border-[#282E3D]">
              <button
                type="button"
                onClick={() => setEocLayout('single')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${
                  eocLayout === 'single'
                    ? 'bg-white dark:bg-[#232836] text-[#1C1917] dark:text-white shadow-2xs'
                    : 'text-[#57534E] dark:text-[#9CA3B2]'
                }`}
                title="Single column focused reading"
              >
                <Rows3 className="w-3.5 h-3.5" />
                <span>1-Col</span>
              </button>
              <button
                type="button"
                onClick={() => setEocLayout('grid')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${
                  eocLayout === 'grid'
                    ? 'bg-white dark:bg-[#232836] text-[#1C1917] dark:text-white shadow-2xs'
                    : 'text-[#57534E] dark:text-[#9CA3B2]'
                }`}
                title="Two column side-by-side grid"
              >
                <Columns2 className="w-3.5 h-3.5" />
                <span>2-Col</span>
              </button>
            </div>
            <button
              type="button"
              onClick={() => setShowCapstones((v) => !v)}
              className="text-xs font-medium text-[#57534E] dark:text-[#A1A7B5] hover:text-[#1C1917] dark:hover:text-white cursor-pointer px-2 py-1"
            >
              {showCapstones ? 'Collapse' : 'Show Problems'}
            </button>
          </div>
        </div>

        {showCapstones && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              {/* Difficulty filter */}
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
                      onClick={() => setDifficultyFilter(tier)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                        active
                          ? 'bg-indigo-600 border-indigo-600 text-white'
                          : 'bg-white dark:bg-[#181C25] border-[#E6E1D6] dark:border-[#282E3D] text-[#57534E] dark:text-[#A1A7B5] hover:border-indigo-300'
                      }`}
                    >
                      {tier === 'Challenge' ? 'Hard / Challenge' : tier} ({count})
                    </button>
                  );
                })}
              </div>

              {/* Completion Status filter */}
              <div className="inline-flex items-center p-0.5 rounded-lg bg-[#EFECE4] dark:bg-[#11141B] border border-[#E6E1D6] dark:border-[#282E3D] text-xs">
                {(['all', 'unsolved', 'mastered'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`px-2.5 py-1 rounded-md font-medium capitalize cursor-pointer ${
                      statusFilter === st
                        ? 'bg-white dark:bg-[#232836] text-[#1C1917] dark:text-white shadow-2xs'
                        : 'text-[#57534E] dark:text-[#9CA3B2]'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {filteredProblems.length === 0 ? (
              <div className="p-8 rounded-2xl border border-[#E6E1D6] dark:border-[#282E3D] bg-white dark:bg-[#181C25] text-center text-sm text-[#57534E] dark:text-[#A1A7B5]">
                No problems match the current filters.
              </div>
            ) : (
              <div
                className={
                  eocLayout === 'single'
                    ? 'space-y-6'
                    : 'grid grid-cols-1 xl:grid-cols-2 gap-6 items-start'
                }
              >
                {filteredProblems.map((prob) => (
                  <div
                    key={prob.id}
                    id={`prob_${prob.id}`}
                    className="scroll-mt-20 cv-auto-section"
                  >
                    <NumericalPracticeCard
                      {...prob}
                      bestScore={progress.passedTasks[prob.id]}
                      onPassScore={recordTaskPass}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      {/* PREVIOUS / NEXT CHAPTER NAVIGATION FOOTER */}
      <footer className="pt-6 border-t border-[#E6E1D6] dark:border-[#262B38] flex flex-wrap items-center justify-between gap-3">
        {prevMeta ? (
          <button
            type="button"
            onMouseEnter={() => prefetchLessonModule(prevMeta.id)}
            onFocus={() => prefetchLessonModule(prevMeta.id)}
            onClick={() => onNavigateModule(prevMeta.id)}
            className="inline-flex items-center gap-2.5 px-4 py-3 rounded-xl border border-[#E6E1D6] dark:border-[#282E3D] bg-white dark:bg-[#181C25] hover:border-indigo-300 text-left cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#78716C] shrink-0" />
            <div>
              <div className="text-[10px] font-mono uppercase text-[#78716C] dark:text-[#8E95A5]">
                Previous Chapter
              </div>
              <div className="text-xs sm:text-sm font-semibold text-[#1C1917] dark:text-[#EAEDF3]">
                {prevMeta.number}. {prevMeta.shortTitle}
              </div>
            </div>
          </button>
        ) : (
          <div />
        )}

        {nextMeta ? (
          <button
            type="button"
            onMouseEnter={() => prefetchLessonModule(nextMeta.id)}
            onFocus={() => prefetchLessonModule(nextMeta.id)}
            onClick={() => onNavigateModule(nextMeta.id)}
            className="inline-flex items-center gap-2.5 px-4 py-3 rounded-xl border border-indigo-200 dark:border-indigo-500/35 bg-indigo-50 dark:bg-indigo-500/15 hover:bg-indigo-100 dark:hover:bg-indigo-500/20 text-right cursor-pointer transition-colors ml-auto"
          >
            <div>
              <div className="text-[10px] font-mono uppercase text-indigo-700 dark:text-indigo-300">
                Next Chapter
              </div>
              <div className="text-xs sm:text-sm font-semibold text-indigo-950 dark:text-indigo-100">
                {nextMeta.number}. {nextMeta.shortTitle}
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onNavigateModule('cheat-sheet')}
            className="inline-flex items-center gap-2.5 px-4 py-3 rounded-xl border border-indigo-200 dark:border-indigo-500/35 bg-indigo-50 dark:bg-indigo-500/15 hover:bg-indigo-100 dark:hover:bg-indigo-500/20 text-right cursor-pointer transition-colors ml-auto"
          >
            <div>
              <div className="text-[10px] font-mono uppercase text-indigo-700 dark:text-indigo-300">
                Next Step
              </div>
              <div className="text-xs sm:text-sm font-semibold text-indigo-950 dark:text-indigo-100">
                8. Formula Sheet &amp; Twins
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
          </button>
        )}
      </footer>
    </div>
  );
}
