import { useEffect, useSyncExternalStore } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Landmark,
  X,
} from 'lucide-react';
import { prefetchLessonModule } from '../data/lessonsRegistry';
import { MODULES_META } from '../data/navigation';
import {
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
  onSelectModule: (id: ModuleId) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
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
  onSelectModule,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const { progress, completedLessonSet, readinessPercent } = useProgress();
  const syncStatus = useSyncExternalStore(subscribeSyncStatus, getSyncStatus);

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

                return (
                  <button
                    key={mod.id}
                    type="button"
                    onMouseEnter={() => prefetchLessonModule(mod.id)}
                    onFocus={() => prefetchLessonModule(mod.id)}
                    onClick={() => {
                      onSelectModule(mod.id);
                      if (isMobile) onCloseMobile();
                    }}
                    title={
                      collapsed && !isMobile
                        ? `${mod.number}. ${mod.title}`
                        : undefined
                    }
                    className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left transition-colors cursor-pointer ${
                      active
                        ? accent.sidebarActive
                        : 'text-[#57534E] dark:text-[#A1A7B5] hover:text-[#1C1917] dark:hover:text-[#EAEDF3] hover:bg-[#EFECE4]/70 dark:hover:bg-[#1D222E]'
                    }`}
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
