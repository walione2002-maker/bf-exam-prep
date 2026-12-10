import { useEffect, useState } from 'react';
import { FinancialCalcDrawer } from './components/FinancialCalcDrawer';
import { SearchModal } from './components/SearchModal';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { LESSON_MAP } from './data/lessonsRegistry';
import { ProgressProvider } from './hooks/useProgress';
import { ThemeProvider } from './hooks/useTheme';
import type { ModuleId } from './types';
import { CheatSheetView } from './views/CheatSheetView';
import { CommandCenterView } from './views/CommandCenterView';
import { ConceptQuizView } from './views/ConceptQuizView';
import { LessonModuleView } from './views/LessonModuleView';
import { MockFinalsView } from './views/MockFinalsView';
import { TrapHunterView } from './views/TrapHunterView';

function AppShell() {
  const [activeModule, setActiveModule] = useState<ModuleId>('command-center');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [calcOpen, setCalcOpen] = useState(false);
  const [calcPreset, setCalcPreset] = useState<{
    tab: 'tvm' | 'cf' | 'wacc';
    payload?: Record<string, unknown>;
  } | null>(null);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const handleSelectModule = (id: ModuleId, sectionId?: string) => {
    setActiveModule(id);
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openCalculator = (preset?: {
    tab: 'tvm' | 'cf' | 'wacc';
    payload?: Record<string, unknown>;
  }) => {
    setCalcPreset(preset ?? null);
    setCalcOpen(true);
  };

  const lessonContent = LESSON_MAP[activeModule];

  return (
    <div className="min-h-dvh bg-[#FAFAFA] text-slate-900 dark:bg-[#09090B] dark:text-[#F4F4F5] flex transition-colors duration-150">
      {!focusMode && (
        <Sidebar
          activeModule={activeModule}
          onSelectModule={handleSelectModule}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />
      )}

      <div className="flex-1 min-w-0 flex flex-col">
        <TopBar
          activeModule={activeModule}
          focusMode={focusMode}
          onToggleFocusMode={() => setFocusMode((f) => !f)}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenCalculator={() => openCalculator()}
        />

        <main className="flex-1 w-full min-w-0 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-10 pb-[max(2.5rem,env(safe-area-inset-bottom))]">
          {activeModule === 'command-center' && (
            <CommandCenterView
              onNavigate={handleSelectModule}
              onOpenCalculator={() => openCalculator()}
            />
          )}
          {lessonContent && (
            <LessonModuleView
              content={lessonContent}
              onOpenCalculator={() => openCalculator()}
            />
          )}
          {activeModule === 'mock-finals' && (
            <MockFinalsView onOpenCalculator={() => openCalculator()} />
          )}
          {activeModule === 'trap-hunter' && <TrapHunterView />}
          {activeModule === 'concept-quiz' && <ConceptQuizView />}
          {activeModule === 'cheat-sheet' && (
            <CheatSheetView onOpenPresetInCalc={(preset) => openCalculator(preset)} />
          )}
        </main>
      </div>

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={handleSelectModule}
      />

      <FinancialCalcDrawer
        open={calcOpen}
        onClose={() => setCalcOpen(false)}
        preset={calcPreset}
      />
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <ProgressProvider>
        <AppShell />
      </ProgressProvider>
    </ThemeProvider>
  );
}

export default App;
