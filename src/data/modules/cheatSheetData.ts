import type { CheatSheetCard } from '../../types';

export interface ManualGuideRow {
  topic: string;
  manualMethod: string;
  trapToWatch: string;
}

export interface InterrelatedFormulaTwin {
  id: string;
  title: string;
  chapters: string;
  memoryTrick: string;
  latex: string;
  whyIdentical: string;
}

export const INTERRELATED_FORMULA_TWINS: InterrelatedFormulaTwin[] = [
  {
    id: 'twin-lump',
    title: 'Lump Sum FV ↔ PV (Flip +N → −N)',
    chapters: 'Ch 5',
    memoryTrick: 'One formula: change +N to −N for Present Value!',
    latex: 'FV_N = PV(1 + I)^{+N} \\qquad PV = FV_N(1 + I)^{-N}',
    whyIdentical: 'Solving for I uses (FV/PV)^(1/N) − 1; solving for N uses ln(FV/PV)/ln(1 + I).',
  },
  {
    id: 'twin-annuity',
    title: 'Annuity FVA ↔ PVA (−N Twin)',
    chapters: 'Ch 5',
    memoryTrick: 'Same formula as FVA—just swap +N → −N and +I → −I (identical to FVA/(1+I)^N)!',
    latex: 'FVA_N = PMT\\left[\\frac{(1+I)^{+N}-1}{+I}\\right] \\qquad PVA_N = PMT\\left[\\frac{(1+I)^{-N}-1}{-I}\\right]',
    whyIdentical: 'Flipping both top exponent (+N → −N) and denominator sign (+I → −I) equals [1 − (1+I)^−N]/I and FVA/(1+I)^N.',
  },
  {
    id: 'twin-due-perp',
    title: 'Annuity Due (×(1+I)) & Perpetuity (N → ∞)',
    chapters: 'Ch 5 → Ch 9',
    memoryTrick: 'Multiply ordinary PVA or FVA by (1+I) for Due; set N → ∞ for Perpetuity PMT / I!',
    latex: 'PVA_{\\text{due}} = PVA_{\\text{ord}}(1+I), \\qquad PV_{\\text{Perp}} = \\frac{PMT}{I}',
    whyIdentical: 'As N → ∞, (1+I)^−N disappears to 0, leaving PMT / I.',
  },
  {
    id: 'twin-pmt-bal',
    title: 'Amortized Loan PMT ↔ Remaining Loan Balance',
    chapters: 'Ch 5',
    memoryTrick: 'Both use the exact same (−N) PVIFA factor — Balance simply changes N to (N − t)!',
    latex: 'PMT = \\frac{\\text{Loan}}{\\text{PVIFA}(I, N)}, \\qquad \\text{Bal}_t = PMT \\times \\text{PVIFA}(I, N - t)',
    whyIdentical: 'Unpaid principal at date t equals the present value of all remaining (N − t) loan payments.',
  },
  {
    id: 'twin-gordon-family',
    title: 'One Perpetuity Fraction → Preferred, Stock P_0, HV_N & DCF r_s',
    chapters: 'Ch 5, 9 & 10',
    memoryTrick: 'One fraction CF_1 / (r − g) covers Preferred (g = 0), Common P_0, Horizon HV_N, and r_s!',
    latex: '\\hat{P}_0 = \\frac{D_1}{r_s - g} \\qquad HV_N = \\frac{FCF_{N+1}}{\\text{WACC} - g_{FCF}} \\qquad r_s = \\frac{D_1}{P_0} + g',
    whyIdentical: 'Preferred simply puts g = 0 (D_p / r_p); Sec. 9-7 Corporate FCF swaps D → FCF and r_s → WACC.',
  },
  {
    id: 'twin-flotation',
    title: 'Flotation Cost Rule (Swap P → P(1 − F))',
    chapters: 'Ch 10',
    memoryTrick: 'Replace market price P with net proceeds P(1 − F) in Preferred and Common!',
    latex: 'r_p = \\frac{D_p}{P_p(1-F_p)} \\qquad r_e = \\frac{D_1}{P_0(1-F)} + g',
    whyIdentical: 'Growth g and tax rate never get multiplied by (1 − F)—only the net issue price.',
  },
  {
    id: 'twin-eff-cagr-mirr',
    title: 'Rate Power Twins: Ch 5 CAGR ↔ MIRR & APR ↔ EFF%',
    chapters: 'Ch 5 ↔ Ch 11',
    memoryTrick: 'MIRR is literally Ch 5 CAGR [(FV/PV)^(1/N) − 1]; APR ↔ EFF% swaps +M ↔ 1/M!',
    latex: '\\text{MIRR} = \\left(\\frac{TV}{PV_{\\text{Costs}}}\\right)^{1/N} - 1 \\qquad \\text{EFF\\%} = \\left(1+\\frac{I_{\\text{NOM}}}{M}\\right)^{M}-1',
    whyIdentical: 'Inverting EFF% back to APR uses the exact 1/M power: I_NOM = M[(1 + EFF%)^(1/M) − 1].',
  },
  {
    id: 'twin-weighted-sums',
    title: 'Linear Weighted Sums: r̂_p ↔ b_p ↔ WACC',
    chapters: 'Ch 8 ↔ Ch 10',
    memoryTrick: 'Portfolio return, Portfolio Beta, and WACC are all Σ w_i x_i (weights sum to 1.0)!',
    latex: '\\hat{r}_p = \\sum w_i\\hat{r}_i \\qquad b_p = \\sum w_i b_i \\qquad \\text{WACC} = w_d r_d(1-T) + w_p r_p + w_c r_s',
    whyIdentical: 'Only portfolio σ_p is non-linear (via correlation ρ_12); expected return, beta, and WACC add linearly.',
  },
];

