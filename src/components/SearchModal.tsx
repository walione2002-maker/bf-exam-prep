import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  BookOpenCheck,
  ClipboardCheck,
  FileSpreadsheet,
  Search,
  Sigma,
  X,
} from 'lucide-react';
import {
  FORMULA_LAB_CHAPTERS,
  type FormulaLabPageNumber,
} from '../data/formulaLabData';
import { FINANCE_GLOSSARY } from '../data/glossary';
import { ALL_LESSON_MODULES } from '../data/lessonsRegistry';
import { CHEAT_SHEET_CARDS } from '../data/modules/cheatSheetData';
import { MOCK_EXAMS } from '../data/modules/mockExamsData';
import { TRAP_HUNTER_ITEMS } from '../data/modules/trapHunterData';
import { MODULES_META } from '../data/navigation';
import type { ModuleId } from '../types';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (moduleId: ModuleId, sectionId?: string) => void;
  onOpenFormulaLab: (page?: FormulaLabPageNumber) => void;
}

interface SearchHit {
  id: string;
  kind:
    | 'Module'
    | 'Concept'
    | 'Formula Lab'
    | 'Practice Problem'
    | 'Exam Trap'
    | 'Formula Sheet'
    | 'Mock Paper'
    | 'Definition';
  title: string;
  subtitle: string;
  targetModule: ModuleId;
  targetSectionId?: string;
  formulaLabPage?: FormulaLabPageNumber;
  badge: string;
}

