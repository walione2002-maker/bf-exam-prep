import { useEffect } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Landmark,
  X,
} from 'lucide-react';
import { MODULES_META } from '../data/navigation';
import {
  TOTAL_MOCK_EXAMS,
  TOTAL_TRAPS,
  useProgress,
} from '../hooks/useProgress';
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
  { tier: 'overview', label: 'Start' },
  { tier: 'core', label: '15e Final Syllabus (5 Chs)' },
  { tier: 'bridge', label: '15e Ch 3–4 & 12-7 Bridge' },
  { tier: 'practice', label: 'Practice & Revision' },
];

function isModuleDone(
  mod: ModuleMeta,
  progress: ReturnType<typeof useProgress>['progress']
): boolean {
  if (mod.tier === 'core' || mod.tier === 'bridge') {
    return progress.completedLessons.includes(mod.id);
  }
  if (mod.id === 'trap-hunter') {
    return progress.solvedTraps.length >= TOTAL_TRAPS;
  }
  if (mod.id === 'mock-finals') {
    return Object.keys(progress.passedMocks).length >= TOTAL_MOCK_EXAMS;
  }
  if (mod.id === 'concept-quiz') {
    return progress.quizCorrectIds.length >= 25;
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
  const { progress, readinessPercent } = useProgress();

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
      className={`flex flex-col h-full bg-white dark:bg-[#0B0B0E] border-r border-slate-200/80 dark:border-zinc-800/80 select-none ${
        isMobile
          ? 'pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]'
          : ''
      }`}
    >
      {/* Brand Header */}
      <div className="h-14 px-3.5 flex items-center justify-between border-b border-slate-200/80 dark:border-zinc-800/80 shrink-0">
        {(!collapsed || isMobile) && (
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded-md bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 flex items-center justify-center shrink-0">
              <Landmark className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-semibold text-slate-900 dark:text-zinc-100 tracking-tight truncate">
                Business Finance
              </div>
              <div className="text-[10px] font-mono text-slate-400 dark:text-zinc-500 truncate">
                AF2004 · 15e Manual Final
              </div>
            </div>
          </div>
        )}

        {isMobile ? (
          <button
            type="button"
            onClick={onCloseMobile}
            className="p-1.5 rounded-md text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
            aria-label="Close navigation"
          >
            <X className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onToggleCollapse}
            className="p-1.5 rounded-md text-slate-400 dark:text-zinc-500 hover:text-slate-900 dark:hover:text-zinc-100 hover:bg-slate-100 dark:hover:bg-zinc-900 ml-auto cursor-pointer"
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
                <div className="px-2.5 pb-1.5 text-[11px] font-medium text-slate-400 dark:text-zinc-500">
                  {group.label}
                </div>
              )}
              {items.map((mod) => {
                const active = activeModule === mod.id;
                const done = isModuleDone(mod, progress);

                return (
                  <button
                    key={mod.id}
                    type="button"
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
                        ? 'bg-slate-100 dark:bg-zinc-900 text-slate-900 dark:text-white font-medium'
                        : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-100 hover:bg-slate-50 dark:hover:bg-zinc-900/50'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded text-[11px] font-mono flex items-center justify-center shrink-0 ${
                        active
                          ? 'text-emerald-600 dark:text-emerald-400 font-bold'
                          : 'text-slate-400 dark:text-zinc-500'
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
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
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
        <div className="p-3.5 border-t border-slate-200/80 dark:border-zinc-800/80 space-y-2 shrink-0">
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-slate-500 dark:text-zinc-400">Overall Readiness</span>
            <span className="font-mono font-semibold text-slate-900 dark:text-zinc-200 tabular-nums">
              {readinessPercent}%
            </span>
          </div>
          <div className="h-1 w-full rounded-full bg-slate-200 dark:bg-zinc-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-500"
              style={{ width: `${readinessPercent}%` }}
            />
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