export const MANUAL_SOLVING_ROWS: ManualGuideRow[] = [
  {
    topic: 'Lump Sums (FV, PV, I, N)',
    manualMethod: 'FV = PV(1+I)^N  |  PV = FV/(1+I)^N  |  I = (FV/PV)^(1/N) - 1  |  N = ln(FV/PV) / ln(1+I)',
    trapToWatch: 'Do not divide total growth % by N—always solve compound growth using the N-th root or ln().',
  },
  {
    topic: 'Annuities (Ordinary vs. Due)',
    manualMethod: 'FVIFA = [(1+I)^N − 1]/I  |  PVIFA (−N Twin) = [(1+I)^(-N) − 1]/(−I)  |  Due: × (1+I)',
    trapToWatch: 'Same FV formula! Flip +N → −N and +I → −I (equals FVA / (1+I)^N). Check END vs START timing!',
  },
  {
    topic: 'Nonannual Compounding & EFF%',
    manualMethod: 'Periodic rate I_PER = I_NOM / M; Periods = N × M; EFF% = (1 + I_NOM/M)^M - 1.0',
    trapToWatch: 'Never mix annual payments with subannual nominal rates—match rate period to payment spacing or use EFF%!',
  },
  {
    topic: 'Loan Amortization (By Hand)',
    manualMethod: '1) PMT = Loan / PVIFA(I_PER, N)  2) Int_t = BegBal_t × I_PER  3) Prin_t = PMT - Int_t  4) EndBal_t = BegBal_t - Prin_t',
    trapToWatch: 'Interest is deducted FIRST from fixed PMT; remaining dollars reduce principal each period (Sec. 5-18).',
  },
  {
    topic: 'Bond YTM (Manual Shortcut + Interp.)',
    manualMethod: 'Approx YTM = [INT + (M - V_B)/N] / [(M + 2V_B)/3]; test 2 bracketing rates r_1, r_2 & linearly interpolate; semiannual × 2!',
    trapToWatch: 'For semiannual bonds: use 2N periods and INT/2, solve periodic rate, then DOUBLE (×2) before multiplying by (1 - T)!',
  },
  {
    topic: 'Uneven CFs, NPV & Manual IRR',
    manualMethod: 'NPV = Sum[ CF_t / (1+r)^t ] term-by-term; solve 2-yr IRR via quadratic formula or test r_1, r_2 where NPV flips sign and interpolate',
    trapToWatch: 'Linear interpolation: IRR ≈ r_1 + [NPV_1 / (NPV_1 - NPV_2)] × (r_2 - r_1). Below Crossover Rate, obey NPV!',
  },
  {
    topic: 'Est. σ (N - 1), Sharpe & Beta',
    manualMethod: 'Est. σ = sqrt[ Sum(r_t - r̄_Avg)^2 / (N - 1) ]  |  Sharpe = (Return - r_RF)/σ  |  b_i = (σ_i/σ_M)ρ',
    trapToWatch: 'Divide historical squared deviations by (N - 1), NOT N (Eq. 8.2a)! Discrete state SD multiplies directly by P_i.',
  },
];

