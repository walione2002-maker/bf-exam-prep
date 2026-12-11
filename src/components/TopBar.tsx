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

  return (
    <header className="h-14 sticky top-0 z-30 bg-[#FAFAFA]/90 dark:bg-[#09090B]/90 backdrop-blur-md border-b border-slate-200/80 dark:border-zinc-800/80 pt-[env(safe-area-inset-top)] px-3.5 sm:px-6 flex items-center justify-between gap-3">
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
          <span className="font-mono text-xs text-slate-400 dark:text-zinc-500 hidden sm:inline shrink-0">
            AF2004
          </span>
          <span className="text-slate-300 dark:text-zinc-700 hidden sm:inline shrink-0">
            /
          </span>
          <h1 className="font-medium text-slate-900 dark:text-zinc-100 truncate">
            <span className="sm:hidden">{current?.shortTitle}</span>
            <span className="hidden sm:inline">{current?.title}</span>
          </h1>
          {current?.whiteboardRef && (
            <span className="hidden md:inline text-xs font-mono text-slate-400 dark:text-zinc-500 shrink-0">
              · {current.whiteboardRef}
            </span>
          )}
          <span
            className="inline-flex items-center px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 text-[10px] sm:text-[11px] font-mono font-semibold text-emerald-700 dark:text-emerald-300 shrink-0"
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
          className="h-8 inline-flex items-center justify-center gap-1.5 px-2.5 rounded-lg bg-white dark:bg-zinc-900/80 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-slate-200 dark:border-zinc-800 text-xs font-medium text-slate-700 dark:text-zinc-200 transition-colors cursor-pointer"
          title="Open Complete 5-Chapter Formula Sheet (Formula Lab)"
          aria-label="Open Formula Lab"
        >
          <BookOpenCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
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
