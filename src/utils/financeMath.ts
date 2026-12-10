/**
 * Verified Brigham & Ehrhardt 16e Financial Math Engine
 * All rates are decimals (e.g. 0.10 = 10%) unless explicitly named *Pct.
 */

export function fvLumpSum(pv: number, rate: number, periods: number): number {
  return pv * Math.pow(1 + rate, periods);
}

export function pvLumpSum(fv: number, rate: number, periods: number): number {
  return fv / Math.pow(1 + rate, periods);
}

export function solveRateLumpSum(pv: number, fv: number, periods: number): number {
  if (pv <= 0 || fv <= 0 || periods <= 0) return NaN;
  return Math.pow(fv / pv, 1 / periods) - 1;
}

export function solvePeriodsLumpSum(pv: number, fv: number, rate: number): number {
  if (pv <= 0 || fv <= 0 || rate <= -1) return NaN;
  if (rate === 0) return Infinity;
  return Math.log(fv / pv) / Math.log(1 + rate);
}

export function fvAnnuity(pmt: number, rate: number, periods: number, due = false): number {
  if (periods === 0) return 0;
  let ordinary: number;
  if (Math.abs(rate) < 1e-12) {
    ordinary = pmt * periods;
  } else {
    ordinary = pmt * ((Math.pow(1 + rate, periods) - 1) / rate);
  }
  return due ? ordinary * (1 + rate) : ordinary;
}

export function pvAnnuity(pmt: number, rate: number, periods: number, due = false): number {
  if (periods === 0) return 0;
  let ordinary: number;
  if (Math.abs(rate) < 1e-12) {
    ordinary = pmt * periods;
  } else {
    ordinary = pmt * ((1 - Math.pow(1 + rate, -periods)) / rate);
  }
  return due ? ordinary * (1 + rate) : ordinary;
}

/**
 * General Algebraic TVM Equation Solver:
 * Standard cash-flow sign convention:
 * PV + PMT * ((1 - (1+r)^-N)/r) * (1 + r*due) + FV * (1+r)^-N = 0
 */
export function tvmFV(
  n: number,
  r: number,
  pv: number,
  pmt: number,
  due = false
): number {
  const factor = Math.pow(1 + r, n);
  if (Math.abs(r) < 1e-12) {
    return -(pv + pmt * n);
  }
  const annFactor = ((factor - 1) / r) * (due ? 1 + r : 1);
  return -(pv * factor + pmt * annFactor);
}

export function tvmPV(
  n: number,
  r: number,
  pmt: number,
  fv: number,
  due = false
): number {
  const factor = Math.pow(1 + r, -n);
  if (Math.abs(r) < 1e-12) {
    return -(pmt * n + fv);
  }
  const annFactor = ((1 - factor) / r) * (due ? 1 + r : 1);
  return -(pmt * annFactor + fv * factor);
}

export function tvmPMT(
  n: number,
  r: number,
  pv: number,
  fv: number,
  due = false
): number {
  if (n === 0) return NaN;
  if (Math.abs(r) < 1e-12) {
    return -(pv + fv) / n;
  }
  const factor = Math.pow(1 + r, n);
  const annFactor = ((factor - 1) / r) * (due ? 1 + r : 1);
  return -(pv * factor + fv) / annFactor;
}

export function tvmRate(
  n: number,
  pv: number,
  pmt: number,
  fv: number,
  due = false
): number {
  if (n <= 0) return NaN;
  const evalEq = (r: number) => {
    if (r <= -0.9999) return NaN;
    if (Math.abs(r) < 1e-10) return pv + pmt * n + fv;
    const factor = Math.pow(1 + r, -n);
    const ann = ((1 - factor) / r) * (due ? 1 + r : 1);
    return pv + pmt * ann + fv * factor;
  };
  let r = 0.08;
  for (let i = 0; i < 100; i++) {
    const f = evalEq(r);
    if (!Number.isFinite(f)) break;
    if (Math.abs(f) < 1e-10) return r;
    const eps = 1e-7;
    const df = (evalEq(r + eps) - evalEq(r - eps)) / (2 * eps);
    if (!Number.isFinite(df) || Math.abs(df) < 1e-14) break;
    const next = r - f / df;
    const prevIter = r;
    if (next <= -0.999) r = (r - 0.999) / 2;
    else r = next;
    if (Math.abs(r - prevIter) < 1e-11) return r;
  }
  // Fallback bisection scan over [-0.95, 5.0]
  let prevR = -0.95;
  let prevF = evalEq(prevR);
  for (let probe = -0.9; probe <= 5.0; probe += 0.02) {
    const curF = evalEq(probe);
    if (Number.isFinite(prevF) && Number.isFinite(curF) && prevF * curF <= 0) {
      let lo = prevR;
      let hi = probe;
      let fLo = prevF;
      for (let k = 0; k < 80; k++) {
        const mid = (lo + hi) / 2;
        const fMid = evalEq(mid);
        if (Math.abs(fMid) < 1e-10) return mid;
        if (fLo * fMid <= 0) {
          hi = mid;
        } else {
          lo = mid;
          fLo = fMid;
        }
      }
      return (lo + hi) / 2;
    }
    prevR = probe;
    prevF = curF;
  }
  return NaN;
}

