import { useEffect, useMemo, useState } from 'react';
import { Calculator, Plus, Trash2, X } from 'lucide-react';
import {
  allIRRs,
  buildAmortizationSchedule,
  calcWacc,
  capmReturn,
  constantGrowthPrice,
  discountedPaybackPeriod,
  effRate,
  equivalentAnnualAnnuity,
  irr,
  mirr,
  npv,
  paybackPeriod,
  profitabilityIndex,
  tvmFV,
  tvmPMT,
  tvmPV,
  tvmPeriods,
  tvmRate,
} from '../utils/financeMath';

interface FinancialCalcDrawerProps {
  open: boolean;
  onClose: () => void;
  preset?: {
    tab: 'tvm' | 'cf' | 'wacc';
    payload?: Record<string, unknown>;
  } | null;
}

type CalcTab = 'tvm' | 'cf' | 'wacc';

export function FinancialCalcDrawer({
  open,
  onClose,
  preset,
}: FinancialCalcDrawerProps) {
  const [tab, setTab] = useState<CalcTab>('tvm');

  // TVM State (Manual Algebraic Solver)
  const [nVal, setNVal] = useState('10');
  const [iyVal, setIyVal] = useState('8');
  const [pvVal, setPvVal] = useState('-1000');
  const [pmtVal, setPmtVal] = useState('0');
  const [fvVal, setFvVal] = useState('2158.92');
  const [pyVal, setPyVal] = useState('1');
  const [isBgn, setIsBgn] = useState(false);
  const [solveTarget, setSolveTarget] = useState<'N' | 'I' | 'PV' | 'PMT' | 'FV'>('FV');
  const [tvmSolvedMsg, setTvmSolvedMsg] = useState<string | null>(null);
  const [showAmort, setShowAmort] = useState(false);

  // CF / Capital Budgeting State
  const [cfWacc, setCfWacc] = useState('10');
  const [cfList, setCfList] = useState<string[]>([
    '-10000',
    '1600',
    '2364',
    '2469',
    '8400',
  ]);

  // CAPM / Stock / WACC State
  const [rf, setRf] = useState('5.6');
  const [rpm, setRpm] = useState('6.0');
  const [beta, setBeta] = useState('1.2');
  const [d0, setD0] = useState('2.40');
  const [gPct, setGPct] = useState('5.0');
  const [wd, setWd] = useState('30');
  const [rd, setRd] = useState('8.0');
  const [taxRate, setTaxRate] = useState('21');
  const [wps, setWps] = useState('10');
  const [rps, setRps] = useState('9.0');
  const [ws, setWs] = useState('60');

  useEffect(() => {
    if (!preset) return;
    setTab(preset.tab);
    const p = preset.payload ?? {};
    if (preset.tab === 'tvm') {
      if (p.n !== undefined) setNVal(String(p.n));
      if (p.iy !== undefined) setIyVal(String(p.iy));
      if (p.pv !== undefined) setPvVal(String(p.pv));
      if (p.pmt !== undefined) setPmtVal(String(p.pmt));
      if (p.fv !== undefined) setFvVal(String(p.fv));
      if (p.py !== undefined) setPyVal(String(p.py));
      if (p.bgn !== undefined) setIsBgn(Boolean(p.bgn));
      setTvmSolvedMsg(null);
    } else if (preset.tab === 'cf') {
      if (p.wacc !== undefined) setCfWacc(String(p.wacc));
      if (Array.isArray(p.cfs)) setCfList(p.cfs.map(String));
    } else if (preset.tab === 'wacc') {
      if (p.rf !== undefined) setRf(String(p.rf));
      if (p.rpm !== undefined) setRpm(String(p.rpm));
      if (p.beta !== undefined) setBeta(String(p.beta));
      if (p.wd !== undefined) setWd(String(p.wd));
      if (p.rd !== undefined) setRd(String(p.rd));
      if (p.tax !== undefined) setTaxRate(String(p.tax));
      if (p.wps !== undefined) setWps(String(p.wps));
      if (p.rps !== undefined) setRps(String(p.rps));
      if (p.ws !== undefined) setWs(String(p.ws));
    }
  }, [preset]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const py = Math.max(1, Number(pyVal) || 1);
  const periodicRate = (Number(iyVal) || 0) / 100 / py;
  const earPct = effRate((Number(iyVal) || 0) / 100, py) * 100;

  const solveTVM = (target: 'N' | 'I' | 'PV' | 'PMT' | 'FV') => {
    setSolveTarget(target);
    const N = Number(nVal) || 0;
    const PV = Number(pvVal) || 0;
    const PMT = Number(pmtVal) || 0;
    const FV = Number(fvVal) || 0;
    const r = periodicRate;

    if (target === 'FV') {
      const res = tvmFV(N, r, PV, PMT, isBgn);
      setFvVal(res.toFixed(2));
      setTvmSolvedMsg(`FV = $${res.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`);
    } else if (target === 'PV') {
      const res = tvmPV(N, r, PMT, FV, isBgn);
      setPvVal(res.toFixed(2));
      setTvmSolvedMsg(`PV = $${res.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`);
    } else if (target === 'PMT') {
      const res = tvmPMT(N, r, PV, FV, isBgn);
      setPmtVal(res.toFixed(2));
      setTvmSolvedMsg(`PMT = $${res.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`);
    } else if (target === 'I') {
      const perR = tvmRate(N, PV, PMT, FV, isBgn);
      if (Number.isFinite(perR)) {
        const nom = perR * py * 100;
        setIyVal(nom.toFixed(4));
        setTvmSolvedMsg(`Nominal Annual Rate = ${nom.toFixed(4)}% (Periodic I_per = ${(perR * 100).toFixed(4)}%)`);
      } else {
        setTvmSolvedMsg('No valid interest rate (check PV/PMT/FV outflow vs inflow signs!)');
      }
    } else if (target === 'N') {
      const res = tvmPeriods(r, PV, PMT, FV, isBgn);
      if (Number.isFinite(res)) {
        setNVal(res.toFixed(2));
        setTvmSolvedMsg(`N = ${res.toFixed(2)} periods (${(res / py).toFixed(2)} yrs)`);
      } else {
        setTvmSolvedMsg('Invalid N (check cash flow signs!)');
      }
    }
  };

  const amortRows = useMemo(() => {
    const N = Math.min(60, Math.max(1, Math.round(Number(nVal) || 0)));
    const prin = Math.abs(Number(pvVal) || 0);
    if (prin <= 0 || periodicRate < 0) return [];
    return buildAmortizationSchedule(prin, periodicRate, N);
  }, [nVal, pvVal, periodicRate]);

  // CF metrics
  const numericCfs = useMemo(() => cfList.map((x) => Number(x) || 0), [cfList]);
  const waccDec = (Number(cfWacc) || 0) / 100;
  const cfMetrics = useMemo(() => {
    const npvVal = npv(waccDec, numericCfs);
    const roots = allIRRs(numericCfs);
    const irrVal = irr(numericCfs);
    const mirrVal = mirr(numericCfs, waccDec, waccDec);
    const piVal = profitabilityIndex(waccDec, numericCfs);
    const pbVal = paybackPeriod(numericCfs);
    const dpbVal = discountedPaybackPeriod(waccDec, numericCfs);
    const eaaVal = equivalentAnnualAnnuity(npvVal, waccDec, Math.max(1, numericCfs.length - 1));
    return { npvVal, roots, irrVal, mirrVal, piVal, pbVal, dpbVal, eaaVal };
  }, [numericCfs, waccDec]);

  // CAPM / Stock / WACC metrics
  const rsCapm = capmReturn((Number(rf) || 0) / 100, Number(beta) || 0, (Number(rpm) || 0) / 100);
  const gDec = (Number(gPct) || 0) / 100;
  const d1 = (Number(d0) || 0) * (1 + gDec);
  const gordonP0 = constantGrowthPrice(d1, rsCapm, gDec);
  const waccRes = calcWacc({
    wd: (Number(wd) || 0) / 100,
    rd: (Number(rd) || 0) / 100,
    taxRate: (Number(taxRate) || 0) / 100,
    wps: (Number(wps) || 0) / 100,
    rps: (Number(rps) || 0) / 100,
    ws: (Number(ws) || 0) / 100,
    rs: rsCapm,
  });

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-slate-900/40 dark:bg-black/70 backdrop-blur-xs"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-2xl h-dvh bg-slate-50 dark:bg-[#0B0B0E] border-l border-slate-200 dark:border-[#27272A] shadow-2xl flex flex-col pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]">
        {/* Top Header */}
        <div className="min-h-14 px-4 py-2.5 border-b border-slate-200 dark:border-[#27272A] flex items-center justify-between gap-2 bg-white dark:bg-[#111114] shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <Calculator className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <div className="min-w-0">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-[#F4F4F5] truncate">
                Manual Formula Verifier &amp; Cash Flow Lab
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-zinc-400 truncate">
                Check Handwritten TVM Algebra, NPV / IRR / MIRR &amp; CAPM / WACC
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="min-w-[40px] min-h-[40px] p-2 rounded-lg bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-[#27272A] text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-[#F4F4F5] flex items-center justify-center shrink-0 cursor-pointer"
            aria-label="Close formula lab"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Tabs */}
        <div className="px-4 py-2.5 bg-white dark:bg-[#111114] border-b border-slate-200 dark:border-[#27272A] flex items-center gap-1.5 shrink-0">
          {[
            { id: 'tvm' as const, label: 'TVM Equations + Amort' },
            { id: 'cf' as const, label: 'CF / NPV / IRR / MIRR' },
            { id: 'wacc' as const, label: 'CAPM, Gordon & WACC' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                tab === t.id
                  ? 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-500/40'
                  : 'text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto overscroll-contain p-4 space-y-5">
          {tab === 'tvm' && (
            <div className="space-y-4">
              <div className="p-3 rounded-xl bg-slate-100/70 dark:bg-[#141418] border border-slate-200 dark:border-zinc-800 text-xs text-slate-700 dark:text-zinc-300 leading-relaxed">
                <strong>Formula Sign Convention:</strong> Outflows (deposits/investments) are negative (e.g.{' '}
                <code>-1000</code>), inflows (loans/payouts) are positive (e.g. <code>+25000</code>). Click{' '}
                <strong>Solve</strong> on any variable to verify your manual algebra!
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { key: 'N' as const, label: 'N (Total Periods = Years × M)', val: nVal, set: setNVal },
                  { key: 'I' as const, label: 'I_nom (Nominal Annual %)', val: iyVal, set: setIyVal },
                  { key: 'PV' as const, label: 'PV (Present Value)', val: pvVal, set: setPvVal },
                  { key: 'PMT' as const, label: 'PMT (Periodic Payment)', val: pmtVal, set: setPmtVal },
                  { key: 'FV' as const, label: 'FV (Future Value)', val: fvVal, set: setFvVal },
                ].map((f) => (
                  <div
                    key={f.key}
                    className={`p-3 rounded-xl border ${
                      solveTarget === f.key && tvmSolvedMsg
                        ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-500/40'
                        : 'bg-white dark:bg-[#111114] border-slate-200 dark:border-[#27272A]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-[11px] font-mono font-semibold text-slate-600 dark:text-zinc-400">
                        {f.label}
                      </label>
                      <button
                        type="button"
                        onClick={() => solveTVM(f.key)}
                        className="px-2 py-0.5 rounded bg-emerald-600 hover:bg-emerald-500 text-[10px] font-mono font-bold text-white cursor-pointer"
                      >
                        Solve {f.key}
                      </button>
                    </div>
                    <input
                      type="number"
                      step="any"
                      value={f.val}
                      onChange={(e) => f.set(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A] text-sm font-mono tabular-nums text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                ))}

                <div className="p-3 rounded-xl bg-white dark:bg-[#111114] border border-slate-200 dark:border-[#27272A] space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-[11px] font-mono font-semibold text-slate-600 dark:text-zinc-400">
                      Compounding Freq (M/yr)
                    </label>
                    <button
                      type="button"
                      onClick={() => setIsBgn((b) => !b)}
                      className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold border cursor-pointer ${
                        isBgn
                          ? 'bg-violet-100 dark:bg-violet-500/20 text-violet-800 dark:text-violet-300 border-violet-300 dark:border-violet-500/40'
                          : 'bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300 border-slate-200 dark:border-zinc-700'
                      }`}
                    >
                      {isBgn ? 'Start (Due ×(1+I))' : 'End (Ordinary)'}
                    </button>
                  </div>
                  <select
                    value={pyVal}
                    onChange={(e) => setPyVal(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A] text-sm font-mono text-slate-900 dark:text-white"
                  >
                    <option value="1">1 (Annual)</option>
                    <option value="2">2 (Semiannual)</option>
                    <option value="4">4 (Quarterly)</option>
                    <option value="12">12 (Monthly)</option>
                    <option value="365">365 (Daily)</option>
                  </select>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white dark:bg-[#111114] border border-slate-200 dark:border-[#27272A] flex flex-wrap items-center justify-between gap-2 text-xs font-mono tabular-nums">
                <span className="text-slate-600 dark:text-zinc-400">
                  Periodic Rate I_PER:{' '}
                  <strong className="text-cyan-700 dark:text-cyan-300">
                    {(periodicRate * 100).toFixed(4)}%
                  </strong>
                </span>
                <span className="text-slate-600 dark:text-zinc-400">
                  Effective Annual Rate (EAR):{' '}
                  <strong className="text-emerald-700 dark:text-emerald-400">
                    {earPct.toFixed(4)}%
                  </strong>
                </span>
              </div>

              {tvmSolvedMsg && (
                <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/25 border border-emerald-300 dark:border-emerald-500/45 text-sm font-mono font-bold text-emerald-800 dark:text-emerald-300">
                  Result: {tvmSolvedMsg}
                </div>
              )}

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setShowAmort((s) => !s)}
                  className="px-3 py-2 rounded-lg bg-slate-200/70 dark:bg-[#18181D] text-xs font-semibold text-slate-800 dark:text-zinc-200 cursor-pointer"
                >
                  {showAmort ? 'Hide Amortization Schedule' : 'Generate Loan Amortization Schedule (from |PV|, N, I_PER)'}
                </button>
              </div>

              {showAmort && amortRows.length > 0 && (
                <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-[#27272A]">
                  <table className="w-full text-left text-xs font-mono tabular-nums">
                    <thead>
                      <tr className="bg-slate-100 dark:bg-[#16161B] border-b border-slate-200 dark:border-[#27272A] text-slate-600 dark:text-zinc-400">
                        <th className="px-2.5 py-2">Per</th>
                        <th className="px-2.5 py-2">Beg Bal</th>
                        <th className="px-2.5 py-2">PMT</th>
                        <th className="px-2.5 py-2">Interest</th>
                        <th className="px-2.5 py-2">Principal</th>
                        <th className="px-2.5 py-2">End Bal</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-[#27272A] bg-white dark:bg-[#111114]">
                      {amortRows.map((row) => (
                        <tr key={row.period}>
                          <td className="px-2.5 py-1.5">{row.period}</td>
                          <td className="px-2.5 py-1.5">${row.beginBalance.toFixed(2)}</td>
                          <td className="px-2.5 py-1.5">${row.payment.toFixed(2)}</td>
                          <td className="px-2.5 py-1.5 text-amber-700 dark:text-amber-300">
                            ${row.interest.toFixed(2)}
                          </td>
                          <td className="px-2.5 py-1.5 text-emerald-700 dark:text-emerald-400">
                            ${row.principal.toFixed(2)}
                          </td>
                          <td className="px-2.5 py-1.5">${row.endBalance.toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {tab === 'cf' && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-xl bg-white dark:bg-[#111114] border border-slate-200 dark:border-[#27272A] flex flex-wrap items-center justify-between gap-3">
                <label className="text-xs font-mono font-semibold text-slate-600 dark:text-zinc-300">
                  Discount Rate / WACC (%)
                </label>
                <input
                  type="number"
                  step="any"
                  value={cfWacc}
                  onChange={(e) => setCfWacc(e.target.value)}
                  className="w-32 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A] text-sm font-mono tabular-nums text-slate-900 dark:text-white"
                />
              </div>

              <div className="space-y-2">
                {cfList.map((cf, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="w-16 text-xs font-mono text-slate-500 dark:text-zinc-400">
                      CF{idx}
                    </span>
                    <input
                      type="number"
                      step="any"
                      value={cf}
                      onChange={(e) => {
                        const next = [...cfList];
                        next[idx] = e.target.value;
                        setCfList(next);
                      }}
                      className="flex-1 px-3 py-2 rounded-lg bg-white dark:bg-[#111114] border border-slate-200 dark:border-[#27272A] text-sm font-mono tabular-nums text-slate-900 dark:text-white"
                    />
                    {cfList.length > 2 && (
                      <button
                        type="button"
                        onClick={() => setCfList(cfList.filter((_, i) => i !== idx))}
                        className="p-2 rounded-lg text-slate-400 hover:text-rose-500 cursor-pointer"
                        aria-label={`Remove CF${idx}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => setCfList([...cfList, '0'])}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-200/70 dark:bg-[#18181D] text-xs font-semibold text-slate-700 dark:text-zinc-200 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Cash Flow Period
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs font-mono tabular-nums">
                {[
                  {
                    k: 'NPV',
                    v: `$${cfMetrics.npvVal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
                    cls: cfMetrics.npvVal >= 0 ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400',
                  },
                  {
                    k: 'IRR',
                    v: Number.isFinite(cfMetrics.irrVal) ? `${(cfMetrics.irrVal * 100).toFixed(2)}%` : 'None',
                    cls: 'text-cyan-700 dark:text-cyan-300',
                  },
                  {
                    k: 'MIRR',
                    v: Number.isFinite(cfMetrics.mirrVal) ? `${(cfMetrics.mirrVal * 100).toFixed(2)}%` : 'N/A',
                    cls: 'text-violet-700 dark:text-violet-300',
                  },
                  {
                    k: 'Profitability Index',
                    v: Number.isFinite(cfMetrics.piVal) ? cfMetrics.piVal.toFixed(3) : 'N/A',
                    cls: 'text-slate-900 dark:text-white',
                  },
                  {
                    k: 'Payback (Reg)',
                    v: Number.isFinite(cfMetrics.pbVal) ? `${cfMetrics.pbVal.toFixed(2)} yrs` : 'Never',
                    cls: 'text-slate-900 dark:text-white',
                  },
                  {
                    k: 'Disc Payback',
                    v: Number.isFinite(cfMetrics.dpbVal) ? `${cfMetrics.dpbVal.toFixed(2)} yrs` : 'Never',
                    cls: 'text-slate-900 dark:text-white',
                  },
                  {
                    k: 'EAA (Annualized)',
                    v: `$${cfMetrics.eaaVal.toFixed(2)}`,
                    cls: 'text-amber-700 dark:text-amber-300',
                  },
                  {
                    k: 'IRR Roots Found',
                    v: cfMetrics.roots.length > 0 ? cfMetrics.roots.map((r) => `${(r * 100).toFixed(1)}%`).join(', ') : 'None',
                    cls: cfMetrics.roots.length > 1 ? 'text-amber-600 dark:text-amber-400' : 'text-slate-700 dark:text-zinc-300',
                  },
                ].map((m) => (
                  <div
                    key={m.k}
                    className="p-3 rounded-xl bg-white dark:bg-[#111114] border border-slate-200 dark:border-[#27272A]"
                  >
                    <div className="text-[10px] text-slate-500 dark:text-zinc-400">{m.k}</div>
                    <div className={`text-sm font-bold mt-0.5 ${m.cls}`}>{m.v}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'wacc' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-white dark:bg-[#111114] border border-slate-200 dark:border-[#27272A] space-y-3">
                <div className="text-xs font-mono font-bold uppercase text-cyan-700 dark:text-cyan-400">
                  1. CAPM Cost of Equity &amp; Gordon Constant Growth
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {[
                    { l: 'r_RF (%)', v: rf, s: setRf },
                    { l: 'RP_M = r_M - r_RF (%)', v: rpm, s: setRpm },
                    { l: 'Beta (b_i)', v: beta, s: setBeta },
                    { l: 'Last Div D0 ($)', v: d0, s: setD0 },
                    { l: 'Constant g (%)', v: gPct, s: setGPct },
                  ].map((x) => (
                    <div key={x.l}>
                      <label className="block text-[10px] font-mono text-slate-500 dark:text-zinc-400 mb-1">
                        {x.l}
                      </label>
                      <input
                        type="number"
                        step="any"
                        value={x.v}
                        onChange={(e) => x.s(e.target.value)}
                        className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A] text-sm font-mono tabular-nums text-slate-900 dark:text-white"
                      />
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-2.5 pt-1 text-xs font-mono tabular-nums">
                  <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A]">
                    <div className="text-slate-500 dark:text-zinc-400">CAPM r_s</div>
                    <div className="text-sm font-bold text-emerald-700 dark:text-emerald-400">
                      {(rsCapm * 100).toFixed(2)}%
                    </div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A]">
                    <div className="text-slate-500 dark:text-zinc-400">Gordon P0 = D1/(r_s-g)</div>
                    <div className="text-sm font-bold text-cyan-700 dark:text-cyan-300">
                      {Number.isFinite(gordonP0) ? `$${gordonP0.toFixed(2)}` : 'Invalid (g >= r_s)'}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white dark:bg-[#111114] border border-slate-200 dark:border-[#27272A] space-y-3">
                <div className="text-xs font-mono font-bold uppercase text-emerald-700 dark:text-emerald-400">
                  2. Target WACC (Using CAPM r_s Above)
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {[
                    { l: 'Weight Debt w_d (%)', v: wd, s: setWd },
                    { l: 'Pre-tax r_d (%)', v: rd, s: setRd },
                    { l: 'Tax Rate T (%)', v: taxRate, s: setTaxRate },
                    { l: 'Weight Pref w_ps (%)', v: wps, s: setWps },
                    { l: 'Cost Pref r_ps (%)', v: rps, s: setRps },
                    { l: 'Weight Equity w_s (%)', v: ws, s: setWs },
                  ].map((x) => (
                    <div key={x.l}>
                      <label className="block text-[10px] font-mono text-slate-500 dark:text-zinc-400 mb-1">
                        {x.l}
                      </label>
                      <input
                        type="number"
                        step="any"
                        value={x.v}
                        onChange={(e) => x.s(e.target.value)}
                        className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A] text-sm font-mono tabular-nums text-slate-900 dark:text-white"
                      />
                    </div>
                  ))}
                </div>
                <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/25 border border-emerald-300 dark:border-emerald-500/40 flex items-center justify-between text-xs font-mono tabular-nums">
                  <span className="text-slate-700 dark:text-zinc-300">
                    After-tax r_d(1-T) = {(((Number(rd) || 0) * (1 - (Number(taxRate) || 0) / 100))).toFixed(2)}%
                  </span>
                  <span className="text-base font-bold text-emerald-800 dark:text-emerald-300">
                    WACC = {(waccRes * 100).toFixed(3)}%
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
