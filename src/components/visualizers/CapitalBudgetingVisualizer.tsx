import { useMemo, useState } from 'react';
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { crossoverRate, irr, mirr, npv } from '../../utils/financeMath';

const PRESETS = {
  gpc: {
    name: '16e GPC Projects S & L',
    labelA: 'Project S (Short)',
    labelB: 'Project L (Long)',
    cfA: [-10000, 5300, 4300, 1874, 1500],
    cfB: [-10000, 1600, 2364, 2469, 8400],
    defaultWacc: 10,
    maxRate: 22,
  },
  hittle: {
    name: 'Ch 10 ST-1 Hittle X & Y',
    labelA: 'Project X (Early)',
    labelB: 'Project Y (Steady)',
    cfA: [-10000, 6500, 3000, 3000, 1000],
    cfB: [-10000, 3500, 3500, 3500, 3500],
    defaultWacc: 5,
    maxRate: 22,
  },
  cummings: {
    name: 'Problem 10-13 Cummings A & B',
    labelA: 'Project A (Large/Delayed)',
    labelB: 'Project B (Annuity)',
    cfA: [-400, -528, -219, -150, 1100, 820, 990, -325],
    cfB: [-650, 210, 210, 210, 210, 210, 210, 210],
    defaultWacc: 10,
    maxRate: 28,
  },
};

export function CapitalBudgetingVisualizer() {
  const [presetKey, setPresetKey] = useState<keyof typeof PRESETS>('gpc');
  const preset = PRESETS[presetKey];
  const [waccPct, setWaccPct] = useState(preset.defaultWacc);

  const selectPreset = (k: keyof typeof PRESETS) => {
    setPresetKey(k);
    setWaccPct(PRESETS[k].defaultWacc);
  };

  const wacc = waccPct / 100;
  const npvA = npv(wacc, preset.cfA);
  const npvB = npv(wacc, preset.cfB);
  const irrA = irr(preset.cfA) * 100;
  const irrB = irr(preset.cfB) * 100;
  const mirrA = mirr(preset.cfA, wacc) * 100;
  const mirrB = mirr(preset.cfB, wacc) * 100;
  const cross = crossoverRate(preset.cfA, preset.cfB) * 100;

  const npvWinner = npvA >= npvB ? 'A' : 'B';
  const irrWinner = irrA >= irrB ? 'A' : 'B';
  const hasConflict = npvWinner !== irrWinner && (npvA > 0 || npvB > 0);

  const profileData = useMemo(() => {
    const pts = [];
    for (let r = 0; r <= preset.maxRate; r += 2) {
      pts.push({
        rate: `${r}%`,
        rateNum: r,
        NPV_A: Number(npv(r / 100, preset.cfA).toFixed(0)),
        NPV_B: Number(npv(r / 100, preset.cfB).toFixed(0)),
      });
    }
    return pts;
  }, [preset]);

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#111114] p-4 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-[#F4F4F5]">
            Interactive NPV Profile, Crossover Rate &amp; Ranking Conflict Simulator
          </h4>
          <p className="text-xs text-slate-500 dark:text-zinc-400">
            Drag WACC across the Crossover Rate to watch NPV and IRR flip rankings on mutually exclusive projects!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 bg-slate-100 dark:bg-[#09090B] p-1 rounded-lg border border-slate-200 dark:border-[#27272A]">
          {(Object.keys(PRESETS) as (keyof typeof PRESETS)[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => selectPreset(k)}
              className={`px-2.5 py-1 rounded text-[11px] font-semibold cursor-pointer ${
                presetKey === k
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-600 dark:text-zinc-400'
              }`}
            >
              {PRESETS[k].name}
            </button>
          ))}
        </div>
      </div>

      <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A] space-y-1.5 text-xs">
        <div className="flex flex-wrap justify-between font-mono gap-2">
          <span className="text-slate-600 dark:text-zinc-300">
            Project Cost of Capital (WACC)
          </span>
          <span className="flex items-center gap-3">
            <strong className="text-emerald-700 dark:text-emerald-400">
              WACC = {waccPct}%
            </strong>
            <strong className="text-amber-700 dark:text-amber-300">
              Crossover = {cross.toFixed(2)}%
            </strong>
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={preset.maxRate}
          step={0.5}
          value={waccPct}
          onChange={(e) => setWaccPct(Number(e.target.value))}
          className="w-full accent-emerald-500"
        />
      </div>

      <div
        className={`p-3 rounded-xl border text-xs font-mono flex flex-wrap items-center justify-between gap-2 tabular-nums ${
          hasConflict
            ? 'bg-amber-50 dark:bg-[#14120F] border-amber-300 dark:border-amber-500/40 text-amber-900 dark:text-amber-200'
            : 'bg-emerald-50 dark:bg-emerald-950/25 border-emerald-300 dark:border-emerald-500/40 text-emerald-800 dark:text-emerald-300'
        }`}
      >
        <span>
          {preset.labelA}: NPV=${npvA.toFixed(0)} | IRR={irrA.toFixed(1)}% | MIRR={mirrA.toFixed(1)}%
        </span>
        <span>
          {preset.labelB}: NPV=${npvB.toFixed(0)} | IRR={irrB.toFixed(1)}% | MIRR={mirrB.toFixed(1)}%
        </span>
        <strong className="w-full sm:w-auto">
          {hasConflict
            ? `CONFLICT (WACC < ${cross.toFixed(1)}%): NPV picks ${npvWinner === 'A' ? preset.labelA : preset.labelB}, IRR picks ${irrWinner === 'A' ? preset.labelA : preset.labelB} → Choose Higher NPV!`
            : `NO CONFLICT: Both NPV & IRR favor ${npvWinner === 'A' ? preset.labelA : preset.labelB}`}
        </strong>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={profileData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272A" opacity={0.35} />
            <XAxis dataKey="rate" tick={{ fontSize: 11, fill: '#A1A1AA' }} />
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
            <ReferenceLine y={0} stroke="#52525B" strokeDasharray="4 4" />
            <ReferenceLine x={`${Math.round(waccPct / 2) * 2}%`} stroke="#F59E0B" strokeWidth={2} />
            <Line type="monotone" dataKey="NPV_A" stroke="#06B6D4" strokeWidth={2.5} name={`${preset.labelA} NPV ($)`} />
            <Line type="monotone" dataKey="NPV_B" stroke="#10B981" strokeWidth={2.5} name={`${preset.labelB} NPV ($)`} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