export function tvmPeriods(
  r: number,
  pv: number,
  pmt: number,
  fv: number,
  due = false
): number {
  if (Math.abs(r) < 1e-12) {
    if (pmt === 0) return NaN;
    return -(pv + fv) / pmt;
  }
  const adjPmt = pmt * (due ? 1 + r : 1);
  const num = adjPmt - fv * r;
  const den = adjPmt + pv * r;
  if (num / den <= 0) return NaN;
  return Math.log(num / den) / Math.log(1 + r);
}

export function effRate(nomRate: number, periodsPerYear: number): number {
  return Math.pow(1 + nomRate / periodsPerYear, periodsPerYear) - 1;
}

export function nomFromEff(ear: number, periodsPerYear: number): number {
  return periodsPerYear * (Math.pow(1 + ear, 1 / periodsPerYear) - 1);
}

export interface AmortizationRow {
  period: number;
  beginBalance: number;
  payment: number;
  interest: number;
  principal: number;
  endBalance: number;
}

export function buildAmortizationSchedule(
  principal: number,
  periodicRate: number,
  periods: number
): AmortizationRow[] {
  const pmt = tvmPMT(periods, periodicRate, -principal, 0, false);
  const rows: AmortizationRow[] = [];
  let bal = principal;
  for (let t = 1; t <= periods; t++) {
    const interest = bal * periodicRate;
    const prinPaid = pmt - interest;
    const endBal = Math.max(0, bal - prinPaid);
    rows.push({
      period: t,
      beginBalance: bal,
      payment: pmt,
      interest,
      principal: prinPaid,
      endBalance: t === periods ? 0 : endBal,
    });
    bal = endBal;
  }
  return rows;
}

// ---------- Chapter 6 (Whiteboard Ch 8): Risk & Return ----------

export function discreteReturnStats(
  probs: number[],
  returns: number[]
): { expectedReturn: number; variance: number; stdDev: number; cv: number } {
  const expectedReturn = probs.reduce((acc, p, i) => acc + p * returns[i], 0);
  const variance = probs.reduce(
    (acc, p, i) => acc + p * Math.pow(returns[i] - expectedReturn, 2),
    0
  );
  const stdDev = Math.sqrt(variance);
  const cv = expectedReturn !== 0 ? stdDev / expectedReturn : NaN;
  return { expectedReturn, variance, stdDev, cv };
}

export function historicalReturnStats(returns: number[]): {
  avg: number;
  variance: number;
  sampleSD: number;
} {
  const n = returns.length;
  if (n < 2) return { avg: returns[0] ?? 0, variance: 0, sampleSD: 0 };
  const avg = returns.reduce((a, b) => a + b, 0) / n;
  const variance =
    returns.reduce((acc, r) => acc + Math.pow(r - avg, 2), 0) / (n - 1);
  return { avg, variance, sampleSD: Math.sqrt(variance) };
}

export function twoAssetPortfolioSD(
  w1: number,
  sd1: number,
  sd2: number,
  rho: number
): number {
  const w2 = 1 - w1;
  const variance =
    w1 * w1 * sd1 * sd1 +
    w2 * w2 * sd2 * sd2 +
    2 * w1 * w2 * rho * sd1 * sd2;
  return Math.sqrt(Math.max(0, variance));
}

