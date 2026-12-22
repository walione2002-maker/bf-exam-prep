import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpenCheck,
  ChevronLeft,
  ChevronRight,
  Search,
  X,
} from 'lucide-react';
import {
  FORMULA_LAB_CHAPTERS,
  type FormulaLabPageNumber,
} from '../data/formulaLabData';
import { getModuleAccent } from '../data/themeAccents';
import { proseSymbolToLatex } from '../utils/katexRender';
import { MathOnlyText } from './GlossaryText';
import { InlineMath } from './InlineMath';
import { MathBlock } from './MathBlock';

const FORMULA_LAB_SYMBOL_LATEX: Record<string, string> = {
  PV: 'PV',
  FV_N: 'FV_N',
  I: 'I',
  '+N ↔ −N': '+N \\leftrightarrow -N',
  '(FV/PV)^{1/N} - 1': '(FV/PV)^{1/N} - 1',
  'ln(·)': '\\ln(\\cdot)',
  PMT: 'PMT',
  '−N Twin': '-N\\text{ Twin}',
  N: 'N',
  '(1 + I)': '(1 + I)',
  g: 'g',
  CF_t: 'CF_t',
  M: 'M',
  '+M ↔ 1/M': '+M \\leftrightarrow 1/M',
  BegBal_t: '\\text{BegBal}_t',
  'N - t': 'N - t',
  P_i: 'P_i',
  CV: 'CV',
  'N - 1': 'N - 1',
  w_i: 'w_i',
  'r_{p,t}': 'r_{p,t}',
  'ρ_12': '\\rho_{12}',
  'σ_M ≈ 20%': '\\sigma_M \\approx 20\\%',
  b_i: 'b_i',
  r_RF: 'r_{RF}',
  RP_M: 'RP_M',
  'Alpha (α)': '\\alpha',
  D_0: 'D_0',
  D_1: 'D_1',
  r_s: 'r_s',
  'D_1 / P_0': 'D_1 / P_0',
  '(P_1 − P_0)/P_0': '(P_1 - P_0)/P_0',
  'D_{N+1}': 'D_{N+1}',
  'P̂_N': '\\hat{P}_N',
  FCF_t: 'FCF_t',
  D_p: 'D_p',
  'V_p, r_p': 'V_p,\\;r_p',
  'w_d, w_p, w_c': 'w_d,\\;w_p,\\;w_c',
  T: 'T',
  P_p: 'P_p',
  RP_judg: 'RP_{\\text{judg}}',
  'Retention g': '\\text{Retention }g',
  CF_0: 'CF_0',
  r: 'r',
  'r_1, r_2': 'r_1,\\;r_2',
  COF_t: 'COF_t',
  CIF_t: 'CIF_t',
};

const LAB_PAGE_MODULE_IDS = [
  'tvm',
  'risk-return',
  'stocks-valuation',
  'cost-of-capital',
  'capital-budgeting',
] as const;

interface FormulaLabDrawerProps {
  open: boolean;
  onClose: () => void;
  initialPage?: FormulaLabPageNumber;
}

