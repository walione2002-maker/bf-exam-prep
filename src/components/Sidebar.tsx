import { useEffect, useState, useSyncExternalStore } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Compass,
  Landmark,
  Layers,
  Sigma,
  X,
} from 'lucide-react';
import { prefetchLessonModule } from '../data/lessonsRegistry';
import { MODULES_META } from '../data/navigation';
import {
  LESSON_MANIFEST,
  TOTAL_MOCK_EXAMS,
  TOTAL_QUIZ_QUESTIONS,
  TOTAL_TRAPS,
} from '../data/syllabusManifest';
import { getModuleAccent } from '../data/themeAccents';
import { useProgress } from '../hooks/useProgress';
import { getSyncStatus, subscribeSyncStatus } from '../utils/ipSync';
import type { ModuleId, ModuleMeta, ModuleTier } from '../types';

interface SidebarProps {
  activeModule: ModuleId;
  activeSectionId?: string;
  onSelectModule: (id: ModuleId, sectionId?: string) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

function formatSidebarTopicTitle(title: string): string {
  return title
    .replace(
      /\s*\((?:[^()]*\b(?:Sec\.?|Eq\.?|Table|Appendix|App\.?)\b[^()]*)\)\s*$/i,
      ''
    )
    .trim();
}

const TIER_GROUPS: { tier: ModuleTier; label: string }[] = [
  { tier: 'overview', label: 'Start & Study Map' },
  { tier: 'core', label: '15e Exam Chapters (5, 8–11)' },
  { tier: 'practice', label: 'Exam Mastery Tools' },
];

function isModuleDone(
  mod: ModuleMeta,
  completedLessonSet: Set<string>,
  progress: ReturnType<typeof useProgress>['progress']
): boolean {
  if (mod.tier === 'core' || mod.tier === 'bridge') {
    return completedLessonSet.has(mod.id);
  }
  if (mod.id === 'trap-hunter') {
    return progress.solvedTraps.length >= TOTAL_TRAPS;
  }
  if (mod.id === 'mock-finals') {
    return Object.keys(progress.passedMocks).length >= TOTAL_MOCK_EXAMS;
  }
  if (mod.id === 'concept-quiz') {
    return progress.quizCorrectIds.length >= Math.ceil(TOTAL_QUIZ_QUESTIONS * 0.7);
  }
  return false;
}

export function Sidebar({
  activeModule,
  activeSectionId,
  onSelectModule,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const { progress, completedLessonSet, solvedConceptCheckSet, readinessPercent } =
    useProgress();
  const syncStatus = useSyncExternalStore(subscribeSyncStatus, getSyncStatus);
  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>(
    () => (LESSON_MANIFEST[activeModule] ? { [activeModule]: true } : {})
  );
  const [prevActiveModule, setPrevActiveModule] = useState<ModuleId>(activeModule);

  if (activeModule !== prevActiveModule) {
    setPrevActiveModule(activeModule);
    if (LESSON_MANIFEST[activeModule] && !expandedChapters[activeModule]) {
      setExpandedChapters((prev) => ({ ...prev, [activeModule]: true }));
    }
  }

  const toggleChapterExpanded = (id: ModuleId) => {
    setExpandedChapters((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const renderContent = (isMobile: boolean) => (
    <div
      className={`flex flex-col h-full bg-[#FCFBF8] dark:bg-[#151821] border-r border-[#E6E1D6] dark:border-[#262B38] select-none ${
        isMobile
          ? 'pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]'
          : ''
      }`}
    >
      {/* Brand Header */}
      <div className="h-14 px-4 flex items-center justify-between border-b border-[#E6E1D6] dark:border-[#262B38] shrink-0">
        {(!collapsed || isMobile) && (
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded-lg bg-indigo-600 dark:bg-indigo-500 flex items-center justify-center shrink-0">
              <Landmark className="w-3.5 h-3.5 text-white" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-semibold text-[#1C1917] dark:text-[#EAEDF3] tracking-tight truncate">
                Business Finance
              </div>
              <div className="text-[10.5px] text-[#78716C] dark:text-[#8E95A5] truncate">
                Brigham &amp; Houston 15e
              </div>
            </div>
          </div>
        )}

        {isMobile ? (
          <button
            type="button"
            onClick={onCloseMobile}
            className="p-1.5 rounded-md text-[#57534E] dark:text-[#A1A7B5] hover:text-[#1C1917] dark:hover:text-white cursor-pointer"
            aria-label="Close navigation"
          >
            <X className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onToggleCollapse}
            className="p-1.5 rounded-md text-[#78716C] dark:text-[#8E95A5] hover:text-[#1C1917] dark:hover:text-white hover:bg-[#EFECE4] dark:hover:bg-[#1F2430] ml-auto cursor-pointer"
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
          </button>
        )}
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 overflow-y-auto overscroll-contain px-2.5 py-4 space-y-5">
        {TIER_GROUPS.map((group) => {
          const items = MODULES_META.filter((m) => m.tier === group.tier);
          return (
            <div key={group.tier} className="space-y-0.5">
              {(!collapsed || isMobile) && (
                <div className="px-2.5 pb-1.5 text-[11px] font-medium uppercase tracking-wider text-[#78716C] dark:text-[#7D8596]">
                  {group.label}
                </div>
              )}
              {items.map((mod) => {
                const active = activeModule === mod.id;
                const done = isModuleDone(mod, completedLessonSet, progress);
                const accent = getModuleAccent(mod.id);
                const manifest = LESSON_MANIFEST[mod.id];
                const hasTopics = Boolean(manifest && manifest.concepts.length > 0);
                const isExpanded = Boolean(expandedChapters[mod.id]);
                const showDropdown = hasTopics && isExpanded && (!collapsed || isMobile);

                return (
                  <div key={mod.id} className="space-y-0.5">
                    <div
                      className={`w-full flex items-center rounded-lg transition-colors ${
                        active
                          ? accent.sidebarActive
                          : 'text-[#57534E] dark:text-[#A1A7B5] hover:text-[#1C1917] dark:hover:text-[#EAEDF3] hover:bg-[#EFECE4]/70 dark:hover:bg-[#1D222E]'
                      }`}
                    >
                      <button
                        type="button"
                        onMouseEnter={() => prefetchLessonModule(mod.id)}
                        onFocus={() => prefetchLessonModule(mod.id)}
                        onClick={() => {
                          if (hasTopics) {
                            if (active) {
                              toggleChapterExpanded(mod.id);
                              return;
                            }
                            setExpandedChapters((prev) => ({
                              ...prev,
                              [mod.id]: true,
                            }));
                          }
                          onSelectModule(mod.id);
                          if (isMobile) onCloseMobile();
                        }}
                        title={
                          collapsed && !isMobile
                            ? `${mod.number}. ${mod.title}`
                            : undefined
                        }
                        className="flex-1 min-w-0 flex items-center gap-2.5 px-2.5 py-2 text-left cursor-pointer"
                      >
                        <span
                          className={`w-5 h-5 rounded-md text-[11px] font-mono font-semibold flex items-center justify-center shrink-0 transition-colors ${
                            active ? accent.sidebarNumActive : accent.sidebarNumIdle
                          }`}
                        >
                          {mod.number}
                        </span>

                        {(!collapsed || isMobile) && (
                          <>
                            <div className="min-w-0 flex-1">
                              <div className="text-[13px] truncate">{mod.shortTitle}</div>
                            </div>

                            {done && (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                            )}
                          </>
                        )}
                      </button>

                      {hasTopics && (!collapsed || isMobile) && (
                        <button
                          type="button"
                          onMouseEnter={() => prefetchLessonModule(mod.id)}
                          onFocus={() => prefetchLessonModule(mod.id)}
                          onClick={() => toggleChapterExpanded(mod.id)}
                          aria-expanded={isExpanded}
                          aria-label={
                            isExpanded
                              ? `Collapse ${mod.shortTitle} topics`
                              : `Expand ${mod.shortTitle} topics`
                          }
                          title={isExpanded ? 'Hide topics' : 'Show topics'}
                          className="p-1.5 mr-1 rounded-md text-[#78716C] dark:text-[#8E95A5] hover:text-[#1C1917] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 shrink-0 cursor-pointer transition-colors"
                        >
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform duration-150 ${
                              isExpanded ? 'rotate-0' : '-rotate-90'
                            }`}
                          />
                        </button>
                      )}
                    </div>

                    {showDropdown && manifest && (
                      <div
                        role="region"
                        aria-label={`${mod.shortTitle} topics`}
                        className="ml-4 pl-2.5 border-l border-[#E6E1D6] dark:border-[#262B38] py-1 space-y-0.5"
                      >
                        {manifest.concepts.map((concept) => {
                          const topicActive = active && activeSectionId === concept.id;
                          const topicDone =
                            solvedConceptCheckSet.has(concept.mcqId) &&
                            concept.numericalIds.every((id) =>
                              solvedConceptCheckSet.has(id)
                            );
                          const displayTitle = formatSidebarTopicTitle(concept.title);

                          return (
                            <button
                              key={concept.id}
                              type="button"
                              onMouseEnter={() => prefetchLessonModule(mod.id)}
                              onClick={() => {
                                onSelectModule(mod.id, concept.id);
                                if (isMobile) onCloseMobile();
                              }}
                              title={`${concept.number}. ${concept.title}`}
                              className={`w-full flex items-start gap-2 px-2 py-1.5 rounded-md text-left transition-colors cursor-pointer ${
                                topicActive
                                  ? 'bg-indigo-100/90 dark:bg-indigo-500/20 text-indigo-900 dark:text-indigo-200 font-semibold'
                                  : 'text-[#57534E] dark:text-[#9CA3B2] hover:text-[#1C1917] dark:hover:text-[#EAEDF3] hover:bg-[#EFECE4]/70 dark:hover:bg-[#1D222E]'
                              }`}
                            >
                              <span
                                className={`font-mono text-[10px] font-bold leading-[1.45] shrink-0 ${
                                  topicActive
                                    ? 'text-indigo-700 dark:text-indigo-300'
                                    : 'text-[#78716C] dark:text-[#7D8596]'
                                }`}
                              >
                                {concept.number}
                              </span>
                              <span className="text-[11.5px] leading-[1.35] line-clamp-2 flex-1 min-w-0">
                                {displayTitle}
                              </span>
                              {topicDone && (
                                <CheckCircle2 className="w-3 h-3 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                              )}
                            </button>
                          );
                        })}

                        <div className="mt-1 pt-1.5 border-t border-[#ECE8DF] dark:border-[#232836] flex flex-wrap gap-1 px-0.5">
                          <button
                            type="button"
                            onClick={() => {
                              onSelectModule(mod.id, 'chapter-start-guide');
                              if (isMobile) onCloseMobile();
                            }}
                            className={`inline-flex items-center gap-1 px-1.5 py-1 rounded text-[10.5px] font-medium transition-colors cursor-pointer ${
                              active && activeSectionId === 'chapter-start-guide'
                                ? 'bg-amber-100 dark:bg-amber-500/20 text-amber-900 dark:text-amber-200 font-semibold'
                                : 'text-[#78716C] dark:text-[#8E95A5] hover:text-[#1C1917] dark:hover:text-white hover:bg-[#EFECE4]/70 dark:hover:bg-[#1D222E]'
                            }`}
                          >
                            <Compass className="w-2.5 h-2.5" />
                            <span>Intro</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              onSelectModule(mod.id, 'chapter-formulas');
                              if (isMobile) onCloseMobile();
                            }}
                            className={`inline-flex items-center gap-1 px-1.5 py-1 rounded text-[10.5px] font-medium transition-colors cursor-pointer ${
                              active && activeSectionId === 'chapter-formulas'
                                ? 'bg-indigo-100 dark:bg-indigo-500/20 text-indigo-900 dark:text-indigo-200 font-semibold'
                                : 'text-[#78716C] dark:text-[#8E95A5] hover:text-[#1C1917] dark:hover:text-white hover:bg-[#EFECE4]/70 dark:hover:bg-[#1D222E]'
                            }`}
                          >
                            <Sigma className="w-2.5 h-2.5" />
                            <span>Formulas</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              onSelectModule(mod.id, 'chapter-eoc-workbook');
                              if (isMobile) onCloseMobile();
                            }}
                            className={`inline-flex items-center gap-1 px-1.5 py-1 rounded text-[10.5px] font-medium transition-colors cursor-pointer ${
                              active && activeSectionId === 'chapter-eoc-workbook'
                                ? 'bg-indigo-100 dark:bg-indigo-500/20 text-indigo-900 dark:text-indigo-200 font-semibold'
                                : 'text-[#78716C] dark:text-[#8E95A5] hover:text-[#1C1917] dark:hover:text-white hover:bg-[#EFECE4]/70 dark:hover:bg-[#1D222E]'
                            }`}
                          >
                            <BookOpen className="w-2.5 h-2.5" />
                            <span>Problems ({manifest.practiceProblemIds.length})</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              onSelectModule(mod.id, 'chapter-visualizer');
                              if (isMobile) onCloseMobile();
                            }}
                            className={`inline-flex items-center gap-1 px-1.5 py-1 rounded text-[10.5px] font-medium transition-colors cursor-pointer ${
                              active && activeSectionId === 'chapter-visualizer'
                                ? 'bg-indigo-100 dark:bg-indigo-500/20 text-indigo-900 dark:text-indigo-200 font-semibold'
                                : 'text-[#78716C] dark:text-[#8E95A5] hover:text-[#1C1917] dark:hover:text-white hover:bg-[#EFECE4]/70 dark:hover:bg-[#1D222E]'
                            }`}
                          >
                            <Layers className="w-2.5 h-2.5" />
                            <span>Lab</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          );
        })}
      </nav>

      {/* Calm Footer Readiness Bar */}
      {(!collapsed || isMobile) && (
        <div className="p-3.5 border-t border-[#E6E1D6] dark:border-[#262B38] space-y-2 shrink-0">
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-[#57534E] dark:text-[#A1A7B5]">Study Progress</span>
            <span className="font-mono font-semibold text-[#1C1917] dark:text-[#EAEDF3] tabular-nums">
              {readinessPercent}%
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-[#E6E1D6] dark:bg-[#232836] overflow-hidden">
            <div
              className="h-full rounded-full bg-indigo-600 dark:bg-indigo-400 transition-all duration-500"
              style={{ width: `${readinessPercent}%` }}
            />
          </div>
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#78716C] dark:text-[#7D8596] pt-0.5">
            <Cloud
              className={`w-3 h-3 shrink-0 ${
                syncStatus === 'synced'
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : syncStatus === 'saving' || syncStatus === 'loading'
                    ? 'text-indigo-500 animate-pulse'
                    : 'text-[#78716C]'
              }`}
            />
            <span className="truncate">
              {syncStatus === 'saving'
                ? 'Saving progress…'
                : syncStatus === 'loading'
                  ? 'Syncing…'
                  : syncStatus === 'synced'
                    ? 'Auto-saved'
                    : 'Saved locally'}
            </span>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <>
      <aside
        className={`hidden lg:block shrink-0 h-dvh sticky top-0 transition-all duration-200 ${
          collapsed ? 'w-[60px]' : 'w-[260px]'
        }`}
      >
        {renderContent(false)}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40 dark:bg-black/75 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 w-[270px] max-w-[85vw] h-dvh shadow-2xl">
            {renderContent(true)}
          </div>
        </div>
      )}
    </>
  );
}
