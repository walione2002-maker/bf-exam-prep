import {
  BookOpenCheck,
  Maximize2,
  Menu,
  Minimize2,
  Moon,
  Search,
  Sun,
  Type,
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
  const { theme, toggleTheme, fontScale, cycleFontScale } = useTheme();
  const current = MODULES_META.find((m) => m.id === activeModule);
  const accent = getModuleAccent(activeModule);
  const fontScaleLabel =
    fontScale === 'large' ? 'A+' : fontScale === 'compact' ? 'A-' : 'A';

  return (
    <header className="h-14 sticky top-0 z-30 bg-[#FCFBF8]/92 dark:bg-[#151821]/92 backdrop-blur-md border-b border-[#E6E1D6] dark:border-[#262B38] pt-[env(safe-area-inset-top)] px-4 sm:px-8 flex items-center justify-between gap-3">
      <div className="flex items-center gap-2.5 min-w-0 flex-1">
        {!focusMode && (
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="lg:hidden min-w-[36px] min-h-[36px] p-2 rounded-lg text-[#57534E] dark:text-[#A1A7B5] hover:text-[#1C1917] dark:hover:text-white hover:bg-[#EFECE4] dark:hover:bg-[#1F2430] flex items-center justify-center shrink-0 cursor-pointer"
            aria-label="Open navigation menu"
          >
            <Menu className="w-4 h-4" />
          </button>
        )}

        <div className="min-w-0 flex items-center gap-2 text-sm">
          <span className={`w-2 h-2 rounded-full ${accent.dot} shrink-0`} />
          <h1 className="font-semibold text-[#1C1917] dark:text-[#EAEDF3] truncate">
            <span className="sm:hidden">{current?.shortTitle}</span>
            <span className="hidden sm:inline">{current?.title}</span>
          </h1>
          {current?.chapterRef && (
            <span className="hidden md:inline text-xs font-mono text-[#78716C] dark:text-[#8E95A5] shrink-0">
              · {current.chapterRef}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={onOpenSearch}
          className="h-8 inline-flex items-center justify-center gap-2 px-2.5 rounded-lg bg-white dark:bg-[#1B202C] hover:bg-[#F3EFE6] dark:hover:bg-[#232938] border border-[#E6E1D6] dark:border-[#2B3242] text-xs text-[#57534E] dark:text-[#A1A7B5] hover:text-[#1C1917] dark:hover:text-white transition-colors cursor-pointer"
          title="Search formulas & chapters (Ctrl+K)"
          aria-label="Search syllabus"
        >
          <Search className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Search</span>
          <kbd className="hidden sm:inline text-[10px] font-mono px-1 rounded bg-[#F7F5F0] dark:bg-[#11141B] border border-[#E6E1D6] dark:border-[#2B3242]">
            ⌘K
          </kbd>
        </button>

        <button
          type="button"
          onClick={onOpenFormulaLab}
          className="h-8 inline-flex items-center justify-center gap-1.5 px-2.5 rounded-lg bg-indigo-50 dark:bg-indigo-500/15 hover:bg-indigo-100 dark:hover:bg-indigo-500/25 border border-indigo-200 dark:border-indigo-500/30 text-xs font-medium text-indigo-800 dark:text-indigo-200 transition-colors cursor-pointer"
          title="Open Formula Sheet (Formula Lab)"
          aria-label="Open Formula Lab"
        >
          <BookOpenCheck className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
          <span className="hidden sm:inline">Formulas</span>
        </button>

        <button
          type="button"
          onClick={onToggleFocusMode}
          className={`hidden lg:inline-flex h-8 items-center justify-center gap-1.5 px-2.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
            focusMode
              ? 'bg-[#1C1917] dark:bg-[#EAEDF3] text-white dark:text-[#11141B] border-[#1C1917] dark:border-[#EAEDF3]'
              : 'bg-white dark:bg-[#1B202C] hover:bg-[#F3EFE6] dark:hover:bg-[#232938] border-[#E6E1D6] dark:border-[#2B3242] text-[#57534E] dark:text-[#A1A7B5]'
          }`}
          title={focusMode ? 'Show sidebar navigation' : 'Hide sidebar for distraction-free study'}
          aria-label="Toggle focus reading mode"
        >
          {focusMode ? (
            <>
              <Minimize2 className="w-3.5 h-3.5" />
              <span>Show Menu</span>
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
          onClick={cycleFontScale}
          className="h-8 inline-flex items-center justify-center gap-1 px-2 rounded-lg bg-white dark:bg-[#1B202C] hover:bg-[#F3EFE6] dark:hover:bg-[#232938] border border-[#E6E1D6] dark:border-[#2B3242] text-xs font-mono font-semibold text-[#57534E] dark:text-[#A1A7B5] transition-colors cursor-pointer"
          title={`Text size: ${fontScale} (click to cycle Default → Large → Compact)`}
          aria-label={`Change reading text size (currently ${fontScale})`}
        >
          <Type className="w-3.5 h-3.5 text-[#78716C] dark:text-[#7D8596]" />
          <span>{fontScaleLabel}</span>
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          className="h-8 w-8 inline-flex items-center justify-center rounded-lg bg-white dark:bg-[#1B202C] hover:bg-[#F3EFE6] dark:hover:bg-[#232938] border border-[#E6E1D6] dark:border-[#2B3242] text-[#57534E] dark:text-[#A1A7B5] transition-colors cursor-pointer"
          title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Warm Paper Light Mode'}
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