export function historicalBeta(stockReturns: number[], marketReturns: number[]): number {
  const n = Math.min(stockReturns.length, marketReturns.length);
  if (n < 2) return NaN;
  const avgS = stockReturns.slice(0, n).reduce((a, b) => a + b, 0) / n;
  const avgM = marketReturns.slice(0, n).reduce((a, b) => a + b, 0) / n;
  let cov = 0;
  let varM = 0;
  for (let i = 0; i < n; i++) {
    cov += (stockReturns[i] - avgS) * (marketReturns[i] - avgM);
    varM += Math.pow(marketReturns[i] - avgM, 2);
  }
  return varM === 0 ? NaN : cov / varM;
}

export function portfolioBeta(weights: number[], betas: number[]): number {
  return weights.reduce((acc, w, i) => acc + w * betas[i], 0);
}

export function capmReturn(rf: number, beta: number, marketRiskPremium: number): number {
  return rf + beta * marketRiskPremium;
}

// ---------- Chapter 7 (Whiteboard Ch 9): Stocks & Corporate Valuation ----------

export function constantGrowthPrice(d1: number, rs: number, g: number): number {
  if (rs <= g) return NaN;
  return d1 / (rs - g);
}

export function nonconstantDividendPrice(
  d0: number,
  shortTermGrowths: number[],
  longTermGrowth: number,
  rs: number
): {
  dividends: number[];
  horizonValue: number;
  pvDividends: number;
  pvHorizon: number;
  intrinsicPrice: number;
} {
  let prevD = d0;
  const dividends: number[] = [];
  let pvDividends = 0;
  shortTermGrowths.forEach((g, idx) => {
    prevD = prevD * (1 + g);
    dividends.push(prevD);
    pvDividends += prevD / Math.pow(1 + rs, idx + 1);
  });
  const t = shortTermGrowths.length;
  const dNext = prevD * (1 + longTermGrowth);
  const horizonValue = dNext / (rs - longTermGrowth);
  const pvHorizon = horizonValue / Math.pow(1 + rs, t);
  return {
    dividends,
    horizonValue,
    pvDividends,
    pvHorizon,
    intrinsicPrice: pvDividends + pvHorizon,
  };
}

export function nonconstantFcfValuation(
  fcfs: number[],
  longTermGrowth: number,
  waccRate: number,
  nonOperatingAssets = 0,
  debt = 0,
  preferredStock = 0,
  shares = 1
): {
  horizonValue: number;
  pvFcfs: number;
  pvHorizon: number;
  valueOfOps: number;
  totalEntityValue: number;
  equityValue: number;
  pricePerShare: number;
} {
  const t = fcfs.length;
  let pvFcfs = 0;
  fcfs.forEach((cf, idx) => {
    pvFcfs += cf / Math.pow(1 + waccRate, idx + 1);
  });
  const lastFcf = fcfs[t - 1];
  const horizonValue = (lastFcf * (1 + longTermGrowth)) / (waccRate - longTermGrowth);
  const pvHorizon = horizonValue / Math.pow(1 + waccRate, t);
  const valueOfOps = pvFcfs + pvHorizon;
  const totalEntityValue = valueOfOps + nonOperatingAssets;
  const equityValue = totalEntityValue - debt - preferredStock;
  return {
    horizonValue,
    pvFcfs,
    pvHorizon,
    valueOfOps,
    totalEntityValue,
    equityValue,
    pricePerShare: equityValue / shares,
  };
}

// ---------- Chapter 9 (Whiteboard Ch 10): Cost of Capital ----------

export function afterTaxDebtCost(rd: number, taxRate: number): number {
  return rd * (1 - taxRate);
}

export function preferredCost(dps: number, pps: number, flotationPct = 0): number {
  return dps / (pps * (1 - flotationPct));
}

export function equityCostDcf(d1: number, p0: number, g: number, flotationPct = 0): number {
  return d1 / (p0 * (1 - flotationPct)) + g;
}

export function calcWacc(params: {
  wd: number;
  rd: number;
  taxRate: number;
  wstd?: number;
  rstd?: number;
  wps: number;
  rps: number;
  ws: number;
  rs: number;
}): number {
  const { wd, rd, taxRate, wstd = 0, rstd = 0, wps, rps, ws, rs } = params;
  return (
    wd * rd * (1 - taxRate) +
    wstd * rstd * (1 - taxRate) +
    wps * rps +
    ws * rs
  );
}

// ---------- Chapter 10 (Whiteboard Ch 11): Capital Budgeting ----------

