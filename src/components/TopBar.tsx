import { Calculator, Clock, Menu, Moon, Search, Sun } from 'lucide-react';
import { MODULES_META } from '../data/navigation';
import { useTheme } from '../hooks/useTheme';
import type { ModuleId } from '../types';

interface TopBarProps {
  activeModule: ModuleId;
  onOpenMobileMenu: () => void;
  onOpenSearch: () => void;
  onOpenCalculator: () => void;
}

export function TopBar({
  activeModule,
  onOpenMobileMenu,
  onOpenSearch,
  onOpenCalculator,
}: TopBarProps) {
  const { theme, toggleTheme } = useTheme();
  const current = MODULES_META.find((m) => m.id === activeModule);

  return (
    <header className="min-h-14 sticky top-0 z-30 bg-white/95 dark:bg-[#09090B]/95 backdrop-blur-md border-b border-slate-200 dark:border-[#27272A] pt-[env(safe-area-inset-top)] px-3 sm:px-4 lg:px-6 flex items-center justify-between gap-2 sm:gap-3">
      <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1 py-2">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="lg:hidden min-w-[40px] min-h-[40px] p-2 rounded-lg bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-[#27272A] text-slate-700 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white flex items-center justify-center shrink-0 cursor-pointer"
          aria-label="Open navigation menu"
        >
          <Menu className="w-4 h-4" />
        </button>

        <div className="min-w-0 flex items-center gap-2">
          <span className="text-xs font-mono text-slate-400 dark:text-zinc-500 hidden sm:inline shrink-0">
            Module {current?.number}
          </span>
          <span className="text-slate-300 dark:text-zinc-700 hidden sm:inline shrink-0">
            /
          </span>
          <h1 className="text-sm font-semibold text-slate-900 dark:text-[#F4F4F5] truncate">
            <span className="sm:hidden">{current?.shortTitle}</span>
            <span className="hidden sm:inline">{current?.title}</span>
          </h1>
          {current?.chapterRef && (
            <span className="hidden md:inline-flex text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-100 dark:bg-zinc-900 text-slate-600 dark:text-zinc-400 shrink-0">
              {current.whiteboardRef
                ? `${current.whiteboardRef} · ${current.chapterRef}`
                : current.chapterRef}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 py-2">
        <button
          type="button"
          onClick={onOpenSearch}
          className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center gap-2 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200/70 dark:bg-zinc-900/90 dark:hover:bg-zinc-800 border border-slate-200 dark:border-[#27272A] text-xs text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200 transition-colors cursor-pointer"
          title="Search formulas, chapters & traps (Ctrl+K)"
          aria-label="Search syllabus"
        >
          <Search className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
          <span className="hidden md:inline">Search</span>
          <kbd className="hidden sm:inline text-[10px] font-mono px-1 rounded bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 text-slate-500 dark:text-zinc-400">
            Ctrl+K
          </kbd>
        </button>

        {/* Light / Dark Theme Toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200/70 dark:bg-zinc-900 dark:hover:bg-zinc-800 border border-slate-200 dark:border-[#27272A] text-xs font-medium text-slate-700 dark:text-zinc-300 transition-colors cursor-pointer"
          title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          aria-label="Toggle color theme"
        >
          {theme === 'light' ? (
            <>
              <Moon className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-slate-600" />
              <span className="hidden sm:inline">Dark</span>
            </>
          ) : (
            <>
              <Sun className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-amber-400" />
              <span className="hidden sm:inline">Light</span>
            </>
          )}
        </button>

        {/* Global Financial Calculator Drawer */}
        <button
          type="button"
          onClick={onOpenCalculator}
          className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-500/15 dark:hover:bg-emerald-500/25 border border-emerald-200 dark:border-emerald-500/35 text-xs font-semibold text-emerald-700 dark:text-emerald-200 transition-colors cursor-pointer"
          title="Open BA II Plus TVM, NPV/IRR & WACC Calculator"
          aria-label="Open Financial Calculator"
        >
          <Calculator className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-emerald-600 dark:text-emerald-400" />
          <span className="hidden md:inline">Financial Calc</span>
          <span className="hidden sm:inline md:hidden">Calc</span>
        </button>

        {/* 3-Hour Exam Pill */}
        <div className="hidden sm:inline-flex min-h-[34px] items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 text-[11px] font-mono font-medium text-amber-800 dark:text-amber-300">
          <Clock className="w-3.5 h-3.5 shrink-0" />
          <span>3-Hr Final (180m)</span>
        </div>
      </div>
    </header>
  );
}