export const CHEAT_SHEET_CARDS: CheatSheetCard[] = [
  {
    id: 'cs-tvm',
    title: 'Chapter 5 · Time Value of Money',
    badge: '15e Ch 5',
    chapterRef: 'Ch 5',
    description:
      'Lump sums, ordinary vs. start-of-period annuities, perpetuities, uneven cash flows, EFF% vs. APR, fractional periods, and loan amortization.',
    formulas: [
      { label: 'Single Payment (+N ↔ −N) & Inverse Forms', latex: 'FV_N = PV(1+I)^{+N} \\qquad PV = FV_N(1+I)^{-N} \\qquad I = \\left(\\frac{FV_N}{PV}\\right)^{1/N}-1 \\qquad N = \\frac{\\ln(FV_N/PV)}{\\ln(1+I)}' },
      { label: 'Ordinary Annuity (−N Mirror Twin)', latex: 'FVA_N = PMT\\left[\\frac{(1+I)^{+N} - 1}{+I}\\right] \\qquad PVA_N = PMT\\left[\\frac{(1+I)^{-N} - 1}{-I}\\right]' },
      { label: 'Annuity Due & Perpetuity', latex: 'PVA_{\\text{due}} = PVA_{\\text{ord}}(1+I), \\quad FVA_{\\text{due}} = FVA_{\\text{ord}}(1+I), \\quad PV_{\\text{Perp}} = \\frac{PMT}{I}' },
      { label: 'Nonannual & Effective Rate (EFF%)', latex: 'FV_N = PV\\left(1+\\frac{I_{\\text{NOM}}}{M}\\right)^{MN}, \\quad \\text{EFF\\%} = \\left(1+\\frac{I_{\\text{NOM}}}{M}\\right)^M - 1, \\quad r_{\\text{real}} = \\frac{1+I}{1+g}-1' },
    ],
    formulaLabPage: {
      chapterPage: 1,
      label: 'Open Ch 5 in Formula Lab',
    },
  },
  {
    id: 'cs-risk-capm',
    title: 'Chapter 8 · Risk & Rates of Return',
    badge: '15e Ch 8',
    chapterRef: 'Ch 8',
    description:
      'Discrete state distributions, historical Est. σ (N − 1), CV, Sharpe Ratio, Portfolio Return & σ_p, Beta, CAPM / SML shifts, and Sec. 8-5 concerns.',
    formulas: [
      { label: 'Discrete Mean, SD, CV & Sharpe', latex: '\\hat{r} = \\sum P_i r_i, \\quad \\sigma = \\sqrt{\\sum (r_i - \\hat{r})^2 P_i}, \\quad CV = \\frac{\\sigma}{\\hat{r}}, \\quad \\text{Sharpe} = \\frac{\\text{Return} - r_{RF}}{\\sigma}' },
      { label: 'Historical Mean & Est. σ (N − 1)', latex: '\\bar{r}_{\\text{Avg}} = \\frac{1}{N}\\sum r_t, \\quad \\text{Est. } \\sigma = \\sqrt{\\frac{\\sum (r_t - \\bar{r}_{\\text{Avg}})^2}{N-1}}' },
      { label: 'Beta, Two-Asset σ_p & Portfolio Beta', latex: 'b_i = \\frac{\\sum(r_{i,t}-\\bar{r}_i)(r_{M,t}-\\bar{r}_M)}{\\sum(r_{M,t}-\\bar{r}_M)^2} = \\left(\\frac{\\sigma_i}{\\sigma_M}\\right)\\rho_{i,M}, \\quad b_p = \\sum w_i b_i' },
      { label: 'CAPM / Security Market Line', latex: 'r_i = r_{RF} + (r_M - r_{RF})b_i = r_{RF} + (RP_M)b_i, \\quad \\Delta r_i = \\Delta IP + b_i(\\Delta RP_M)' },
    ],
    formulaLabPage: {
      chapterPage: 2,
      label: 'Open Ch 8 in Formula Lab',
    },
  },
  {
    id: 'cs-stocks',
    title: 'Chapter 9 · Stocks & Their Valuation',
    badge: '15e Ch 9 & App. 9A',
    chapterRef: 'Ch 9',
    description:
      'Complete Chapter 9: Gordon DDM, yields, retention g, nonconstant P̂_N, Sec. 9-7 Enterprise-Based (FCF) Model & EV/EBITDA, and Preferred Stock (Eq. 9.10).',
    formulas: [
      { label: 'Gordon Model & Total Return (Eq. 9.2–9.4)', latex: '\\hat{P}_0 = \\frac{D_1}{r_s - g} = \\frac{D_0(1+g)}{r_s - g}, \\quad \\hat{r}_s = \\frac{D_1}{P_0} + g, \\quad g = (1 - \\text{Payout})ROE' },
      { label: 'Nonconstant Horizon & Preferred (Eq. 9.6 / 9.10)', latex: '\\hat{P}_N = \\frac{D_N(1+g)}{r_s - g}, \\quad V_p = \\frac{D_p}{r_p}, \\quad \\text{EFF\\%}_q = \\left(1 + \\frac{D_q}{V_p}\\right)^4 - 1' },
      { label: 'Sec. 9-7 Corporate FCF Model (Eq. 9.7–9.8)', latex: 'V_{\\text{op}} = \\sum_{t=1}^N \\frac{FCF_t}{(1+\\text{WACC})^t} + \\frac{HV_N}{(1+\\text{WACC})^N}, \\quad HV_N = \\frac{FCF_N(1+g_{FCF})}{\\text{WACC}-g_{FCF}}' },
      { label: 'Equity Bridge & EV/EBITDA (Eq. 9.9)', latex: '\\hat{P}_0 = \\frac{V_{\\text{op}} + \\text{Non-Op Assets} - \\text{Debt} - \\text{Pref}}{\\text{Shares}}, \\quad \\text{Equity} = \\text{EV} + \\text{Cash} - \\text{Debt}' },
    ],
    formulaLabPage: {
      chapterPage: 3,
      label: 'Open Ch 9 in Formula Lab',
    },
  },
  {
    id: 'cs-wacc',
    title: 'Chapter 10 · The Cost of Capital',
    badge: '15e Ch 10',
    chapterRef: 'Ch 10',
    description:
      '15e target/MV weights w_d, w_p, w_c (exclude AP & accruals!), after-tax debt r_d(1 − T), preferred r_p, 3 methods for r_s, new equity r_e, and RE Breakpoint.',
    formulas: [
      { label: 'Target WACC & Manual Bond YTM (Eq. 10.1–10.2)', latex: '\\text{WACC} = w_d r_d(1-T) + w_p r_p + w_c r_s, \\quad r_{d,\\text{approx}} = \\frac{INT + (M-V_B)/N}{(M+2V_B)/3}' },
      { label: 'Preferred, New Equity & RE Breakpoint (Eq. 10.3, 10.9–10.10)', latex: 'r_p = \\frac{D_p}{P_p(1-F_p)}, \\quad r_e = \\frac{D_1}{P_0(1-F)} + g, \\quad BP_{RE} = \\frac{\\text{Addition to RE}}{w_c}' },
      { label: 'Three Retained Earnings Approaches (Eq. 10.4–10.8)', latex: 'r_s = r_{RF} + (RP_M)b_i = \\frac{D_1}{P_0} + g = \\text{Bond Yield} + RP_{3\\%\\text{–}5\\%}' },
    ],
    formulaLabPage: {
      chapterPage: 4,
      label: 'Open Ch 10 in Formula Lab',
    },
  },
  {
    id: 'cs-capbud',
    title: 'Chapter 11 · The Basics of Capital Budgeting',
    badge: '15e Ch 11',
    chapterRef: 'Ch 11',
    description:
      'All five Brigham & Houston 15e Chapter 11 criteria — NPV, IRR with manual interpolation, MIRR, Regular & Discounted Payback — plus Crossover Rate for case studies.',
    formulas: [
      { label: 'NPV & Manual IRR Interpolation (Eq. 11.1–11.2)', latex: '\\text{NPV} = \\sum_{t=0}^N \\frac{CF_t}{(1+r)^t}, \\quad \\text{IRR} \\approx r_1 + \\frac{\\text{NPV}_1}{\\text{NPV}_1 - \\text{NPV}_2}(r_2 - r_1)' },
      { label: 'Modified IRR (Sec. 11-6, Eq. 11.2a)', latex: '\\text{MIRR} = \\left(\\frac{\\sum CIF_t(1+r)^{N-t}}{\\sum |COF_t|/(1+r)^t}\\right)^{1/N} - 1' },
      { label: 'Crossover Rate (Sec. 11-7) & Payback (Sec. 11-8, Eq. 11.3)', latex: '\\text{IRR}(CF_A - CF_B) = r_{\\text{cross}}, \\qquad \\text{PB} = k + \\frac{\\text{Unrecovered Cost}}{CF_{k+1}}' },
    ],
    formulaLabPage: {
      chapterPage: 5,
      label: 'Open Ch 11 in Formula Lab',
    },
  },
];