export function npv(rate: number, cashFlows: number[]): number {
  return cashFlows.reduce((acc, cf, t) => acc + cf / Math.pow(1 + rate, t), 0);
}

export function allIRRs(cashFlows: number[]): number[] {
  const roots: number[] = [];
  const evalNpv = (r: number) => npv(r, cashFlows);
  let prevR = -0.95;
  let prevV = evalNpv(prevR);
  const step = 0.005;
  for (let r = -0.95 + step; r <= 10.0; r += step) {
    const v = evalNpv(r);
    if (Number.isFinite(prevV) && Number.isFinite(v) && prevV * v <= 0) {
      let lo = prevR;
      let hi = r;
      let fLo = prevV;
      for (let i = 0; i < 80; i++) {
        const mid = (lo + hi) / 2;
        const fMid = evalNpv(mid);
        if (Math.abs(fMid) < 1e-10) {
          lo = hi = mid;
          break;
        }
        if (fLo * fMid <= 0) {
          hi = mid;
        } else {
          lo = mid;
          fLo = fMid;
        }
      }
      const root = (lo + hi) / 2;
      if (roots.every((x) => Math.abs(x - root) > 1e-4)) {
        roots.push(root);
      }
    }
    prevR = r;
    prevV = v;
  }
  return roots;
}

export function irr(cashFlows: number[]): number {
  const roots = allIRRs(cashFlows);
  if (roots.length === 0) return NaN;
  if (roots.length === 1) return roots[0];
  // Prefer positive root closest to 0.15 when multiple roots exist
  const pos = roots.filter((r) => r >= 0);
  if (pos.length > 0) return pos[0];
  return roots[0];
}

export function mirr(cashFlows: number[], financeRate: number, reinvestRate = financeRate): number {
  const n = cashFlows.length - 1;
  if (n <= 0) return NaN;
  let pvOutflows = 0;
  let tvInflows = 0;
  for (let t = 0; t <= n; t++) {
    const cf = cashFlows[t];
    if (cf < 0) {
      pvOutflows += Math.abs(cf) / Math.pow(1 + financeRate, t);
    } else if (cf > 0) {
      tvInflows += cf * Math.pow(1 + reinvestRate, n - t);
    }
  }
  if (pvOutflows <= 0 || tvInflows <= 0) return NaN;
  return Math.pow(tvInflows / pvOutflows, 1 / n) - 1;
}

export function profitabilityIndex(rate: number, cashFlows: number[]): number {
  if (cashFlows.length < 2 || cashFlows[0] >= 0) return NaN;
  const pvFuture = cashFlows
    .slice(1)
    .reduce((acc, cf, idx) => acc + cf / Math.pow(1 + rate, idx + 1), 0);
  return pvFuture / Math.abs(cashFlows[0]);
}

export function paybackPeriod(cashFlows: number[]): number {
  if (cashFlows.length < 2) return NaN;
  let cum = cashFlows[0];
  if (cum >= 0) return 0;
  for (let t = 1; t < cashFlows.length; t++) {
    const prevCum = cum;
    cum += cashFlows[t];
    if (cum >= 0 && cashFlows[t] > 0) {
      return t - 1 + Math.abs(prevCum) / cashFlows[t];
    }
  }
  return Infinity;
}

export function discountedPaybackPeriod(rate: number, cashFlows: number[]): number {
  if (cashFlows.length < 2) return NaN;
  let cum = cashFlows[0];
  if (cum >= 0) return 0;
  for (let t = 1; t < cashFlows.length; t++) {
    const pvCf = cashFlows[t] / Math.pow(1 + rate, t);
    const prevCum = cum;
    cum += pvCf;
    if (cum >= 0 && pvCf > 0) {
      return t - 1 + Math.abs(prevCum) / pvCf;
    }
  }
  return Infinity;
}

export function crossoverRate(cfA: number[], cfB: number[]): number {
  const len = Math.max(cfA.length, cfB.length);
  const diff: number[] = [];
  for (let t = 0; t < len; t++) {
    diff.push((cfA[t] ?? 0) - (cfB[t] ?? 0));
  }
  return irr(diff);
}

export function equivalentAnnualAnnuity(projectNpv: number, rate: number, years: number): number {
  if (Math.abs(rate) < 1e-12) return projectNpv / years;
  const pvifa = (1 - Math.pow(1 + rate, -years)) / rate;
  return projectNpv / pvifa;
}