export function FormulaLabDrawer({
  open,
  onClose,
  initialPage = 1,
}: FormulaLabDrawerProps) {
  const [activePage, setActivePage] = useState<FormulaLabPageNumber>(initialPage);
  const [filterText, setFilterText] = useState('');
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    prevFocusRef.current = document.activeElement as HTMLElement | null;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 20);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      prevFocusRef.current?.focus?.();
    };
  }, [open, onClose]);

  const currentChapter =
    FORMULA_LAB_CHAPTERS.find((c) => c.pageNumber === activePage) ??
    FORMULA_LAB_CHAPTERS[0];
  const currentAccent = getModuleAccent(
    LAB_PAGE_MODULE_IDS[currentChapter.pageNumber - 1] ?? 'tvm'
  );

  const filteredGroups = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    if (!q) return currentChapter.groups;
    return currentChapter.groups
      .map((g) => ({
        ...g,
        items: g.items.filter(
          (item) =>
            item.title.toLowerCase().includes(q) ||
            item.tag.toLowerCase().includes(q) ||
            item.examRule.toLowerCase().includes(q) ||
            item.variables.some(
              (v) =>
                v.symbol.toLowerCase().includes(q) ||
                v.meaning.toLowerCase().includes(q)
            )
        ),
      }))
      .filter((g) => g.items.length > 0);
  }, [currentChapter, filterText]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="formula-lab-title"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div
        className="fixed inset-0 bg-slate-900/45 dark:bg-black/75 backdrop-blur-xs"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-3xl h-dvh bg-[#F7F5F0] dark:bg-[#11141B] border-l border-[#E6E1D6] dark:border-[#282E3D] shadow-2xl flex flex-col pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]">
        {/* Top Header */}
        <div className="min-h-14 px-4 sm:px-5 py-2.5 border-b border-[#E6E1D6] dark:border-[#282E3D] flex items-center justify-between gap-3 bg-[#FCFBF8] dark:bg-[#151821] shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <BookOpenCheck className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <div className="min-w-0">
              <h2
                id="formula-lab-title"
                className="text-sm font-semibold text-[#1C1917] dark:text-[#EAEDF3] truncate"
              >
                Formula Lab · 5-Chapter Formula Sheet
              </h2>
              <p className="text-[11px] text-[#78716C] dark:text-[#8E95A5] truncate">
                Brigham &amp; Houston 15e · Manual Paper Equations
              </p>
            </div>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="min-w-[38px] min-h-[38px] p-2 rounded-lg bg-white dark:bg-[#181C25] border border-[#E6E1D6] dark:border-[#282E3D] text-[#57534E] dark:text-[#A1A7B5] hover:text-[#1C1917] dark:hover:text-white flex items-center justify-center shrink-0 cursor-pointer"
            aria-label="Close Formula Lab"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 5 Strategic Chapter Page Tabs */}
        <div className="px-4 sm:px-5 py-2.5 bg-[#FCFBF8] dark:bg-[#151821] border-b border-[#E6E1D6] dark:border-[#282E3D] space-y-2.5 shrink-0">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {FORMULA_LAB_CHAPTERS.map((chap) => {
              const isActive = chap.pageNumber === activePage;
              const tabAccent = getModuleAccent(
                LAB_PAGE_MODULE_IDS[chap.pageNumber - 1] ?? 'tvm'
              );
              return (
                <button
                  key={chap.pageNumber}
                  type="button"
                  onClick={() => {
                    setActivePage(chap.pageNumber);
                    setFilterText('');
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer border ${
                    isActive
                      ? `${tabAccent.badgeBg} ${tabAccent.badgeText}`
                      : 'bg-slate-50 dark:bg-[#09090B] text-slate-600 dark:text-zinc-400 border-slate-200 dark:border-[#27272A] hover:text-slate-900 dark:hover:text-zinc-100'
                  }`}
                >
                  {chap.shortTab}
                </button>
              );
            })}
          </div>

          {/* Quick Formula Filter inside active chapter page */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 dark:text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder={`Filter formulas inside ${currentChapter.shortTab} (e.g. EAR, Beta, Horizon, YTM, MIRR)...`}
              className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A] text-xs text-slate-900 dark:text-zinc-100 placeholder-slate-400 dark:placeholder-zinc-500 focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        {/* Active Chapter Formula Page Body */}
        <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-5 space-y-6">
          {/* Page Title Banner */}
          <div className="p-4 sm:p-5 rounded-xl bg-white dark:bg-[#111520] border border-slate-200 dark:border-[#27272A] space-y-1.5 relative overflow-hidden">
            <div className={`absolute inset-x-0 top-0 h-1 ${currentAccent.cardTopStripe}`} />
            <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
              <span className={`text-[11px] font-mono font-semibold uppercase tracking-wider ${currentAccent.badgeText}`}>
                Page {currentChapter.pageNumber} of 5 · {currentChapter.chapterBadge}
              </span>
              <span className={`text-[11px] font-mono font-semibold px-2 py-0.5 rounded border ${currentAccent.badgeBg} ${currentAccent.badgeText}`}>
                {currentChapter.groups.reduce((acc, g) => acc + g.items.length, 0)} Formulas
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-zinc-100">
              {currentChapter.chapterTitle}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
              <MathOnlyText text={currentChapter.summary} />
            </p>
          </div>

          {filteredGroups.length === 0 ? (
            <div className="p-8 rounded-xl bg-white dark:bg-[#111114] border border-slate-200 dark:border-[#27272A] text-center text-sm text-slate-500 dark:text-zinc-400">
              No formulas matched &ldquo;{filterText}&rdquo; on Page {currentChapter.pageNumber}. Clear the filter or switch chapter tabs above.
            </div>
          ) : (
            filteredGroups.map((group) => (
              <section key={group.groupTitle} className="space-y-3">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400 px-1">
                  <MathOnlyText text={group.groupTitle} />
                </h4>

                <div className="space-y-3">
                  {group.items.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl bg-white dark:bg-[#111114] border border-slate-200 dark:border-[#27272A] p-4 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h5 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                          <MathOnlyText text={item.title} />
                        </h5>
                        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                          {item.tag}
                        </span>
                      </div>

                      <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#09090B] border border-slate-200/80 dark:border-zinc-800 overflow-x-auto">
                        <MathBlock latex={item.latex} display showQuickTips={false} />
                      </div>

                      {item.variables.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs pt-0.5">
                          {item.variables.map((v, vi) => {
                            const symLatex =
                              FORMULA_LAB_SYMBOL_LATEX[v.symbol] ??
                              proseSymbolToLatex(v.symbol);
                            return (
                              <div key={vi} className="flex items-baseline gap-1.5">
                                <span className="font-semibold text-emerald-700 dark:text-emerald-400 shrink-0">
                                  {symLatex ? (
                                    <InlineMath latex={symLatex} variant="chip" />
                                  ) : (
                                    <code className="font-mono">{v.symbol}</code>
                                  )}
                                  <span>:</span>
                                </span>
                                <span className="text-slate-600 dark:text-zinc-400">
                                  <MathOnlyText text={v.meaning} />
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      <div className="text-xs text-amber-800 dark:text-amber-200/90 bg-amber-50/70 dark:bg-[#14120F] border border-amber-200/80 dark:border-amber-500/25 rounded-lg px-3 py-2 leading-relaxed">
                        <strong className="font-semibold">Paper Exam Rule:</strong>{' '}
                        <MathOnlyText text={item.examRule} />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))
          )}
        </div>

        {/* 5-Page Chapter Stepper Footer */}
        <div className="px-4 sm:px-5 py-3 bg-white dark:bg-[#111114] border-t border-slate-200 dark:border-[#27272A] flex items-center justify-between gap-2 shrink-0">
          <button
            type="button"
            disabled={activePage === 1}
            onClick={() =>
              setActivePage((p) => Math.max(1, p - 1) as FormulaLabPageNumber)
            }
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-[#27272A] bg-slate-50 dark:bg-[#09090B] text-xs font-medium text-slate-700 dark:text-zinc-200 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Prev Chapter</span>
          </button>

          <span className="text-xs font-mono text-slate-500 dark:text-zinc-400">
            Page {activePage} / 5 · {currentChapter.shortTab}
          </span>

          <button
            type="button"
            disabled={activePage === 5}
            onClick={() =>
              setActivePage((p) => Math.min(5, p + 1) as FormulaLabPageNumber)
            }
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-300 dark:border-emerald-500/40 bg-emerald-50 dark:bg-emerald-500/15 text-xs font-semibold text-emerald-800 dark:text-emerald-300 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <span>Next Chapter</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
