import {
  BookOpenCheck,
  Maximize2,
  Menu,
  Minimize2,
  Moon,
  Search,
  Sun,
} from 'lucide-react';
import { MODULES_META } from '../data/navigation';
import { getModuleAccent } from '../data/themeAccents';
import { useTheme } from '../hooks/useTheme';
import type { ModuleId } from '../types';

interface TopBarProps {
  activeModule: ModuleId;
  focusMode: boolean;
  onToggleFocusMode: () => void;
  onOpenMobileMenu: () => void;
  onOpenSearch: () => void;
  onOpenFormulaLab: () => void;
}

export function TopBar({
  activeModule,
  focusMode,
  onToggleFocusMode,
  onOpenMobileMenu,
  onOpenSearch,
  onOpenFormulaLab,
}: TopBarProps) {
  const { theme, toggleTheme } = useTheme();
  const current = MODULES_META.find((m) => m.id === activeModule);
  const accent = getModuleAccent(activeModule);

  return (
    <header className="h-14 sticky top-0 z-30 bg-white/85 dark:bg-[#0E111A]/85 backdrop-blur-md border-b border-slate-200/80 dark:border-zinc-800/80 pt-[env(safe-area-inset-top)] px-3.5 sm:px-6 flex items-center justify-between gap-3 relative">
      <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-emerald-500 via-sky-500 via-indigo-500 via-amber-500 to-rose-500" />
      <div className="flex items-center gap-2.5 min-w-0 flex-1">
        {!focusMode && (
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="lg:hidden min-w-[36px] min-h-[36px] p-2 rounded-lg text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-zinc-800/70 flex items-center justify-center shrink-0 cursor-pointer"
            aria-label="Open navigation menu"
          >
            <Menu className="w-4 h-4" />
          </button>
        )}

        <div className="min-w-0 flex items-center gap-2 text-sm">
          <span className={`w-2 h-2 rounded-full ${accent.dot} shrink-0`} />
          <span className="font-mono text-xs text-slate-400 dark:text-zinc-500 hidden sm:inline shrink-0">
            AF2004
          </span>
          <span className="text-slate-300 dark:text-zinc-700 hidden sm:inline shrink-0">
            /
          </span>
          <h1 className="font-semibold text-slate-900 dark:text-zinc-100 truncate">
            <span className="sm:hidden">{current?.shortTitle}</span>
            <span className="hidden sm:inline">{current?.title}</span>
          </h1>
          {current?.whiteboardRef && (
            <span className={`hidden md:inline text-xs font-mono font-medium ${accent.badgeText} shrink-0`}>
              · {current.whiteboardRef}
            </span>
          )}
          <span
            className="inline-flex items-center px-2 py-0.5 rounded-md bg-gradient-to-r from-emerald-500/15 via-teal-500/15 to-sky-500/15 border border-emerald-400/40 dark:border-emerald-400/35 text-[10px] sm:text-[11px] font-mono font-semibold text-emerald-700 dark:text-emerald-300 shrink-0"
            title="All syllabus chapters, formulas, examples, and problems are taken directly from Brigham & Houston 15e (Fundamentals of Financial Management, 15th Edition)"
          >
            <span className="lg:hidden">15e Source</span>
            <span className="hidden lg:inline">Taken from Brigham &amp; Houston 15e</span>
          </span>
        </div>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={onOpenSearch}
          className="h-8 inline-flex items-center justify-center gap-2 px-2.5 rounded-lg bg-white dark:bg-zinc-900/80 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-slate-200 dark:border-zinc-800 text-xs text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-100 transition-colors cursor-pointer"
          title="Search formulas & chapters (Ctrl+K)"
          aria-label="Search syllabus"
        >
          <Search className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Search</span>
          <kbd className="hidden sm:inline text-[10px] font-mono px-1 rounded bg-slate-50 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700">
            ⌘K
          </kbd>
        </button>

        <button
          type="button"
          onClick={onOpenFormulaLab}
          className="h-8 inline-flex items-center justify-center gap-1.5 px-2.5 rounded-lg bg-indigo-50 dark:bg-indigo-500/15 hover:bg-indigo-100 dark:hover:bg-indigo-500/25 border border-indigo-200 dark:border-indigo-500/35 text-xs font-medium text-indigo-700 dark:text-indigo-200 transition-colors cursor-pointer"
          title="Open Complete 5-Chapter Formula Sheet (Formula Lab)"
          aria-label="Open Formula Lab"
        >
          <BookOpenCheck className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
          <span className="hidden sm:inline">Formula Lab</span>
        </button>

        <button
          type="button"
          onClick={onToggleFocusMode}
          className={`hidden lg:inline-flex h-8 items-center justify-center gap-1.5 px-2.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
            focusMode
              ? 'bg-slate-900 dark:bg-zinc-100 text-white dark:text-zinc-900 border-slate-900 dark:border-zinc-100'
              : 'bg-white dark:bg-zinc-900/80 hover:bg-slate-100 dark:hover:bg-zinc-800 border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-300'
          }`}
          title={focusMode ? 'Show sidebar navigation' : 'Hide sidebar for distraction-free focus'}
          aria-label="Toggle focus reading mode"
        >
          {focusMode ? (
            <>
              <Minimize2 className="w-3.5 h-3.5" />
              <span>Exit Focus</span>
            </>
          ) : (
            <>
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Focus</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          className="h-8 w-8 inline-flex items-center justify-center rounded-lg bg-white dark:bg-zinc-900/80 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-300 transition-colors cursor-pointer"
          title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          aria-label="Toggle color theme"
        >
          {theme === 'light' ? (
            <Moon className="w-3.5 h-3.5" />
          ) : (
            <Sun className="w-3.5 h-3.5 text-amber-400" />
          )}
        </button>
      </div>
    </header>
  );
}
