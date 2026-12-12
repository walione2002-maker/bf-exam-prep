import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  BookOpenCheck,
  ClipboardCheck,
  FileSpreadsheet,
  Search,
  X,
} from 'lucide-react';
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
}

interface SearchHit {
  id: string;
  kind: 'Module' | 'Concept' | 'Practice Problem' | 'Exam Trap' | 'Formula Sheet' | 'Mock Paper';
  title: string;
  subtitle: string;
  targetModule: ModuleId;
  targetSectionId?: string;
  badge: string;
}

export function SearchModal({ open, onClose, onNavigate }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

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

    const taskHits: SearchHit[] = ALL_LESSON_MODULES.flatMap((mod) =>
      mod.practiceProblems.map((p) => ({
        id: `prob_${p.id}`,
        kind: 'Practice Problem' as const,
        title: p.title,
        subtitle: p.prompt,
        targetModule: mod.id,
        badge: p.sourceRef,
      }))
    );

    const trapHits: SearchHit[] = TRAP_HUNTER_ITEMS.map((t) => ({
      id: `trap_${t.id}`,
      kind: 'Exam Trap',
      title: `Trap #${t.number}: ${t.title}`,
      subtitle: `${t.topic} — ${t.symptom}`,
      targetModule: 'trap-hunter',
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

    return [...moduleHits, ...conceptHits, ...taskHits, ...trapHits, ...cheatHits, ...mockHits];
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
      .slice(0, 14);
  }, [allItems, query]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[max(1rem,env(safe-area-inset-top))] sm:pt-16 px-3 sm:px-4">
      <div
        className="fixed inset-0 bg-slate-900/40 dark:bg-black/75 backdrop-blur-xs"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-2xl rounded-2xl bg-white dark:bg-[#111114] border border-slate-200 dark:border-[#27272A] shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-3.5 sm:px-4 py-3 border-b border-slate-200 dark:border-[#27272A]">
          <Search className="w-4 h-4 text-slate-400 dark:text-zinc-400 shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search TVM, EAR, Sharpe, CAPM, Gordon, WACC, MIRR, NOWC, MACRS, EAA..."
            className="flex-1 min-w-0 bg-transparent text-base sm:text-sm text-slate-900 dark:text-[#F4F4F5] placeholder-slate-400 dark:placeholder-zinc-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="min-w-[36px] min-h-[36px] p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:text-zinc-400 dark:hover:text-[#F4F4F5] flex items-center justify-center shrink-0 cursor-pointer"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[65dvh] sm:max-h-[420px] overflow-y-auto overscroll-contain divide-y divide-slate-100 dark:divide-[#27272A]">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500 dark:text-zinc-500">
              No syllabus topics or formulas matched &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filtered.map((hit) => (
              <button
                key={hit.id}
                type="button"
                onClick={() => {
                  onNavigate(hit.targetModule, hit.targetSectionId);
                  onClose();
                }}
                className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-slate-50 dark:hover:bg-[#18181D] transition-colors cursor-pointer"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="mt-0.5 shrink-0">
                    {(hit.kind === 'Module' || hit.kind === 'Concept') && (
                      <BookOpen className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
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
            ))
          )}
        </div>
      </div>
    </div>
  );
}
