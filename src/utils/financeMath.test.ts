import {
  fvLumpSum,
  pvLumpSum,
  effRate,
  nomFromEff,
  buildAmortizationSchedule,
  discreteReturnStats,
  historicalReturnStats,
  historicalBeta,
  portfolioBeta,
  capmReturn,
  constantGrowthPrice,
  nonconstantDividendPrice,
  nonconstantFcfValuation,
  afterTaxDebtCost,
  preferredCost,
  equityCostDcf,
  calcWacc,
  npv,
  irr,
  allIRRs,
  mirr,
  profitabilityIndex,
  paybackPeriod,
  discountedPaybackPeriod,
  crossoverRate,
  equivalentAnnualAnnuity,
} from './financeMath';

const approx = (actual: number, expected: number, tol = 1e-2, label = '') => {
  if (!Number.isFinite(actual) || Math.abs(actual - expected) > tol) {
    throw new Error(`${label}: expected ${expected}, got ${actual}`);
  }
};

// Ch 4 (Whiteboard Ch 5) Self-Test Checks
approx(fvLumpSum(1000, 0.08, 3), 1259.71, 0.01, 'Ch4 ST-1a');
approx(pvLumpSum(1259.71, 0.08, 3), 1000.0, 0.02, 'Ch4 PV check');
approx(fvLumpSum(1000, 0.02, 12), 1268.24, 0.01, 'Ch4 ST-1b');
approx(effRate(0.08, 4), 0.082432, 1e-4, 'Ch4 ST-3 Bank A EAR');
approx(nomFromEff(effRate(0.08, 4), 12), 0.07947, 1e-3, 'Ch4 ST-3 Bank B nom');
const sched = buildAmortizationSchedule(25000, 0.1, 5);
approx(sched[0].payment, 6594.94, 0.02, '4-20a PMT');
approx(sched[0].interest, 2500.0, 0.02, '4-20a Int1');
approx(sched[1].interest, 2090.51, 0.05, '4-20a Int2');

// Ch 6 (Whiteboard Ch 8) Checks
const disc = discreteReturnStats([0.1, 0.2, 0.4, 0.2, 0.1], [-0.5, -0.05, 0.16, 0.25, 0.6]);
approx(disc.expectedReturn, 0.114, 1e-4, '6-5 E[r]');
approx(disc.stdDev, 0.2669, 1e-3, '6-5 SD');
const histA = historicalReturnStats([-0.18, 0.44, -0.22, 0.22, 0.34]);
approx(histA.avg, 0.12, 1e-4, 'Ch6 ST-1 avg');
approx(histA.sampleSD, 0.30265, 1e-3, 'Ch6 ST-1 SD');
approx(
  historicalBeta([0.14, 0.19, -0.16, 0.03, 0.2], [0.12, 0.1, -0.12, 0.01, 0.15]),
  1.3471,
  1e-3,
  '6-14a Beta X'
);
approx(portfolioBeta([0.6, 0.25, 0.1, 0.05], [0.7, 0.9, 1.3, 1.5]), 0.85, 1e-4, 'Ch6 ST-2a');
approx(capmReturn(0.06, 0.85, 0.05), 0.1025, 1e-4, 'Ch6 ST-2b');

// Ch 7 (Whiteboard Ch 9) Checks
const st2 = nonconstantDividendPrice(1.15, [0.15, 0.15, 0.13], 0.06, 0.12);
approx(st2.intrinsicPrice, 25.23, 0.02, 'Ch7 ST-2a P0');
approx(st2.horizonValue, 30.36, 0.02, 'Ch7 ST-2a P3');
approx(constantGrowthPrice(1.5, 0.13, 0.06), 21.43, 0.01, '7-7 P0');
const fcfV = nonconstantFcfValuation([-20, 30, 40], 0.07, 0.13, 10, 100, 0, 10);
approx(fcfV.horizonValue, 713.33, 0.05, '7-13a HV3');
approx(fcfV.valueOfOps, 527.89, 0.05, '7-13b Vop');
approx(fcfV.pricePerShare, 43.79, 0.05, '7-13c Price');

// Ch 9 (Whiteboard Ch 10) Checks
approx(afterTaxDebtCost(0.08, 0.25), 0.06, 1e-4, 'Ch9 ST-1 debt');
approx(preferredCost(9, 100, 0.05), 0.09474, 1e-3, 'Ch9 ST-1 pref');
approx(equityCostDcf(3.7 * 1.06, 60, 0.06), 0.12537, 1e-3, 'Ch9 ST-1 eq');
approx(
  calcWacc({
    wd: 0.2,
    rd: 0.1,
    taxRate: 0.25,
    wstd: 0.04,
    rstd: 0.08,
    wps: 0.02,
    rps: 0.0715,
    ws: 0.74,
    rs: 0.13,
  }),
  0.11503,
  1e-4,
  'MicroDrive WACC'
);

// Ch 10 (Whiteboard Ch 11) Checks
const cfS = [-10000, 5300, 4300, 1874, 1500];
const cfL = [-10000, 1600, 2364, 2469, 8400];
approx(npv(0.1, cfS), 804.38, 0.5, 'Ch10 Project S NPV');
approx(npv(0.1, cfL), 1000.57, 0.5, 'Ch10 Project L NPV');
approx(irr(cfS), 0.147, 0.002, 'Ch10 Project S IRR');
approx(irr(cfL), 0.135, 0.002, 'Ch10 Project L IRR');
approx(mirr(cfS, 0.1), 0.121, 0.002, 'Ch10 Project S MIRR');
approx(mirr(cfL, 0.1), 0.127, 0.002, 'Ch10 Project L MIRR');
approx(profitabilityIndex(0.1, cfS), 1.08, 0.01, 'Ch10 Project S PI');
approx(paybackPeriod(cfS), 2.21, 0.02, 'Ch10 Project S Payback');
approx(discountedPaybackPeriod(0.1, cfS), 3.21, 0.02, 'Ch10 Project S Disc Payback');
approx(crossoverRate(cfL, cfS), 0.117, 0.002, 'Ch10 Crossover Rate');
const multiRoots = allIRRs([-800, 5000, -5000]);
if (multiRoots.length !== 2) {
  throw new Error(`Expected 2 IRRs, got ${multiRoots.length}`);
}
approx(equivalentAnnualAnnuity(8.26, 0.1, 2), 4.76, 0.1, 'EAA helper sanity');

console.log('ALL FINANCE MATH ASSERTIONS PASSED!');