export function SearchModal({
  open,
  onClose,
  onNavigate,
  onOpenFormulaLab,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 30);
    return () => {
      document.body.style.overflow = prev;
      window.clearTimeout(focusTimer);
    };
  }, [open]);

  const allItems = useMemo<SearchHit[]>(() => {
    const moduleHits: SearchHit[] = MODULES_META.map((m) => ({
      id: `mod_${m.id}`,
      kind: 'Module',
      title: `${m.number}. ${m.title}`,
      subtitle: `${m.chapterRef} — ${m.subtitle} (${m.keywords.join(' ')})`,
      targetModule: m.id,
      badge: m.whiteboardRef ?? m.chapterRef,
    }));

    const conceptHits: SearchHit[] = ALL_LESSON_MODULES.flatMap((mod) =>
      (mod.conceptSections ?? []).map((sec) => ({
        id: `sec_${sec.id}`,
        kind: 'Concept' as const,
        title: `${sec.number}. ${sec.title}`,
        subtitle: `${sec.subtitle} — ${sec.practice.numerical.title}`,
        targetModule: mod.id,
        targetSectionId: sec.id,
        badge: `${mod.id.toUpperCase()}`,
      }))
    );

    const labHits: SearchHit[] = FORMULA_LAB_CHAPTERS.flatMap((chap) =>
      chap.groups.flatMap((group) =>
        group.items.map((item) => ({
          id: `lab_${item.id}`,
          kind: 'Formula Lab' as const,
          title: item.title,
          subtitle: `${group.groupTitle} — ${item.examRule}`,
          targetModule: 'cheat-sheet',
          formulaLabPage: chap.pageNumber,
          badge: `Lab Pg ${chap.pageNumber}`,
        }))
      )
    );

    const taskHits: SearchHit[] = ALL_LESSON_MODULES.flatMap((mod) =>
      mod.practiceProblems.map((p) => ({
        id: `prob_${p.id}`,
        kind: 'Practice Problem' as const,
        title: p.title,
        subtitle: p.prompt,
        targetModule: mod.id,
        targetSectionId: `prob_${p.id}`,
        badge: p.sourceRef,
      }))
    );

    const trapHits: SearchHit[] = TRAP_HUNTER_ITEMS.map((t) => ({
      id: `trap_${t.id}`,
      kind: 'Exam Trap',
      title: `Trap #${t.number}: ${t.title}`,
      subtitle: `${t.topic} — ${t.symptom}`,
      targetModule: 'trap-hunter',
      targetSectionId: `trap_${t.id}`,
      badge: t.chapterRef,
    }));

    const cheatHits: SearchHit[] = CHEAT_SHEET_CARDS.map((c) => ({
      id: `cs_${c.id}`,
      kind: 'Formula Sheet',
      title: c.title,
      subtitle: c.description,
      targetModule: 'cheat-sheet',
      badge: c.badge,
    }));

    const mockHits: SearchHit[] = MOCK_EXAMS.flatMap((m) => [
      {
        id: `mock_${m.id}`,
        kind: 'Mock Paper' as const,
        title: m.title,
        subtitle: m.topicsTested.join(' · '),
        targetModule: 'mock-finals' as ModuleId,
        badge: `Paper ${m.number}`,
      },
      ...m.questions.map((q) => ({
        id: `mockq_${q.id}`,
        kind: 'Mock Paper' as const,
        title: `Paper ${m.number} Q${q.number}: ${q.title}`,
        subtitle: `${q.topicTag} (${q.marks} Marks)`,
        targetModule: 'mock-finals' as ModuleId,
        badge: `P${m.number} · ${q.marks}m`,
      })),
    ]);

    const defHits: SearchHit[] = FINANCE_GLOSSARY.map((g) => ({
      id: `def_${g.term}`,
      kind: 'Definition',
      title: `${g.term} — ${g.fullForm}`,
      subtitle: g.formula ? `${g.definition} (${g.formula})` : g.definition,
      targetModule: 'cheat-sheet',
      badge: 'Definition',
    }));

    return [
      ...defHits,
      ...moduleHits,
      ...conceptHits,
      ...labHits,
      ...taskHits,
      ...trapHits,
      ...cheatHits,
      ...mockHits,
    ];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 12);
    return allItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.badge.toLowerCase().includes(q)
      )
      .slice(0, 16);
  }, [allItems, query]);

  const safeIndex = Math.min(activeIndex, Math.max(0, filtered.length - 1));

  const selectHit = (hit: SearchHit) => {
    if (hit.formulaLabPage) {
      onOpenFormulaLab(hit.formulaLabPage);
    } else {
      onNavigate(hit.targetModule, hit.targetSectionId);
    }
    onClose();
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => Math.min(Math.max(0, filtered.length - 1), i + 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) => Math.max(0, i - 1));
      } else if (e.key === 'Enter' && filtered[safeIndex]) {
        e.preventDefault();
        selectHit(filtered[safeIndex]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[max(1rem,env(safe-area-inset-top))] sm:pt-16 px-3 sm:px-4">
      <div
        className="fixed inset-0 bg-slate-900/40 dark:bg-black/75 backdrop-blur-xs"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-2xl rounded-2xl bg-[#FCFBF8] dark:bg-[#181C25] border border-[#E6E1D6] dark:border-[#282E3D] shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-[#E6E1D6] dark:border-[#282E3D] bg-white dark:bg-[#14171F]">
          <Search className="w-4 h-4 text-[#78716C] dark:text-[#8E95A5] shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search definitions (CV, WACC, NOWC), formulas, topics, or problems..."
            className="flex-1 min-w-0 bg-transparent text-base sm:text-sm text-[#1C1917] dark:text-[#EAEDF3] placeholder-[#78716C] dark:placeholder-[#7D8596] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="min-w-[36px] min-h-[36px] p-1.5 rounded-lg text-[#78716C] hover:text-[#1C1917] dark:text-[#8E95A5] dark:hover:text-white flex items-center justify-center shrink-0 cursor-pointer"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[65dvh] sm:max-h-[420px] overflow-y-auto overscroll-contain divide-y divide-[#EDE9DF] dark:divide-[#242938]">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#57534E] dark:text-[#A1A7B5]">
              No syllabus topics, definitions, or formulas matched &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filtered.map((hit, idx) => {
              const isSelected = idx === safeIndex;
              return (
                <button
                  key={hit.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => selectHit(hit)}
                  className={`w-full px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-indigo-50/80 dark:bg-indigo-500/15'
                      : 'hover:bg-[#F3EFE6]/70 dark:hover:bg-[#1E2330]'
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="mt-0.5 shrink-0">
                      {(hit.kind === 'Module' || hit.kind === 'Concept' || hit.kind === 'Definition') && (
                        <BookOpen className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                      )}
                      {hit.kind === 'Formula Lab' && (
                        <Sigma className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                      )}
                      {hit.kind === 'Practice Problem' && (
                        <FileSpreadsheet className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                      )}
                      {hit.kind === 'Exam Trap' && (
                        <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                      )}
                      {hit.kind === 'Formula Sheet' && (
                        <BookOpenCheck className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                      )}
                      {hit.kind === 'Mock Paper' && (
                        <ClipboardCheck className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-slate-900 dark:text-[#F4F4F5] truncate">
                        {hit.title}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-zinc-400 line-clamp-1 mt-0.5">
                        {hit.subtitle}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-[#18181D] text-slate-600 dark:text-zinc-300">
                      {hit.badge}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 dark:text-zinc-500" />
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2 bg-slate-50 dark:bg-[#0B0B0E] border-t border-slate-200 dark:border-[#27272A] flex items-center justify-between text-[11px] font-mono text-slate-400 dark:text-zinc-500">
          <span>↑↓ Navigate · Enter Open · Esc Close</span>
          <span>{filtered.length} results</span>
        </div>
      </div>
    </div>
  );
}
