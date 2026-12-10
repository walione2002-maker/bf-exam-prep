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
import { calcWacc } from '../../utils/financeMath';

export function WaccCapitalVisualizer() {
  const [wd, setWd] = useState(30);
  const [wps, setWps] = useState(10);
  const [rd, setRd] = useState(9.0);
  const [rps, setRps] = useState(9.5);
  const [rs, setRs] = useState(13.0);
  const [taxRate, setTaxRate] = useState(21);

  const ws = Math.max(0, 100 - wd - wps);
  const safeWd = wd + wps > 100 ? 100 - wps : wd;

  const afterTaxDebt = rd * (1 - taxRate / 100);
  const waccVal = calcWacc({
    wd: safeWd / 100,
    rd: rd / 100,
    taxRate: taxRate / 100,
    wps: wps / 100,
    rps: rps / 100,
    ws: ws / 100,
    rs: rs / 100,
  });

  const data = useMemo(
    () => [
      {
        name: 'Pre-Tax WACC',
        Debt: Number(((safeWd / 100) * rd).toFixed(2)),
        Preferred: Number(((wps / 100) * rps).toFixed(2)),
        CommonEquity: Number(((ws / 100) * rs).toFixed(2)),
      },
      {
        name: `After-Tax (${taxRate}% Tax)`,
        Debt: Number(((safeWd / 100) * afterTaxDebt).toFixed(2)),
        Preferred: Number(((wps / 100) * rps).toFixed(2)),
        CommonEquity: Number(((ws / 100) * rs).toFixed(2)),
      },
    ],
    [safeWd, wps, ws, rd, afterTaxDebt, rps, rs, taxRate]
  );

  const taxShieldBps = ((safeWd / 100) * rd * (taxRate / 100)).toFixed(2);

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#111114] p-4 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-[#F4F4F5]">
            Interactive WACC Capital Structure &amp; 21% TCJA Tax-Shield Visualizer
          </h4>
          <p className="text-xs text-slate-500 dark:text-zinc-400">
            Notice that corporate taxes shield ONLY Debt—Accounts Payable &amp; Accruals carry 0% weight.
          </p>
        </div>

        <div className="flex items-center gap-1 bg-slate-100 dark:bg-[#09090B] p-1 rounded-lg border border-slate-200 dark:border-[#27272A]">
          {[
            { label: '0% No Tax', val: 0 },
            { label: '21% TCJA', val: 21 },
            { label: '25% Fed+State', val: 25 },
          ].map((t) => (
            <button
              key={t.val}
              type="button"
              onClick={() => setTaxRate(t.val)}
              className={`px-2.5 py-1 rounded text-xs font-mono font-semibold cursor-pointer ${
                taxRate === t.val
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-600 dark:text-zinc-400'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
        {[
          { l: 'Debt Weight w_d', v: `${safeWd}%`, min: 0, max: 75, step: 5, val: safeWd, set: setWd },
          { l: 'Pref Weight w_ps', v: `${wps}%`, min: 0, max: 25, step: 5, val: wps, set: setWps },
          { l: 'Pre-Tax r_d', v: `${rd.toFixed(1)}%`, min: 4, max: 16, step: 0.5, val: rd, set: setRd },
          { l: 'Preferred r_ps', v: `${rps.toFixed(1)}%`, min: 5, max: 15, step: 0.5, val: rps, set: setRps },
          { l: 'Common r_s', v: `${rs.toFixed(1)}%`, min: 8, max: 20, step: 0.5, val: rs, set: setRs },
        ].map((c) => (
          <div
            key={c.l}
            className="p-3 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A] space-y-1.5"
          >
            <div className="flex justify-between font-mono">
              <span className="text-slate-500 dark:text-zinc-400">{c.l}</span>
              <strong className="text-slate-900 dark:text-white">{c.v}</strong>
            </div>
            <input
              type="range"
              min={c.min}
              max={c.max}
              step={c.step}
              value={c.val}
              onChange={(e) => c.set(Number(e.target.value))}
              className="w-full accent-emerald-500"
            />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-mono tabular-nums">
        <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A]">
          <div className="text-slate-500 dark:text-zinc-400">Equity Weight w_s</div>
          <div className="text-sm font-bold text-slate-900 dark:text-white">{ws}%</div>
        </div>
        <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A]">
          <div className="text-slate-500 dark:text-zinc-400">After-Tax r_d(1-T)</div>
          <div className="text-sm font-bold text-cyan-700 dark:text-cyan-300">
            {afterTaxDebt.toFixed(2)}%
          </div>
        </div>
        <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A]">
          <div className="text-slate-500 dark:text-zinc-400">Tax Shield Saved</div>
          <div className="text-sm font-bold text-amber-700 dark:text-amber-300">
            -{taxShieldBps}%
          </div>
        </div>
        <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-500/35">
          <div className="text-emerald-700 dark:text-emerald-400">Target WACC</div>
          <div className="text-sm font-bold text-emerald-800 dark:text-emerald-300">
            {(waccVal * 100).toFixed(2)}%
          </div>
        </div>
      </div>

      <div className="h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#27272A" opacity={0.35} />
            <XAxis type="number" tick={{ fontSize: 11, fill: '#A1A1AA' }} unit="%" />
            <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: '#A1A1AA' }} width={135} />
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
            <Bar dataKey="Debt" stackId="a" fill="#06B6D4" name="Debt Component (%)" />
            <Bar dataKey="Preferred" stackId="a" fill="#F59E0B" name="Preferred Component (%)" />
            <Bar dataKey="CommonEquity" stackId="a" fill="#10B981" name="Common Equity Component (%)" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
