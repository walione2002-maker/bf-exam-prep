import { useEffect } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Landmark,
  Sparkles,
  X,
} from 'lucide-react';
import { MODULES_META } from '../data/navigation';
import {
  TOTAL_MOCK_EXAMS,
  TOTAL_QUIZ_QUESTIONS,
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

const TIER_GROUPS: { tier: ModuleTier; label: string; accent: string }[] = [
  {
    tier: 'overview',
    label: 'OVERVIEW',
    accent: 'text-slate-500 dark:text-zinc-400',
  },
  {
    tier: 'core',
    label: 'FINAL SYLLABUS CORE (5 CHAPTERS)',
    accent: 'text-emerald-700 dark:text-emerald-400',
  },
  {
    tier: 'bridge',
    label: '16E TAX & FCF BRIDGE',
    accent: 'text-cyan-700 dark:text-cyan-400',
  },
  {
    tier: 'practice',
    label: '3-HOUR EXAM ARSENAL',
    accent: 'text-amber-700 dark:text-amber-400',
  },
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
      className={`flex flex-col h-full bg-white dark:bg-[#0B0B0E] border-r border-slate-200 dark:border-[#27272A] select-none ${
        isMobile
          ? 'pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]'
          : ''
      }`}
    >
      {/* Brand Header */}
      <div className="h-14 px-3.5 flex items-center justify-between border-b border-slate-200 dark:border-[#27272A] shrink-0">
        {(!collapsed || isMobile) && (
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-500/20 border border-emerald-200 dark:border-emerald-500/40 flex items-center justify-center shrink-0">
              <Landmark className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-bold text-slate-900 dark:text-[#F4F4F5] tracking-tight truncate">
                AF2004 Business Finance
              </div>
              <div className="text-[10px] font-mono text-slate-500 dark:text-zinc-400 truncate">
                FAST-NUCES · 3-Hr Final Prep
              </div>
            </div>
          </div>
        )}

        {isMobile ? (
          <button
            type="button"
            onClick={onCloseMobile}
            className="p-1.5 rounded-md text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-[#F4F4F5] hover:bg-slate-100 dark:hover:bg-zinc-800 cursor-pointer"
            aria-label="Close navigation"
          >
            <X className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onToggleCollapse}
            className="p-1.5 rounded-md text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-[#F4F4F5] hover:bg-slate-100 dark:hover:bg-zinc-800/80 ml-auto cursor-pointer"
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

      {/* Readiness Meter */}
      {(!collapsed || isMobile) && (
        <div className="p-3 border-b border-slate-200 dark:border-[#27272A] shrink-0">
          <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-[#111114] border border-slate-200 dark:border-[#27272A]">
            <div className="flex items-center justify-between text-[11px] mb-1.5">
              <span className="font-medium text-slate-700 dark:text-zinc-300 flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                Exam Readiness
              </span>
              <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                {readinessPercent}%
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-zinc-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 transition-all duration-500"
                style={{ width: `${readinessPercent}%` }}
              />
            </div>
            <div className="mt-1.5 flex items-center justify-between text-[10px] font-mono text-slate-500 dark:text-zinc-400 tabular-nums">
              <span>
                Traps: {progress.solvedTraps.length}/{TOTAL_TRAPS}
              </span>
              <span>
                Mocks: {Object.keys(progress.passedMocks).length}/{TOTAL_MOCK_EXAMS}
              </span>
              <span>
                Quiz: {progress.quizCorrectIds.length}/{TOTAL_QUIZ_QUESTIONS}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Quadrants */}
      <nav className="flex-1 overflow-y-auto overscroll-contain px-2 py-3 space-y-4">
        {TIER_GROUPS.map((group) => {
          const items = MODULES_META.filter((m) => m.tier === group.tier);
          return (
            <div key={group.tier} className="space-y-1">
              {(!collapsed || isMobile) && (
                <div
                  className={`px-2.5 pb-1 text-[10px] font-bold tracking-wider uppercase ${group.accent}`}
                >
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
                        ? 'bg-slate-100 dark:bg-[#18181D] text-slate-900 dark:text-[#F4F4F5] border border-slate-300 dark:border-zinc-700 shadow-xs'
                        : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-[#F4F4F5] hover:bg-slate-50 dark:hover:bg-[#111114] border border-transparent'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-md text-[11px] font-mono font-bold flex items-center justify-center shrink-0 ${
                        active
                          ? mod.tier === 'core'
                            ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-500/40'
                            : mod.tier === 'bridge'
                              ? 'bg-cyan-100 dark:bg-cyan-500/20 text-cyan-800 dark:text-cyan-300 border border-cyan-300 dark:border-cyan-500/40'
                              : mod.tier === 'practice'
                                ? 'bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-500/40'
                                : 'bg-violet-100 dark:bg-violet-500/20 text-violet-800 dark:text-violet-300 border border-violet-300 dark:border-violet-500/40'
                          : 'bg-slate-100 dark:bg-[#141418] text-slate-600 dark:text-zinc-400 border border-slate-200 dark:border-[#27272A]'
                      }`}
                    >
                      {mod.number}
                    </span>

                    {(!collapsed || isMobile) && (
                      <>
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-medium truncate">
                            {mod.shortTitle}
                          </div>
                          <div className="text-[10px] text-slate-500 dark:text-zinc-500 truncate">
                            {mod.whiteboardRef
                              ? `${mod.whiteboardRef} · ${mod.chapterRef}`
                              : mod.chapterRef}
                          </div>
                        </div>

                        {done ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        ) : mod.weightLabel ? (
                          <span
                            className={`text-[9px] font-mono font-semibold px-1.5 py-0.5 rounded shrink-0 ${
                              mod.tier === 'core'
                                ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                                : mod.tier === 'bridge'
                                  ? 'bg-cyan-50 dark:bg-cyan-500/10 text-cyan-700 dark:text-cyan-300'
                                  : 'bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-300'
                            }`}
                          >
                            {mod.weightLabel}
                          </span>
                        ) : null}
                      </>
                    )}
                  </button>
                );
              })}
            </div>
          );
        })}
      </nav>

      {/* Footer Info */}
      {(!collapsed || isMobile) && (
        <div className="p-3 border-t border-slate-200 dark:border-[#27272A] text-[11px] text-slate-500 dark:text-zinc-500 flex items-center justify-between shrink-0">
          <span>Brigham &amp; Ehrhardt 16e</span>
          <span className="font-mono text-[10px]">BSFT · 3h Final</span>
        </div>
      )}
    </div>
  );

  return (
    <>
      <aside
        className={`hidden lg:block shrink-0 h-dvh sticky top-0 transition-all duration-200 ${
          collapsed ? 'w-[68px]' : 'w-[288px]'
        }`}
      >
        {renderContent(false)}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/50 dark:bg-black/75 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 w-[290px] max-w-[85vw] h-dvh shadow-2xl">
            {renderContent(true)}
          </div>
        </div>
      )}
    </>
  );
}
