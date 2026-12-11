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
  twoAssetPortfolioSD,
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

// 15e Chapter 5: Time Value of Money
approx(fvLumpSum(2000, 0.06, 5), 2676.45, 0.01, '15e Ch5 5-1 FV');
approx(pvLumpSum(2676.45, 0.06, 5), 2000.0, 0.02, '15e Ch5 PV check');
approx(effRate(0.08, 4), 0.082432, 1e-4, '15e Ch5 ST-3 Bank A EAR');
approx(nomFromEff(effRate(0.08, 4), 12), 0.07947, 1e-3, '15e Ch5 ST-3 Bank B APR');
const sched522 = buildAmortizationSchedule(10000, 0.05, 20);
approx(sched522[0].payment, 802.43, 0.02, '15e 5-22 PMT');
approx(sched522[0].interest, 500.0, 0.02, '15e 5-22 Yr-1 Int');
approx(sched522[1].interest, 484.88, 0.02, '15e 5-22 Yr-2 Int');

// 15e Chapter 8: Risk & Rates of Return
const disc86 = discreteReturnStats([0.1, 0.2, 0.4, 0.2, 0.1], [-0.1, 0.02, 0.12, 0.2, 0.38]);
approx(disc86.expectedReturn, 0.12, 1e-4, '15e 8-6 Stock A E[r]');
approx(disc86.stdDev, 0.12198, 1e-3, '15e 8-6 Stock A SD');
const histST2 = historicalReturnStats([-0.2425, 0.185, 0.3867, 0.1433, 0.3913]);
approx(histST2.avg, 0.17276, 1e-4, '15e Ch8 ST-2 avg');
approx(histST2.sampleSD, 0.2584, 1e-3, '15e Ch8 ST-2 Est. SD (N-1)');
approx(twoAssetPortfolioSD(0.5, 0.25, 0.35, 0.4), 0.25249, 1e-3, '15e Sec. 8-3 Two-Asset SD');
approx(
  historicalBeta([0.14, 0.19, -0.16, 0.03, 0.2], [0.12, 0.1, -0.12, 0.01, 0.15]),
  1.3471,
  1e-3,
  '15e Historical Beta slope'
);
approx(portfolioBeta([0.6, 0.25, 0.1, 0.05], [0.7, 0.9, 1.3, 1.5]), 0.85, 1e-4, '15e Ch8 ST-3a Beta');
approx(capmReturn(0.04, 0.85, 0.05), 0.0825, 1e-4, '15e Ch8 ST-3b CAPM');

// 15e Chapter 9: Stocks & Their Valuation
const st93 = nonconstantDividendPrice(1.15, [0.15, 0.15, 0.13], 0.06, 0.12);
approx(st93.intrinsicPrice, 25.23, 0.02, '15e Ch9 ST-3a P0 (Snyder)');
approx(st93.horizonValue, 30.36, 0.02, '15e Ch9 ST-3a P3');
approx(constantGrowthPrice(1.8, 0.1, 0.04), 30.0, 0.01, '15e 9-2 P0 (Tresnan)');
const fcf915 = nonconstantFcfValuation([-11, 17, 45], 0.05, 0.11, 0, 112.6, 0, 25);
approx(fcf915.horizonValue, 787.5, 0.05, '15e 9-15a HV3 (Dantzler)');
approx(fcf915.valueOfOps, 612.6, 0.1, '15e 9-15b Vop');
approx(fcf915.pricePerShare, 20.0, 0.05, '15e 9-15c Price');

// 15e Chapter 10: Cost of Capital (Allied Food Products & Coleman Technologies)
approx(afterTaxDebtCost(0.1, 0.4), 0.06, 1e-4, '15e Allied Ch10 AT Debt');
approx(preferredCost(10, 100, 0.025), 0.10256, 1e-3, '15e Allied Ch10 Pref');
approx(equityCostDcf(3.18, 36, 0.06), 0.14833, 1e-3, '15e 10-7 Evanec rs');
approx(
  calcWacc({
    wd: 0.3,
    rd: 0.1,
    taxRate: 0.4,
    wps: 0.1,
    rps: 0.09,
    ws: 0.6,
    rs: 0.14,
  }),
  0.111,
  1e-4,
  '15e 10-22 Coleman WACC'
);

// 15e Chapter 11 & Sec. 12-7: Capital Budgeting & Unequal Lives (Table 11.1 S & L)
const cfS15 = [-1000, 500, 400, 300, 100];
const cfL15 = [-1000, 100, 300, 400, 675];
approx(npv(0.1, cfS15), 78.82, 0.1, '15e Table 11.1 Project S NPV');
approx(npv(0.1, cfL15), 100.4, 0.1, '15e Table 11.1 Project L NPV');
approx(irr(cfS15), 0.14489, 0.001, '15e Table 11.1 Project S IRR');
approx(irr(cfL15), 0.13549, 0.001, '15e Table 11.1 Project L IRR');
approx(mirr(cfS15, 0.1), 0.1211, 0.001, '15e Table 11.1 Project S MIRR');
approx(mirr(cfL15, 0.1), 0.1266, 0.001, '15e Table 11.1 Project L MIRR');
approx(profitabilityIndex(0.1, cfS15), 1.0788, 0.005, 'Math helper PI sanity check');
approx(paybackPeriod(cfS15), 2.33, 0.02, '15e Table 11.1 Project S Payback');
approx(discountedPaybackPeriod(0.1, cfS15), 2.95, 0.02, '15e Table 11.1 Project S Disc Payback');
approx(crossoverRate(cfL15, cfS15), 0.11975, 0.001, '15e Table 11.1 S & L Crossover');
const multiRoots15 = allIRRs([-1.6, 10, -10]);
if (multiRoots15.length !== 2) {
  throw new Error(`Expected 2 IRRs for Project M, got ${multiRoots15.length}`);
}
approx(equivalentAnnualAnnuity(20661.16, 0.1, 2), 11904.76, 1.0, '15e 12-ST3 Wisconsin Dairy EAA W');

console.log('ALL FINANCE MATH ASSERTIONS PASSED!');
