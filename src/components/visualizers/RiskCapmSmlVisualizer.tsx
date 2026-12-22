import { useMemo, useState } from 'react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceDot,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { capmReturn, twoAssetPortfolioSD } from '../../utils/financeMath';
import { InlineMath } from '../InlineMath';

export function RiskCapmSmlVisualizer() {
  const [view, setView] = useState<'sml' | 'diversify'>('sml');
  const [rfPct, setRfPct] = useState(6.0);
  const [rpmPct, setRpmPct] = useState(5.0);
  const [beta, setBeta] = useState(1.4);
  const [expectedPct, setExpectedPct] = useState(15.0);
  const [rho, setRho] = useState(0.2);

  const reqReturnPct = capmReturn(rfPct / 100, beta, rpmPct / 100) * 100;
  const alphaPct = expectedPct - reqReturnPct;

  const smlData = useMemo(() => {
    const pts = [];
    for (let b = 0; b <= 2.2; b += 0.2) {
      const bb = Number(b.toFixed(1));
      pts.push({
        beta: bb,
        sml: Number((rfPct + rpmPct * bb).toFixed(2)),
      });
    }
    return pts;
  }, [rfPct, rpmPct]);

  const frontierData = useMemo(() => {
    const pts = [];
    for (let w = 0; w <= 1.001; w += 0.1) {
      const sd = twoAssetPortfolioSD(w, 25, 20, rho);
      const ret = w * 16 + (1 - w) * 11;
      pts.push({
        weightA: `${Math.round(w * 100)}%`,
        sd: Number(sd.toFixed(2)),
        ret: Number(ret.toFixed(2)),
      });
    }
    return pts;
  }, [rho]);

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#111114] p-4 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-[#F4F4F5]">
            Interactive CAPM Security Market Line &amp; Diversification Lab
          </h4>
          <p className="text-xs text-slate-500 dark:text-zinc-400">
            Test parallel inflation shifts (<InlineMath latex="r_{RF}" variant="prose" />), slope shifts (<InlineMath latex="RP_M" variant="prose" />), mispriced alphas, and correlation <InlineMath latex="\rho" variant="prose" />.
          </p>
        </div>

        <div className="flex items-center gap-1 bg-slate-100 dark:bg-[#09090B] p-1 rounded-lg border border-slate-200 dark:border-[#27272A]">
          <button
            type="button"
            onClick={() => setView('sml')}
            className={`px-3 py-1 rounded text-xs font-semibold cursor-pointer ${
              view === 'sml'
                ? 'bg-white dark:bg-[#18181D] text-emerald-700 dark:text-emerald-300 shadow-2xs'
                : 'text-slate-600 dark:text-zinc-400'
            }`}
          >
            CAPM SML Shifts
          </button>
          <button
            type="button"
            onClick={() => setView('diversify')}
            className={`px-3 py-1 rounded text-xs font-semibold cursor-pointer ${
              view === 'diversify'
                ? 'bg-white dark:bg-[#18181D] text-cyan-700 dark:text-cyan-300 shadow-2xs'
                : 'text-slate-600 dark:text-zinc-400'
            }`}
          >
            Correlation Risk Curve
          </button>
        </div>
      </div>

      {view === 'sml' ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A] space-y-1.5">
              <div className="flex justify-between font-mono">
                <span className="text-slate-500 dark:text-zinc-400"><InlineMath latex="r_{RF}" variant="chip" /> (Intercept)</span>
                <strong className="text-slate-900 dark:text-white">{rfPct.toFixed(1)}%</strong>
              </div>
              <input
                type="range"
                min={1}
                max={14}
                step={0.5}
                value={rfPct}
                onChange={(e) => setRfPct(Number(e.target.value))}
                className="w-full accent-emerald-500"
              />
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A] space-y-1.5">
              <div className="flex justify-between font-mono">
                <span className="text-slate-500 dark:text-zinc-400"><InlineMath latex="RP_M" variant="chip" /> (Slope)</span>
                <strong className="text-cyan-700 dark:text-cyan-300">{rpmPct.toFixed(1)}%</strong>
              </div>
              <input
                type="range"
                min={2}
                max={12}
                step={0.5}
                value={rpmPct}
                onChange={(e) => setRpmPct(Number(e.target.value))}
                className="w-full accent-cyan-500"
              />
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A] space-y-1.5">
              <div className="flex justify-between font-mono">
                <span className="text-slate-500 dark:text-zinc-400">Stock Beta <InlineMath latex="b_i" variant="chip" /></span>
                <strong className="text-amber-700 dark:text-amber-300">{beta.toFixed(1)}</strong>
              </div>
              <input
                type="range"
                min={0.2}
                max={2.2}
                step={0.2}
                value={beta}
                onChange={(e) => setBeta(Number(e.target.value))}
                className="w-full accent-amber-500"
              />
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A] space-y-1.5">
              <div className="flex justify-between font-mono">
                <span className="text-slate-500 dark:text-zinc-400">Expected <InlineMath latex="\hat{r}" variant="chip" /></span>
                <strong className="text-violet-700 dark:text-violet-300">{expectedPct.toFixed(1)}%</strong>
              </div>
              <input
                type="range"
                min={4}
                max={28}
                step={0.5}
                value={expectedPct}
                onChange={(e) => setExpectedPct(Number(e.target.value))}
                className="w-full accent-violet-500"
              />
            </div>
          </div>

          <div
            className={`p-3 rounded-xl border text-xs font-mono flex flex-wrap items-center justify-between gap-2 tabular-nums ${
              alphaPct >= 0.05
                ? 'bg-emerald-50 dark:bg-emerald-950/25 border-emerald-300 dark:border-emerald-500/40 text-emerald-800 dark:text-emerald-300'
                : alphaPct <= -0.05
                  ? 'bg-rose-50 dark:bg-rose-950/25 border-rose-300 dark:border-rose-500/40 text-rose-800 dark:text-rose-300'
                  : 'bg-slate-50 dark:bg-[#09090B] border-slate-200 dark:border-[#27272A] text-slate-700 dark:text-zinc-300'
            }`}
          >
            <span>
              CAPM Required <InlineMath latex="r_i" variant="chip" /> = {reqReturnPct.toFixed(2)}% | Market <InlineMath latex="r_M" variant="chip" /> = {(rfPct + rpmPct).toFixed(2)}%
            </span>
            <strong>
              {alphaPct >= 0.05 ? (
                <>ABOVE SML (+{alphaPct.toFixed(2)}% <InlineMath latex="\alpha" variant="chip" />) → UNDERVALUED (BUY)</>
              ) : alphaPct <= -0.05 ? (
                <>BELOW SML ({alphaPct.toFixed(2)}% <InlineMath latex="\alpha" variant="chip" />) → OVERVALUED (SELL)</>
              ) : (
                'ON SML → FAIR EQUILIBRIUM'
              )}
            </strong>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={smlData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272A" opacity={0.35} />
                <XAxis dataKey="beta" tick={{ fontSize: 11, fill: '#A1A1AA' }} label={{ value: 'Beta (b)', position: 'insideBottom', offset: -2, fill: '#A1A1AA', fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11, fill: '#A1A1AA' }} unit="%" domain={[0, 32]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#111114',
                    border: '1px solid #27272A',
                    borderRadius: '8px',
                    fontSize: '12px',
                    color: '#F4F4F5',
                  }}
                />
                <Line type="monotone" dataKey="sml" stroke="#10B981" strokeWidth={2.5} dot={false} name="Security Market Line (%)" />
                <ReferenceDot x={Number(beta.toFixed(1))} y={expectedPct} r={6} fill={alphaPct >= 0 ? '#06B6D4' : '#F43F5E'} stroke="#fff" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </>
      ) : (
        <>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A] space-y-1.5 text-xs">
            <div className="flex justify-between font-mono">
              <span className="text-slate-500 dark:text-zinc-400">
                Pairwise Correlation <InlineMath latex="\rho" variant="chip" /> (Asset A <InlineMath latex="\sigma" variant="chip" />=25%, Asset B <InlineMath latex="\sigma" variant="chip" />=20%)
              </span>
              <strong className="text-cyan-700 dark:text-cyan-300"><InlineMath latex="\rho" variant="chip" /> = {rho.toFixed(2)}</strong>
            </div>
            <input
              type="range"
              min={-1}
              max={1}
              step={0.1}
              value={rho}
              onChange={(e) => setRho(Number(e.target.value))}
              className="w-full accent-cyan-500"
            />
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={frontierData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272A" opacity={0.35} />
                <XAxis dataKey="weightA" tick={{ fontSize: 11, fill: '#A1A1AA' }} />
                <YAxis tick={{ fontSize: 11, fill: '#A1A1AA' }} unit="%" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#111114',
                    border: '1px solid #27272A',
                    borderRadius: '8px',
                    fontSize: '12px',
                    color: '#F4F4F5',
                  }}
                />
                <Line type="monotone" dataKey="sd" stroke="#06B6D4" strokeWidth={2.5} name="Portfolio Risk σ_p (%)" />
                <Line type="monotone" dataKey="ret" stroke="#10B981" strokeWidth={2} name="Expected Return (%)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </div>
  );
}
