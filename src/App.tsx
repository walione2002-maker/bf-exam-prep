import { lazy, Suspense, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import type { FormulaLabPageNumber } from './data/formulaLabData';
import { SearchModal } from './components/SearchModal';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { LESSON_MAP } from './data/lessonsRegistry';
import { ProgressProvider } from './hooks/useProgress';
import { ThemeProvider } from './hooks/useTheme';
import type { ModuleId } from './types';
import { fetchRemoteUserData, queueRemoteSave } from './utils/ipSync';
import { CommandCenterView } from './views/CommandCenterView';
import { LessonModuleView } from './views/LessonModuleView';

const FormulaLabDrawer = lazy(() =>
  import('./components/FormulaLabDrawer').then((m) => ({
    default: m.FormulaLabDrawer,
  }))
);
const CheatSheetView = lazy(() =>
  import('./views/CheatSheetView').then((m) => ({
    default: m.CheatSheetView,
  }))
);
const ConceptQuizView = lazy(() =>
  import('./views/ConceptQuizView').then((m) => ({
    default: m.ConceptQuizView,
  }))
);
const MockFinalsView = lazy(() =>
  import('./views/MockFinalsView').then((m) => ({
    default: m.MockFinalsView,
  }))
);
const TrapHunterView = lazy(() =>
  import('./views/TrapHunterView').then((m) => ({
    default: m.TrapHunterView,
  }))
);

const LAST_MODULE_KEY = 'bf_last_module_v1';

const VALID_RESUME_MODULES = new Set<ModuleId>([
  'tvm',
  'fcf-tcja',
  'risk-return',
  'stocks-valuation',
  'cost-of-capital',
  'corporate-valuation',
  'capital-budgeting',
  'cheat-sheet',
  'concept-quiz',
  'trap-hunter',
  'mock-finals',
]);

function readLastModule(): ModuleId | null {
  try {
    const saved = localStorage.getItem(LAST_MODULE_KEY) as ModuleId | null;
    if (saved && VALID_RESUME_MODULES.has(saved)) return saved;
  } catch {
    // ignore storage errors
  }
  return null;
}

function ViewFallback() {
  return (
    <div className="max-w-4xl mx-auto p-12 rounded-2xl border border-[#E6E1D6] dark:border-[#282E3D] bg-white dark:bg-[#181C25] text-center text-sm font-mono text-[#57534E] dark:text-[#A1A7B5]">
      Loading module…
    </div>
  );
}

function AppShell() {
  const [activeModule, setActiveModule] = useState<ModuleId>('command-center');
  const [lastVisitedModule, setLastVisitedModule] = useState<ModuleId | null>(() =>
    readLastModule()
  );
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [formulaLabOpen, setFormulaLabOpen] = useState(false);
  const [formulaLabPage, setFormulaLabPage] = useState<FormulaLabPageNumber>(1);
  const [showBackToTop, setShowBackToTop] = useState(false);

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

  useEffect(() => {
    let active = true;
    void fetchRemoteUserData().then((res) => {
      if (!active || !res.found) return;
      const remoteLast = res.state?.preferences?.lastModule as ModuleId | undefined;
      if (remoteLast && VALID_RESUME_MODULES.has(remoteLast)) {
        setLastVisitedModule((prev) => prev ?? remoteLast);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 520);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSelectModule = (id: ModuleId, sectionId?: string) => {
    setActiveModule(id);
    if (id !== 'command-center') {
      setLastVisitedModule(id);
      queueRemoteSave({ preferences: { lastModule: id } });
      try {
        localStorage.setItem(LAST_MODULE_KEY, id);
      } catch {
        // ignore storage errors
      }
    }
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const MODULE_TO_LAB_PAGE: Partial<Record<ModuleId, FormulaLabPageNumber>> = {
    tvm: 1,
    'fcf-tcja': 2,
    'risk-return': 3,
    'stocks-valuation': 4,
    'cost-of-capital': 5,
    'corporate-valuation': 6,
    'capital-budgeting': 7,
  };

  const openFormulaLab = (page?: FormulaLabPageNumber) => {
    setFormulaLabPage(page ?? MODULE_TO_LAB_PAGE[activeModule] ?? 1);
    setFormulaLabOpen(true);
  };

  const lessonContent = LESSON_MAP[activeModule];

  return (
    <div className="min-h-dvh bg-[#F7F5F0] text-[#1C1917] dark:bg-[#11141B] dark:text-[#EAEDF3] flex transition-colors duration-150">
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

        <main className="flex-1 w-full max-w-none min-w-0 px-4 sm:px-8 lg:px-10 py-7 sm:py-9 pb-[max(3rem,env(safe-area-inset-bottom))]">
          {activeModule === 'command-center' && (
            <CommandCenterView
              onNavigate={handleSelectModule}
              onOpenFormulaLab={() => openFormulaLab()}
              lastVisitedModule={lastVisitedModule}
            />
          )}
          {lessonContent && (
            <LessonModuleView
              key={lessonContent.id}
              content={lessonContent}
              onOpenFormulaLab={(page) => openFormulaLab(page)}
              onNavigateModule={handleSelectModule}
            />
          )}
          <Suspense fallback={<ViewFallback />}>
            {activeModule === 'mock-finals' && (
              <MockFinalsView onOpenFormulaLab={() => openFormulaLab()} />
            )}
            {activeModule === 'trap-hunter' && <TrapHunterView />}
            {activeModule === 'concept-quiz' && <ConceptQuizView />}
            {activeModule === 'cheat-sheet' && (
              <CheatSheetView onOpenChapterInLab={(page) => openFormulaLab(page)} />
            )}
          </Suspense>
        </main>
      </div>

      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="print:hidden fixed bottom-5 right-5 z-40 w-10 h-10 rounded-full bg-white/95 dark:bg-zinc-900/95 border border-slate-300 dark:border-zinc-700 shadow-lg text-slate-700 dark:text-zinc-200 hover:border-emerald-500 hover:text-emerald-600 dark:hover:text-emerald-400 flex items-center justify-center transition-all cursor-pointer"
          title="Back to top"
          aria-label="Back to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {searchOpen && (
        <SearchModal
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          onNavigate={handleSelectModule}
          onOpenFormulaLab={(page) => openFormulaLab(page)}
        />
      )}

      {formulaLabOpen && (
        <Suspense fallback={null}>
          <FormulaLabDrawer
            key={formulaLabPage}
            open={formulaLabOpen}
            onClose={() => setFormulaLabOpen(false)}
            initialPage={formulaLabPage}
          />
        </Suspense>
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
