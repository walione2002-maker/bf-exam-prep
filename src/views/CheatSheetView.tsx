import { Calculator, PlayCircle, Table2 } from 'lucide-react';
import { MathBlock } from '../components/MathBlock';
import {
  CALCULATOR_CHECKLIST_ROWS,
  CHEAT_SHEET_CARDS,
} from '../data/modules/cheatSheetData';

interface CheatSheetViewProps {
  onOpenPresetInCalc: (preset: {
    tab: 'tvm' | 'cf' | 'wacc';
    payload: Record<string, unknown>;
  }) => void;
}

export function CheatSheetView({ onOpenPresetInCalc }: CheatSheetViewProps) {
  return (
    <div className="max-w-4xl mx-auto min-w-0 space-y-6 sm:space-y-8 pb-16">
      <div className="rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#111114] p-4 sm:p-7 space-y-2.5">
        <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-xs font-mono uppercase tracking-wider">
          <Calculator className="w-4 h-4" />
          Rapid Revision · Appendix C Equations &amp; BA II Plus Guide
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-[#F4F4F5]">
          Last-Night Formula Sheet &amp; Calculator Playbook
        </h2>
        <p className="text-[15.5px] text-slate-600 dark:text-zinc-300 max-w-3xl leading-[1.7]">
          Review every verified equation from Brigham &amp; Ehrhardt 16e Appendix C and BA II Plus keystrokes before walking into your 3-hour exam. Click{' '}
          <strong className="text-emerald-700 dark:text-emerald-300">Load in Calc</strong>{' '}
          on any card to test numbers live!
        </p>
      </div>

      {/* BA II Plus Calculator Keystroke Table */}
      <div className="rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#111114] overflow-hidden">
        <div className="px-5 py-3.5 bg-slate-100/80 dark:bg-[#16161B] border-b border-slate-200 dark:border-[#27272A] flex items-center gap-2">
          <Table2 className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
          <h3 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-[#F4F4F5]">
            BA II Plus Keystroke &amp; Trap Checklist
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-[#27272A] bg-slate-50 dark:bg-[#0D0D10] text-slate-600 dark:text-zinc-400 font-mono text-xs">
                <th className="px-4 py-3">Problem Type</th>
                <th className="px-4 py-3">BA II Plus Keystrokes</th>
                <th className="px-4 py-3">Critical Trap to Watch</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-[#27272A]">
              {CALCULATOR_CHECKLIST_ROWS.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-[#16161B]/60">
                  <td className="px-4 py-3 font-mono text-xs sm:text-sm font-semibold text-slate-900 dark:text-[#F4F4F5]">
                    {row.topic}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-emerald-700 dark:text-emerald-400">
                    {row.keystrokes}
                  </td>
                  <td className="px-4 py-3 text-xs sm:text-sm text-amber-800 dark:text-amber-200/90 leading-relaxed">
                    {row.trapToWatch}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* KaTeX Formula Cards */}
      <div className="space-y-6">
        {CHEAT_SHEET_CARDS.map((card) => (
          <div
            key={card.id}
            className="rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#111114] overflow-hidden flex flex-col"
          >
            <div className="px-5 py-3.5 bg-slate-100/80 dark:bg-[#16161B] border-b border-slate-200 dark:border-[#27272A] flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-base font-semibold text-slate-900 dark:text-[#F4F4F5]">
                    {card.title}
                  </h3>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                    {card.badge}
                  </span>
                </div>
                <p className="text-sm text-slate-600 dark:text-zinc-300 mt-1 leading-relaxed">
                  {card.description}
                </p>
              </div>

              {card.calcPreset && (
                <button
                  type="button"
                  onClick={() =>
                    onOpenPresetInCalc({
                      tab: card.calcPreset!.tab,
                      payload: card.calcPreset!.payload,
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-500/15 dark:hover:bg-emerald-500/25 border border-emerald-200 dark:border-emerald-500/35 text-xs font-semibold text-emerald-700 dark:text-emerald-200 cursor-pointer"
                >
                  <PlayCircle className="w-3.5 h-3.5" />
                  <span>{card.calcPreset.label}</span>
                </button>
              )}
            </div>

            <div className="p-4 sm:p-5 space-y-3 bg-slate-50/50 dark:bg-[#09090B]">
              {card.formulas.map((f, fi) => (
                <div
                  key={fi}
                  className="p-3 rounded-xl bg-white dark:bg-[#111114] border border-slate-200 dark:border-[#27272A] space-y-1"
                >
                  <div className="text-[11px] font-mono font-bold text-cyan-700 dark:text-cyan-400">
                    {f.label}
                  </div>
                  <div className="overflow-x-auto">
                    <MathBlock latex={f.latex} display />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
