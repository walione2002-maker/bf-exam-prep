import { useEffect, useState } from 'react';
import { FormulaLabDrawer } from './components/FormulaLabDrawer';
import type { FormulaLabPageNumber } from './data/formulaLabData';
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
  const [formulaLabOpen, setFormulaLabOpen] = useState(false);
  const [formulaLabPage, setFormulaLabPage] = useState<FormulaLabPageNumber>(1);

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

  const MODULE_TO_LAB_PAGE: Partial<Record<ModuleId, FormulaLabPageNumber>> = {
    tvm: 1,
    'risk-return': 2,
    'stocks-valuation': 3,
    'cost-of-capital': 4,
    'capital-budgeting': 5,
  };

  const openFormulaLab = (page?: FormulaLabPageNumber) => {
    setFormulaLabPage(page ?? MODULE_TO_LAB_PAGE[activeModule] ?? 1);
    setFormulaLabOpen(true);
  };

  const lessonContent = LESSON_MAP[activeModule];

  return (
    <div className="min-h-dvh bg-[#F4F7FB] bg-[radial-gradient(ellipse_at_top,_rgba(16,185,129,0.07),_rgba(56,189,248,0.05)_45%,_transparent_78%)] text-slate-900 dark:bg-[#0B0D14] dark:bg-[radial-gradient(ellipse_at_top,_rgba(16,185,129,0.09),_rgba(99,102,241,0.06)_48%,_transparent_78%)] dark:text-[#F4F4F5] flex transition-colors duration-150">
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
          onOpenFormulaLab={() => openFormulaLab()}
        />

        <main className="flex-1 w-full max-w-none min-w-0 px-4 sm:px-6 lg:px-8 xl:px-10 py-6 sm:py-8 pb-[max(2.5rem,env(safe-area-inset-bottom))]">
          {activeModule === 'command-center' && (
            <CommandCenterView
              onNavigate={handleSelectModule}
              onOpenFormulaLab={() => openFormulaLab()}
            />
          )}
          {lessonContent && (
            <LessonModuleView
              content={lessonContent}
              onOpenFormulaLab={(page) => openFormulaLab(page)}
            />
          )}
          {activeModule === 'mock-finals' && (
            <MockFinalsView onOpenFormulaLab={() => openFormulaLab()} />
          )}
          {activeModule === 'trap-hunter' && <TrapHunterView />}
          {activeModule === 'concept-quiz' && <ConceptQuizView />}
          {activeModule === 'cheat-sheet' && (
            <CheatSheetView onOpenChapterInLab={(page) => openFormulaLab(page)} />
          )}
        </main>
      </div>

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={handleSelectModule}
      />

      {formulaLabOpen && (
        <FormulaLabDrawer
          key={formulaLabPage}
          open={formulaLabOpen}
          onClose={() => setFormulaLabOpen(false)}
          initialPage={formulaLabPage}
        />
      )}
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
