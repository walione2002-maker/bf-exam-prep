import { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  buildAmortizationSchedule,
  effRate,
  fvAnnuity,
  pvAnnuity,
} from '../../utils/financeMath';
import { InlineMath } from '../InlineMath';

export function TvmTimelineVisualizer() {
  const [mode, setMode] = useState<'annuity' | 'amort'>('annuity');
  const [amount, setAmount] = useState(5000);
  const [ratePct, setRatePct] = useState(8);
  const [years, setYears] = useState(8);
  const [freq, setFreq] = useState(1);
  const [due, setDue] = useState(false);

  const r = ratePct / 100;
  const earPct = effRate(r, freq) * 100;
  const fva = fvAnnuity(amount, r, years, due);
  const pva = pvAnnuity(amount, r, years, due);

  const annuitySeries = useMemo(() => {
    const data: { year: string; Principal: number; InterestEarned: number }[] = [];
    for (let t = 1; t <= years; t++) {
      const total = fvAnnuity(amount, r, t, due);
      const contrib = amount * t;
      data.push({
        year: `Yr ${t}`,
        Principal: Math.round(contrib),
        InterestEarned: Math.round(Math.max(0, total - contrib)),
      });
    }
    return data;
  }, [amount, r, years, due]);

  const amortSeries = useMemo(() => {
    const rows = buildAmortizationSchedule(amount * 5, r, years);
    return rows.map((row) => ({
      year: `Yr ${row.period}`,
      PrincipalPaid: Math.round(row.principal),
      InterestPaid: Math.round(row.interest),
      Balance: Math.round(row.endBalance),
    }));
  }, [amount, r, years]);

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#111114] p-4 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-[#F4F4F5]">
            Interactive TVM Compounding &amp; Loan Amortization Explorer
          </h4>
          <p className="text-xs text-slate-500 dark:text-zinc-400">
            Watch interest-on-interest accelerate, compare Period-End (Ordinary) vs. Period-Start (Due), and inspect EAR vs. APR.
          </p>
        </div>

        <div className="flex items-center gap-1 bg-slate-100 dark:bg-[#09090B] p-1 rounded-lg border border-slate-200 dark:border-[#27272A]">
          <button
            type="button"
            onClick={() => setMode('annuity')}
            className={`px-3 py-1 rounded text-xs font-semibold cursor-pointer ${
              mode === 'annuity'
                ? 'bg-white dark:bg-[#18181D] text-emerald-700 dark:text-emerald-300 shadow-2xs'
                : 'text-slate-600 dark:text-zinc-400'
            }`}
          >
            Annuity Growth
          </button>
          <button
            type="button"
            onClick={() => setMode('amort')}
            className={`px-3 py-1 rounded text-xs font-semibold cursor-pointer ${
              mode === 'amort'
                ? 'bg-white dark:bg-[#18181D] text-cyan-700 dark:text-cyan-300 shadow-2xs'
                : 'text-slate-600 dark:text-zinc-400'
            }`}
          >
            Loan Amortization
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
        <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A] space-y-1.5">
          <div className="flex justify-between font-mono">
            <span className="text-slate-500 dark:text-zinc-400">
              {mode === 'annuity' ? 'Annual PMT' : 'Loan ÷ 5 Base'}
            </span>
            <strong className="text-slate-900 dark:text-white tabular-nums">
              ${(mode === 'annuity' ? amount : amount * 5).toLocaleString()}
            </strong>
          </div>
          <input
            type="range"
            min={1000}
            max={20000}
            step={500}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-full accent-emerald-500"
          />
        </div>

        <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A] space-y-1.5">
          <div className="flex justify-between font-mono">
            <span className="text-slate-500 dark:text-zinc-400">Rate (<InlineMath latex="I_{\text{NOM}}" variant="chip" />)</span>
            <strong className="text-cyan-700 dark:text-cyan-300 tabular-nums">
              {ratePct}%
            </strong>
          </div>
          <input
            type="range"
            min={2}
            max={20}
            step={0.5}
            value={ratePct}
            onChange={(e) => setRatePct(Number(e.target.value))}
            className="w-full accent-cyan-500"
          />
        </div>

        <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A] space-y-1.5">
          <div className="flex justify-between font-mono">
            <span className="text-slate-500 dark:text-zinc-400">Years (<InlineMath latex="N" variant="chip" />)</span>
            <strong className="text-slate-900 dark:text-white tabular-nums">
              {years} yrs
            </strong>
          </div>
          <input
            type="range"
            min={3}
            max={15}
            step={1}
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
            className="w-full accent-emerald-500"
          />
        </div>

        <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A] space-y-1.5">
          <div className="flex items-center justify-between font-mono">
            <span className="text-slate-500 dark:text-zinc-400">Mode / Freq <InlineMath latex="M" variant="chip" /></span>
            {mode === 'annuity' ? (
              <button
                type="button"
                onClick={() => setDue((d) => !d)}
                className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${
                  due
                    ? 'bg-violet-600 text-white'
                    : 'bg-slate-200 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300'
                }`}
              >
                {due ? 'Start (Due)' : 'End (Ord)'}
              </button>
            ) : (
              <span className="text-amber-600 dark:text-amber-300">Annual</span>
            )}
          </div>
          <div className="flex items-center gap-1 pt-0.5">
            {[1, 2, 4, 12].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setFreq(m)}
                className={`flex-1 py-1 rounded text-[10px] font-mono cursor-pointer ${
                  freq === m
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white dark:bg-[#111114] text-slate-600 dark:text-zinc-400 border border-slate-200 dark:border-[#27272A]'
                }`}
              >
                M={m}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-mono tabular-nums">
        <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A]">
          <div className="text-slate-500 dark:text-zinc-400">Annuity PV</div>
          <div className="text-sm font-bold text-slate-900 dark:text-white">
            ${pva.toLocaleString(undefined, { maximumFractionDigits: 2 })}
          </div>
        </div>
        <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A]">
          <div className="text-slate-500 dark:text-zinc-400">Annuity FV</div>
          <div className="text-sm font-bold text-emerald-700 dark:text-emerald-400">
            ${fva.toLocaleString(undefined, { maximumFractionDigits: 2 })}
          </div>
        </div>
        <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A]">
          <div className="text-slate-500 dark:text-zinc-400"><InlineMath latex="I_{\text{PER}} = I_{\text{NOM}}/M" variant="chip" /></div>
          <div className="text-sm font-bold text-cyan-700 dark:text-cyan-300">
            {(ratePct / freq).toFixed(3)}%
          </div>
        </div>
        <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A]">
          <div className="text-slate-500 dark:text-zinc-400">EAR (<InlineMath latex="M" variant="chip" />={freq})</div>
          <div className="text-sm font-bold text-amber-700 dark:text-amber-300">
            {earPct.toFixed(3)}%
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          {mode === 'annuity' ? (
            <BarChart data={annuitySeries}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272A" opacity={0.35} />
              <XAxis dataKey="year" tick={{ fontSize: 11, fill: '#A1A1AA' }} />
              <YAxis tick={{ fontSize: 11, fill: '#A1A1AA' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#111114',
                  border: '1px solid #27272A',
                  borderRadius: '8px',
                  fontSize: '12px',
                  color: '#F4F4F5',
                }}
              />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Bar dataKey="Principal" stackId="a" fill="#06B6D4" name="Contributions ($)" />
              <Bar dataKey="InterestEarned" stackId="a" fill="#10B981" name="Compounded Interest ($)" />
            </BarChart>
          ) : (
            <BarChart data={amortSeries}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272A" opacity={0.35} />
              <XAxis dataKey="year" tick={{ fontSize: 11, fill: '#A1A1AA' }} />
              <YAxis tick={{ fontSize: 11, fill: '#A1A1AA' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#111114',
                  border: '1px solid #27272A',
                  borderRadius: '8px',
                  fontSize: '12px',
                  color: '#F4F4F5',
                }}
              />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Bar dataKey="PrincipalPaid" stackId="a" fill="#10B981" name="Principal Repaid ($)" />
              <Bar dataKey="InterestPaid" stackId="a" fill="#F59E0B" name="Interest Paid ($)" />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
}
