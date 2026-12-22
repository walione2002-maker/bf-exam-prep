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
import { nonconstantDividendPrice } from '../../utils/financeMath';
import { InlineMath } from '../InlineMath';

export function StockValuationVisualizer() {
  const [d0, setD0] = useState(1.15);
  const [gShort, setGShort] = useState(15);
  const [yearsShort, setYearsShort] = useState(3);
  const [gLong, setGLong] = useState(6);
  const [rs, setRs] = useState(12);

  const valid = rs > gLong;

  const result = useMemo(() => {
    if (!valid) return null;
    const gArr = Array.from({ length: yearsShort }, () => gShort / 100);
    return nonconstantDividendPrice(d0, gArr, gLong / 100, rs / 100);
  }, [d0, gShort, yearsShort, gLong, rs, valid]);

  const chartData = useMemo(() => {
    if (!result) return [];
    return result.dividends.map((div, idx) => {
      const t = idx + 1;
      const pvDiv = div / Math.pow(1 + rs / 100, t);
      const pvHor = t === result.dividends.length ? result.pvHorizon : 0;
      return {
        year: `Year ${t}`,
        PV_Dividend: Number(pvDiv.toFixed(2)),
        PV_HorizonPrice: Number(pvHor.toFixed(2)),
      };
    });
  }, [result, rs]);

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#111114] p-4 sm:p-6 space-y-5">
      <div>
        <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-[#F4F4F5]">
          Interactive Multistage Dividend &amp; Horizon Price Visualizer
        </h4>
        <p className="text-xs text-slate-500 dark:text-zinc-400">
          See how much of today’s intrinsic stock price <InlineMath latex="\hat{P}_0" variant="prose" /> comes from early dividends vs. the terminal Horizon Value <InlineMath latex="\hat{P}_N" variant="prose" />.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
        {[
          { l: 'Last Div ', sym: 'D_0', v: `$${d0.toFixed(2)}`, min: 0.5, max: 5, step: 0.05, val: d0, set: setD0 },
          { l: 'Supernormal ', sym: 'g_s', v: `${gShort}%`, min: 0, max: 35, step: 1, val: gShort, set: setGShort },
          { l: 'Horizon Year ', sym: 'N', v: `${yearsShort} yrs`, min: 1, max: 5, step: 1, val: yearsShort, set: setYearsShort },
          { l: 'Constant ', sym: 'g_L', v: `${gLong}%`, min: 1, max: 10, step: 0.5, val: gLong, set: setGLong },
          { l: 'Required ', sym: 'r_s', v: `${rs}%`, min: 7, max: 20, step: 0.5, val: rs, set: setRs },
        ].map((ctrl) => (
          <div
            key={ctrl.sym}
            className="p-3 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A] space-y-1.5"
          >
            <div className="flex justify-between font-mono">
              <span className="text-slate-500 dark:text-zinc-400">
                {ctrl.l}
                <InlineMath latex={ctrl.sym} variant="chip" />
              </span>
              <strong className="text-slate-900 dark:text-white">{ctrl.v}</strong>
            </div>
            <input
              type="range"
              min={ctrl.min}
              max={ctrl.max}
              step={ctrl.step}
              value={ctrl.val}
              onChange={(e) => ctrl.set(Number(e.target.value))}
              className="w-full accent-emerald-500"
            />
          </div>
        ))}
      </div>

      {!valid ? (
        <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-300 dark:border-rose-500/40 text-xs font-mono text-rose-700 dark:text-rose-300">
          Model Breakdown: Constant growth <InlineMath latex="g_L" variant="chip" /> ({gLong}%) must be strictly less than required return <InlineMath latex="r_s" variant="chip" /> ({rs}%)! Otherwise <InlineMath latex="\hat{P}_N \to \infty" variant="chip" />.
        </div>
      ) : (
        result && (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-mono tabular-nums">
              <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A]">
                <div className="text-slate-500 dark:text-zinc-400">Horizon <InlineMath latex={`\\hat{P}_${yearsShort}`} variant="chip" /></div>
                <div className="text-sm font-bold text-cyan-700 dark:text-cyan-300">
                  ${result.horizonValue.toFixed(2)}
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A]">
                <div className="text-slate-500 dark:text-zinc-400">PV(Divs 1..{yearsShort})</div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  ${result.pvDividends.toFixed(2)}
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A]">
                <div className="text-slate-500 dark:text-zinc-400">PV(Horizon <InlineMath latex={`\\hat{P}_${yearsShort}`} variant="chip" />)</div>
                <div className="text-sm font-bold text-violet-700 dark:text-violet-300">
                  ${result.pvHorizon.toFixed(2)}
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-500/35">
                <div className="text-emerald-700 dark:text-emerald-400">Intrinsic <InlineMath latex="\hat{P}_0" variant="chip" /></div>
                <div className="text-sm font-bold text-emerald-800 dark:text-emerald-300">
                  ${result.intrinsicPrice.toFixed(2)}
                </div>
              </div>
            </div>

            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272A" opacity={0.35} />
                  <XAxis dataKey="year" tick={{ fontSize: 11, fill: '#A1A1AA' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#A1A1AA' }} unit="$" />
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
                  <Bar dataKey="PV_Dividend" stackId="a" fill="#10B981" name="PV of Year Dividend ($)" />
                  <Bar dataKey="PV_HorizonPrice" stackId="a" fill="#8B5CF6" name="PV of Horizon Value ($)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </>
        )
      )}
    </div>
  );
}
