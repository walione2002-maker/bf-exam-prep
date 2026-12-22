import { BookOpen, BookOpenCheck, Link2, Printer, Table2 } from 'lucide-react';
import { GlossaryText, MathOnlyText } from '../components/GlossaryText';
import { MathBlock } from '../components/MathBlock';
import type { FormulaLabPageNumber } from '../data/formulaLabData';
import {
  CHEAT_SHEET_CARDS,
  INTERRELATED_FORMULA_TWINS,
  MANUAL_SOLVING_ROWS,
} from '../data/modules/cheatSheetData';
import { getModuleAccent } from '../data/themeAccents';

const CHEAT_MODULE_IDS = [
  'tvm',
  'risk-return',
  'stocks-valuation',
  'cost-of-capital',
  'capital-budgeting',
] as const;

interface CheatSheetViewProps {
  onOpenChapterInLab: (page: FormulaLabPageNumber) => void;
}

export function CheatSheetView({ onOpenChapterInLab }: CheatSheetViewProps) {
  return (
    <div className="max-w-5xl mx-auto min-w-0 space-y-8 pb-16">
      <div className="rounded-2xl border border-[#E6E1D6] dark:border-[#282E3D] bg-white dark:bg-[#181C25] p-6 sm:p-7 flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2.5 max-w-3xl">
          <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-300 text-xs font-mono font-semibold uppercase tracking-wider">
            <BookOpen className="w-4 h-4" />
            Appendix C Equations &amp; Manual Formula Guide
          </div>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1C1917] dark:text-[#EAEDF3]">
            Formula Sheet &amp; Manual Solving Guide
          </h2>
          <p className="text-[15.5px] text-[#44403C] dark:text-[#B4BAC8] leading-[1.75]">
            Complete equations from <strong className="text-[#1C1917] dark:text-[#EAEDF3]">Brigham &amp; Houston 15e</strong> Appendix C with manual paper-solving methods.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="print:hidden inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FBF9F5] hover:bg-[#EFECE4] dark:bg-[#13161E] dark:hover:bg-[#1F2430] border border-[#E6E1D6] dark:border-[#282E3D] text-xs font-semibold text-[#1C1917] dark:text-[#EAEDF3] cursor-pointer shrink-0"
        >
          <Printer className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          <span>Print / Save PDF</span>
        </button>
      </div>

      {/* Interrelated Formula Twins — Easy Memory Map (e.g. +N ↔ -N) */}
      <section className="rounded-xl border border-indigo-200/80 dark:border-indigo-500/25 border-t-4 border-t-indigo-500 bg-white dark:bg-[#111520] overflow-hidden">
        <div className="px-5 py-4 bg-slate-50/90 dark:bg-[#131826] border-b border-slate-200 dark:border-zinc-800 space-y-1">
          <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-400 text-xs font-mono font-semibold uppercase tracking-wider">
            <Link2 className="w-4 h-4" />
            Learn One Formula → Remember Every Twin (+N ↔ −N &amp; Cross-Chapter Bridges)
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-zinc-100">
            Interrelated Formula Twins &amp; Easy Memory Rules
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-300">
            Instead of memorizing 30 unrelated equations, every pair below comes from flipping one sign (such as <code className="font-mono font-semibold text-indigo-700 dark:text-indigo-300">+N → −N</code> in FV/PV annuities), multiplying by <code className="font-mono font-semibold text-indigo-700 dark:text-indigo-300">(1 + I)</code>, or isolating a variable—producing the exact same answers as the textbook formulas.
          </p>
        </div>

        <div className="p-4 sm:p-5 grid grid-cols-1 xl:grid-cols-2 gap-4 bg-slate-50/40 dark:bg-[#0B0D14]">
          {INTERRELATED_FORMULA_TWINS.map((twin) => (
            <div
              key={twin.id}
              className="p-4 rounded-xl bg-white dark:bg-[#111520] border border-slate-200 dark:border-zinc-800 space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                  <MathOnlyText text={twin.title} />
                </h4>
                <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-500/30">
                  {twin.chapters}
                </span>
              </div>
              <p className="text-xs font-medium text-emerald-700 dark:text-emerald-300">
                <MathOnlyText text={twin.memoryTrick} />
              </p>
              <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-[#09090B] border border-slate-200/80 dark:border-zinc-800 overflow-x-auto">
                <MathBlock latex={twin.latex} display />
              </div>
              <p className="text-[11px] text-slate-500 dark:text-zinc-400 leading-relaxed">
                <MathOnlyText text={twin.whyIdentical} />
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Manual Formula Solving & Interpolation Guide */}
      <div className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#111114] overflow-hidden">
        <div className="px-5 py-3.5 bg-slate-50 dark:bg-[#141418] border-b border-slate-200 dark:border-zinc-800 flex items-center gap-2">
          <Table2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <h3 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-zinc-100">
            How to Solve Every Question Manually Using Formulas (No Financial Calculator)
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-zinc-800 bg-slate-50/60 dark:bg-[#0D0D10] text-slate-600 dark:text-zinc-400 font-mono text-xs">
                <th className="px-4 py-3">Problem Type</th>
                <th className="px-4 py-3">Exact Manual Formula &amp; Paper Method</th>
                <th className="px-4 py-3">Critical Trap to Watch</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-zinc-800">
              {MANUAL_SOLVING_ROWS.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-zinc-900/50">
                  <td className="px-4 py-3 font-mono text-xs sm:text-sm font-semibold text-slate-900 dark:text-zinc-100">
                    <MathOnlyText text={row.topic} />
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-emerald-700 dark:text-emerald-400 leading-relaxed">
                    <MathOnlyText text={row.manualMethod} />
                  </td>
                  <td className="px-4 py-3 text-xs sm:text-sm text-amber-800 dark:text-amber-200/90 leading-relaxed">
                    <GlossaryText text={row.trapToWatch} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* KaTeX Formula Cards — 2 Columns Full Screen */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {CHEAT_SHEET_CARDS.map((card, ci) => {
          const accent = getModuleAccent(CHEAT_MODULE_IDS[ci] ?? 'tvm');
          return (
          <div
            key={card.id}
            className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#111520] overflow-hidden flex flex-col relative"
          >
            <div className={`h-1.5 w-full ${accent.cardTopStripe}`} />
            <div className="px-5 py-4 bg-slate-50/90 dark:bg-[#131826] border-b border-slate-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-base font-semibold text-slate-900 dark:text-zinc-100">
                    {card.title}
                  </h3>
                  <span className={`text-[11px] font-mono font-semibold px-2 py-0.5 rounded border ${accent.badgeBg} ${accent.badgeText}`}>
                    {card.badge}
                  </span>
                </div>
                <p className="text-sm text-slate-600 dark:text-zinc-300 mt-1 leading-relaxed">
                  <MathOnlyText text={card.description} />
                </p>
              </div>

              {card.formulaLabPage && (
                <button
                  type="button"
                  onClick={() => onOpenChapterInLab(card.formulaLabPage!.chapterPage)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${accent.badgeBg} ${accent.badgeText}`}
                >
                  <BookOpenCheck className="w-3.5 h-3.5" />
                  <span>{card.formulaLabPage.label}</span>
                </button>
              )}
            </div>

            <div className="p-4 sm:p-5 space-y-3 bg-slate-50/50 dark:bg-[#0B0D14] flex-1">
              {card.formulas.map((f, fi) => (
                <div
                  key={fi}
                  className="p-3 rounded-lg bg-white dark:bg-[#111520] border border-slate-200 dark:border-zinc-800 space-y-1"
                >
                  <div className={`text-[11px] font-mono font-bold ${accent.badgeText}`}>
                    <MathOnlyText text={f.label} />
                  </div>
                  <div className="overflow-x-auto">
                    <MathBlock latex={f.latex} display />
                  </div>
                </div>
              ))}
            </div>
          </div>
          );
        })}
      </div>
    </div>
  );
}
